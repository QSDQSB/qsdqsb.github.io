#!/usr/bin/env bash
# The gate: every mechanical check the site has, run in one pass with one verdict.
#
# The hooks run a few of these per edit and the rest were run when someone
# remembered. A change is not ready for the owner until this passes; the
# site-reviewer agent (.claude/agents/site-reviewer.md) runs it first and
# adds the judgement a script cannot: does it follow the plan, the vocabulary
# and the house's standing calls (_plan/).
#
#   bash scripts/gate.sh            # fast: the static checks, at once, a few seconds
#   bash scripts/gate.sh --full     # + build, layout and pieces (motion-off included),
#                                   #   reader journeys, iPhone overflow, at once
#
# --full builds `_site/` with visual:build, so stop the dev server first (it
# writes the same directory). Each check judges changes vs HEAD where it can,
# as the hooks do, so the backlog never fails a change that did not touch it.
#
# Exit codes: 0 every check passed · 1 a check failed · 2 usage problem

set -uo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR" || exit 2

mode="fast"
case "${1:-}" in
  "" | --fast) ;;
  --full) mode="full" ;;
  *) echo "Usage: bash scripts/gate.sh [--fast|--full]" >&2; exit 2 ;;
esac

passed=0
failed=0
skipped=""
report=""
tmp=$(mktemp -d)
labels=()
pids=()

# Every check runs at once, each into its own file; the verdicts are read back in the order written.
run() {
  local label="$1"; shift
  local n=${#labels[@]}
  labels+=("$label")
  ( "$@" >"$tmp/$n" 2>&1; echo $? >"$tmp/$n.code" ) &
  pids+=($!)
}

collect() {
  wait "${pids[@]}" 2>/dev/null
  local n
  for n in "${!labels[@]}"; do
    local label="${labels[$n]}" out
    out=$(cat "$tmp/$n")
    if [ "$(cat "$tmp/$n.code")" = 0 ]; then
      printf '✓  %s\n' "$label"
      passed=$((passed + 1))
    else
      printf '✗  %s\n' "$label"
      # The last lines of a test run are its totals: the failing test, with its reason, is named first.
      local which
      which=$( { printf '%s' "$out" | grep -E -A 14 '^ *not ok '; printf '%s' "$out" | grep -E -A 2 '^(✗|FAIL|\?) '; } | head -n 60 || true)
      report+="── ${label} ──"$'\n'"${which:+$which$'\n'…$'\n'}$(printf '%s' "$out" | tail -n 25)"$'\n\n'
      failed=$((failed + 1))
    fi
  done
  labels=()
  pids=()
}

skip() {
  printf '–  %s (skipped: %s)\n' "$1" "$2"
  skipped=$(( ${skipped:-0} + 1 ))
}

run "Unit tests"               npm test --silent
run "JS bundle in sync"        python3 scripts/check-js-sync.py
run "!important ratchet"       python3 scripts/check-important-ratchet.py
run "Vocabulary ratchet"       python3 scripts/check-vocabulary-ratchet.py
run "Catalogue's scales"       node scripts/components-scales.mjs --check
run "Breakpoint policy"        bash scripts/check-responsive-policy.sh
run "Stylesheet layers"      bash -c "node scripts/check-sass-layers.mjs --self-test && node scripts/check-sass-layers.mjs"
run "Stylelint"                bash scripts/check-stylelint.sh --all
run "Single-use variables"     python3 scripts/check-single-use-variables.py --new-only
run "House style"              python3 scripts/check-house-style.py --new-only
run "Frontmatter contracts"    node scripts/check-frontmatter.js
run "No picture says where"    node scripts/check-image-privacy.mjs
# The manifests come from R2 (npm run photos:fetch). Where they cannot be fetched (CI has no key)
# the check is skipped, said so, and the rest of the gate still stands.
if [ -f _data/photo_manifests/_index.json ]; then
  run "Gallery integrity"      node scripts/check-gallery-integrity.js
else
  skip "Gallery integrity" "no photo manifests here: npm run photos:fetch"
fi
run "The plan"                 node scripts/check-plan.mjs
run "Essay font covers essays" python3 scripts/essay-font.py --check

if [ "$mode" = "full" ]; then
  # The build runs beside the static checks, and the checks that read the built site start the moment
  # it is done, without waiting for the rest.
  # A build under a Ruby other than the lockfile's rewrites Gemfile.lock. If it was clean before, it
  # is put back after: a gate that leaves the tree dirty fails the next run's own checks.
  lock_was_clean=0
  git diff --quiet -- Gemfile.lock 2>/dev/null && lock_was_clean=1
  run "Build" npm run --silent visual:build
  build=$((${#labels[@]} - 1))
  wait "${pids[$build]}"
  [ "$lock_was_clean" -eq 1 ] && git checkout -- Gemfile.lock 2>/dev/null
  if [ "$(cat "$tmp/$build.code")" = 0 ]; then
    # check-mobile-overflow wants a served site; serve the build while the checks run.
    port=4173
    python3 -m http.server "$port" --bind 127.0.0.1 --directory _site >/dev/null 2>&1 &
    server_pid=$!
    trap 'kill "$server_pid" 2>/dev/null; rm -rf "$tmp"' EXIT
    run "Layout and pieces"        npm run --silent visual:diff
    run "Reader journeys"          node scripts/check-journeys.mjs
    run "Only the site is served"  node scripts/check-served-files.mjs
    run "Links land in one step"   node scripts/check-internal-links.mjs
    run "iPhone overflow (WebKit)" node scripts/check-mobile-overflow.mjs --base "http://127.0.0.1:${port}"
    collect
    kill "$server_pid" 2>/dev/null; wait "$server_pid" 2>/dev/null
  else
    collect
    for c in "Layout and pieces" "Reader journeys" "Only the site is served" "iPhone overflow (WebKit)"; do skip "$c" "no build"; done
  fi
else
  collect
fi
rm -rf "$tmp"

echo
if [ "$failed" -eq 0 ]; then
  if [ "$mode" = "fast" ]; then
    echo "GATE: PASS (fast) — ${passed} checks${skipped:+, ${skipped} skipped}. A change to _sass/, _layouts/, _includes/ or assets/js/ also needs --full."
  else
    echo "GATE: PASS (full) — ${passed} checks${skipped:+, ${skipped} skipped}."
  fi
  exit 0
fi

printf '%s' "$report"
echo "GATE: FAIL — ${failed} of $((passed + failed)) checks${skipped:+, ${skipped} skipped}."
exit 1
