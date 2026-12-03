# Architecture

The site as it is built today and the rules new work follows. `decisions/` is the history of how it
got here; this page is the present, on one sheet. `_docs/` holds the procedures (build, photos,
layouts, components). When a decision changes the architecture, this page changes with it.

## The shape

```
 authored                    built                         served
 ─────────                   ─────                         ──────
 _posts _pages _voyage   ┐
 _subvoyage _data        ├─► Jekyll ──► _site/ ──────────► Cloudflare Pages (qsdqsb.com)
 _layouts _includes      │      ▲
 _sass assets/js         ┘      │ manifests, covers, geojson (npm run build)
                                │
 photos/ (local, ignored) ──► R2 ──► processing (GitHub Actions) ──► img.qsdqsb.com
 _data/photos/*.yml (captions, order, cover)

 functions/api, workers/  ──► Cloudflare: subscribe (D1, Resend), photo triggers
```

- **Static first.** Every page is HTML from Jekyll. Script adds behaviour; no page needs it to show
  its content, except the colour pages, which draw from data and say so in `<noscript>`.
- **Photographs are never in git.** R2 holds them; the build reads private manifests.
- **One stylesheet, eleven global scripts** today. Both are being narrowed
  ([0003](decisions/0003-stylesheet-organisation.md)).

## Layers, and what may depend on what

| Layer | Lives in | May use | Must not |
|---|---|---|---|
| Scales and tokens | `_sass/_variables.scss`; custom properties on `:root` in `_sass/_tokens.scss` (inks, glass, the two curves) | Nothing | Hold a value used once |
| Breakpoints | `_sass/_responsive-policy.scss` | Scales | Be written anywhere else |
| Shared pieces | `_sass/_components.scss`, `_docs/components.md` | Scales, breakpoints | Know about a page |
| Chrome | masthead, navigation, search, subscribe, footer | Shared pieces | Restyle a piece |
| Pages | Photobook, colour pages, Home, map, posts | Shared pieces, chrome | Define a control another page could use |
| Behaviour | `assets/js/` | The two curves from `:root`; `QSD.motionOff()` | Write a curve; scroll or animate without asking about motion |

A page that needs a control no piece provides adds the piece to the shared layer first
([0002](decisions/0002-one-control-vocabulary.md)).

In the stylesheet these layers become folders (`_sass/base/`, `chrome/`, `content/`, `pages/`) behind one
index, `_sass/_design.scss`, and a guard refuses a page that loads another page
([0015](decisions/0015-the-stylesheet-in-sass-modules.md), built by stage 15).

## Rules for new work

1. **Read the plan first.** `ROADMAP.md`, then the stage. A change that belongs to no stage is a
   finding for the inbox or a call for the queue, not a quiet edit.
2. **Find it in [`FEATURES.md`](FEATURES.md).** The row names the files and the journey.
3. **Reuse before you create.** Controls from the vocabulary; mechanisms the site already has (the
   wash, the lightbox, the vat) before a parallel one.
4. **New pages stand on the Photobook shell** (`layout: default`, `body_class: photobook …`), never
   on `single` or `archive`.
5. **Every feature has a journey.** If a reader would notice it breaking, `tests/journeys/`
   walks it.
6. **Weight has a budget** ([0004](decisions/0004-budgets-that-only-fall.md)). What grows with the
   archive is measured per photograph.
7. **Motion is opt-out at the root.** A new animation ships with its reduced-motion and
   `html.motion-off` rules beside it; `npm run visual:diff` proves the latter.
8. **Desktop and phone are one design.** A difference between them is the owner's call.
9. **A change readers get is written down** in [`CHANGELOG.md`](CHANGELOG.md), in the same commit.
10. **Nothing reaches the owner unchecked.** `npm run gate:full`, then the site reviewer.

## How the hub runs itself

| When | What happens | By |
|---|---|---|
| A session starts | The plan's state is put in front of it: the current stage, the queue, the inbox, the last changes | `scripts/hooks/session-start-plan.sh` → `check-plan.mjs --brief` |
| A file is edited | The checks that apply to it run | `scripts/hooks/post-tool-edit-nudges.sh` |
| A turn ends | House style, bundle sync, the `!important` ratchet | the Stop hooks |
| Work is ready | Every check in one pass, the plan's own included | `scripts/gate.sh`, then `.claude/agents/site-reviewer.md` |
| A choice between two ways | Prototypes are built and shot; a pick page goes to the owner | `/choose`, `scripts/choice-page.mjs` (CSS-only options from one build), `scripts/prototype-setup.sh` and `.claude/agents/prototyper.md` (worktrees) |
| The plan is edited | Findings, ideas, calls, answers and changelog lines are written in one shape, with ids never reused | `scripts/plan.mjs` |
| Anything is pushed | The fast gate, and the changelog rule over a pull request | `.github/workflows/gate.yml` |
| The owner looks | One page: the calls waiting, ideas, roadmap, changes, findings, the language and the rules | `scripts/hub-page.mjs` → the command centre Artifact |
| The owner has an idea | It is kept verbatim, and returned with what it means made explicit, what it would change in the site as it stands, its for and against, whether it can be delivered (tried in code), what a second reader objected to, and a verdict. The owner's decision is recorded under the verdict | `/idea`, `scripts/plan.mjs idea` and `decide`, the design lead, the site reviewer ("Challenge a proposal"), `scripts/lib/plan-ideas.mjs` |
| The owner answers | The tap is stored with the page at once, and a few seconds later the page tells Claude in a comment, which wakes any session watching the page: it records the answers and replies in the thread. With no session watching, the answers reach `QUEUE.md` when the next session starts, or with the morning run: a page cannot write to git | the session brief, `/hub`, `/hub-daily` |
| Each morning | One scheduled session, unattended, every mechanical step a script allowed beforehand. First the upkeep: the gate on GitHub's `master`, the owner's answers and new ideas recorded by a program (`plan.mjs sync`, from a dump of the page's store), a file nothing loads filed. Then the work: the next request or roadmap task (`plan.mjs next`), claimed as `work/<key>` on GitHub, done in `.claude/worktrees/hub-work/` only, through the full gate and the reviewer, and opened as a pull request with its pictures; up to three open at once, on separate files; a task that needs the owner is held with its question. It never changes its own tooling. It merges one class by itself: a work pull request labelled `unseen` (no baseline, no content, no changelog line, no tooling, plain PASS), 24 hours old with no word from the owner ([0011](decisions/0011-unseen-work-merges-itself.md)); every other merge is the owner's. On Sunday it takes no task: it scouts the built site against the design language and files what is subpar, as findings or as ideas of the lead's. The day brief is published last. It neither sorts the inbox nor republishes the command centre (F054) | `/hub-work` (with `scripts/hub-daily.sh` as its first step and `scripts/hub-work.sh`), on a schedule the owner switched on ([0010](decisions/0010-the-merge-is-the-yes.md), [0011](decisions/0011-unseen-work-merges-itself.md)). [Stage 0](stages/00-hub.md) says what is built yet |

Why it is built this way, with the options weighed and the ways it can fail:
[decisions/0007](decisions/0007-the-hub-architecture.md).

The pieces are plain scripts with exit codes. If the hooks are ever off (a tool that is not Claude
Code), `npm run gate` and `node scripts/check-plan.mjs` still say the same things.
