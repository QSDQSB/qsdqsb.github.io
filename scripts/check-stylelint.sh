#!/usr/bin/env bash
# Stylelint on the SCSS changed against HEAD (tracked edits and new files), or on every partial with --all.
# The rules are in package.json's "stylelint" key: each was tried on the whole tree and kept because what
# it finds is a fault (stage 15, M12). Layout, naming and what the house ratchets guard are not its job.
set -uo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.." || exit 2

if [ "${1:-}" = "--all" ]; then
  files=$(find _sass -path _sass/vendor -prune -o -name '*.scss' -print)
else
  files=$( { git diff --name-only --diff-filter=d HEAD -- '_sass/*.scss'; git ls-files --others --exclude-standard -- '_sass/*.scss'; } | grep -v '^_sass/vendor/' | sort -u)
fi
[ -z "$files" ] && { echo "Stylelint: no SCSS changed."; exit 0; }
# shellcheck disable=SC2086
npx --no-install stylelint --formatter unix $files && echo "Stylelint: $(echo "$files" | wc -l | tr -d ' ') file(s) clean."
