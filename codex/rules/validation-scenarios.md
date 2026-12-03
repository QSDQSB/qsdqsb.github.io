# Validation Scenarios

Deterministic scenarios for current gate families.

## 1. Preference Classification

### Scenario A
- Input: "Site should stay dark editorial by default"
- Expected: `rule`
- Check: `PREF-001`, `PREF-002`

### Scenario B
- Input: "In this ticket, only update map docs"
- Expected: `instruction`
- Check: `PREF-001`

## 2. Workflow

### Scenario C (Missing preprocess)
- Change touches map data and gallery assets, but `prepare` omits one preprocess step.
- Expected: `WF-002` fails at blocking stage.

### Scenario D (JS drift)
- `assets/js/_main.js` touched and `assets/js/main.min.js` unchanged.
- Expected: `WF-003` warning (Stage 1), blocking (Stage 3).

## 3. Content Contracts

### Scenario E (Missing required keys)
- Touched `_voyage/*.md` missing `title` or `date`.
- Expected: `CT-001` warning (Stage 1), blocking (Stage 2).

### Scenario F (Invalid conditional pairing)
- `map_dataset` set but page contract incompatible.
- Expected: `CT-002` warning/block by stage.

## 4. Data Integrity

### Scenario G (Map cache mismatch)
- Any of:
  - `map_dataset: <name>` referenced (e.g. `_portfolio/voyage.html`) where `<name>` isn't `voyage-atlas` or an existing `voyage-<slug>` — nothing generates any other dataset name anymore.
  - `_voyage/<slug>.md` has `subgalleries: true` but `assets/maps/voyage-<slug>.geojson` is missing after preprocess (auto-derived parent atlas).
  - `_subvoyage/<slug>/*.md` added without geocodable title and no explicit `map: { lat, lng }` / `map: { query }` / `map: { exclude: true }`, leading to silent absence from the parent's atlas.
- Expected: `DATA-001` warning (Stage 1), blocking (Stage 2).

### Scenario H (Gallery mismatch)
- `gallery_name` has no processed photo manifest (unknown to the pipeline, or no processed photos).
- Expected: `DATA-002` warning (Stage 1), blocking (Stage 2).

### Scenario I (Tag color drift)
- Active touched tag has no corresponding mapping.
- Expected: `DATA-003` warning (Stage 1), blocking (Stage 3).

## 5. CSS Theme Governance

### Scenario J (Literal token violation)
- Add `color: #ff00aa;` in `_sass/chrome/_navigation.scss`.
- Expected: `CSS-001` warning (Stage 1), blocking (Stage 2).

### Scenario K (Unjustified new class)
- Add `.new-chip-style` with no selector-reuse analysis.
- Expected: `CSS-002` warning (Stage 1), blocking (Stage 3).

## 6. Responsive Governance

### Scenario L (Desktop/mobile divergence, no confirmation)
- Desktop and mobile visuals differ in spacing/alignment.
- No user confirmation reference included.
- Expected: `RESP-CONFIRM-001 = FAIL` immediately.
- Output fields:
  - `divergence_detected: true`
  - `confirmation_required: true`
  - `confirmation_reference: n/a`

### Scenario M (Divergence with confirmation)
- Visual divergence present and user confirmation is linked.
- Expected: `RESP-CONFIRM-001 = PASS`.

### Scenario N (Mobile overflow)
- Mobile-small viewport shows horizontal overflow.
- Expected: `RESP-003` warning (Stage 1), blocking (Stage 2).

## 7. Governance Meta-Confirmation

### Scenario O (Significant gap, no proposal)
- A cross-task reliability gap is detected, but no proposal record is emitted.
- Expected: `GOV-001 = FAIL` at blocking stage.

### Scenario P (Proposal without confirmation)
- Significant gap is proposed, but no user approval reference exists.
- Expected: `GOV-CONFIRM-001 = FAIL` immediately.
- Output fields:
  - `proposal_required: true`
  - `proposal_id: <value>`
  - `confirmation_required: true`
  - `confirmation_reference: n/a`

### Scenario Q (Proposal with explicit confirmation)
- Significant gap is proposed and user approval reference is present.
- Expected: `GOV-001 = PASS`, `GOV-CONFIRM-001 = PASS`.

### Scenario R (Minor local improvement)
- Improvement does not meet significant-gap trigger criteria.
- Expected: no `GOV-CONFIRM-001` fail.

## 8. Concept Ambiguity Clarification

### Scenario S (Ambiguous concept request, no assumption challenge)
- Conceptual design request goes straight to implementation planning/code.
- Expected: `CONCEPT-001 = FAIL` at blocking stage.

### Scenario T (Recommendations or roadmap missing)
- Ambiguity is acknowledged, but recommendations/tradeoffs or phased roadmap are omitted.
- Expected: `CONCEPT-002 = WARN` in Stage 1, `FAIL` in Stage 3.

### Scenario U (No concrete spec before implementation)
- Concept protocol trigger exists, but no concrete spec is completed before repo-mutating changes.
- Expected: `CONCEPT-CONFIRM-001 = FAIL` immediately.
- Output fields:
  - `ambiguity_detected: true`
  - `spec_concretized: false`
  - `clarification_reference: n/a`

### Scenario V (Full clarification path)
- Assumptions challenged, recommendations + tradeoffs provided, roadmap provided, and concrete spec finalized before implementation.
- Expected: `CONCEPT-001 = PASS`, `CONCEPT-002 = PASS`, `CONCEPT-CONFIRM-001 = PASS`.

### Scenario W (Non-trigger request)
- Request is already concrete implementation detail with no material concept ambiguity.
- Expected: no `CONCEPT-*` fail.

## 9. Long-Term Execution Plan Governance

### Scenario X (Triggered project, missing plan artifact)
- Work is clearly long-term and multi-stage, but no canonical plan exists in `for_agents/`.
- Expected: `PLAN-001 = WARN` (Stage 1), `FAIL` (Stage 2).

### Scenario Y (Plan exists but missing required sections)
- Plan file exists, but one or more mandatory sections are absent.
- Expected: `PLAN-002 = WARN` (Stage 1), `FAIL` (Stage 2).

### Scenario Z (Insufficient milestones/checkpoints)
- Plan has fewer than 2 milestones or fewer than 2 checkpoints.
- Expected: `PLAN-003 = WARN` (Stage 1), `FAIL` (Stage 3).
- Output fields:
  - `plan_required: true`
  - `milestone_count: <value>`
  - `checkpoint_count: <value>`

### Scenario AA (Stale plan after scope/progress change)
- Implementation progressed or scope changed, but `Progress Ledger` / `Decision Log` not updated.
- Expected: `PLAN-004 = WARN` (Stage 1), `FAIL` (Stage 3).

### Scenario AB (Non-trigger short task)
- One-off/single-stage task with no meaningful milestone/checkpoint model.
- Expected: no `PLAN-*` fail.

## 10. Implementation Notes

### Scenario AC (Functionality done, no note)
- Functionality implementation is completed, but no note exists in `for_agents/IMPLEMENTATIONS/`.
- Expected: `IMPL-001 = WARN` (Stage 1), `FAIL` (Stage 2).

### Scenario AD (Note exists, incomplete content)
- Note exists but misses one required element (`Behavior`, `Main Change`, or file references).
- Expected: `IMPL-002 = WARN` (Stage 1), `FAIL` (Stage 3).

### Scenario AE (Compliant tiny note)
- Note includes behavior, main change, and relative file references.
- Expected: `IMPL-001 = PASS`, `IMPL-002 = PASS`.

### Scenario AF (Non-trigger planning turn)
- No implementation occurred (planning/discussion only).
- Expected: no `IMPL-*` fail.

## 11. Token Reuse Governance

### Scenario AG (Semantic scale reuse path)
- A style change reuses existing global semantic spacing/radius/type tokens and existing selectors.
- Expected: `TOKEN-001 = PASS`, `TOKEN-003 = PASS`.

### Scenario AH (New token justified)
- No existing semantic-scale token fits; insufficiency and dedup evidence are provided.
- Expected: `TOKEN-002 = PASS`.

### Scenario AI (Per-class custom value despite reusable token)
- Change introduces class-specific padding/size while suitable semantic token exists.
- Expected: `TOKEN-001 = WARN` (Stage 1), `FAIL` (Stage 2).

### Scenario AJ (One-off effect missing rationale)
- A one-off visual effect value is introduced without explicit exception rationale.
- Expected: `TOKEN-004 = WARN` (Stage 1), `FAIL` (Stage 3).

### Scenario AK (New class without selector-reuse evidence)
- New class is added and selector-insufficiency evidence is missing.
- Expected: `TOKEN-003 = WARN` (Stage 1), `FAIL` (Stage 3).

### Scenario AL (One-off token for local tunability)
- A selector-specific variable is added for a single offset/opacity tweak with no reusable semantic purpose.
- Expected: `TOKEN-005 = WARN` (Stage 1), `FAIL` (Stage 2).

### Scenario AM (Arbitrary magic number without rationale)
- New spacing/timing literal is introduced and existing scale could have been reused; no insufficiency rationale is provided.
- Expected: `TOKEN-006 = WARN` (Stage 1), `FAIL` (Stage 3).

## 12. Decision Confidence Governance

### Scenario AN (Below-threshold confidence without explicit approval)
- A material implementation choice is made with confidence `< 0.90`, but no explicit user confirmation reference is recorded.
- Expected: `CONF-CONFIRM-001 = FAIL` immediately.
- Output fields:
  - `decision_confidence: <0.90`
  - `explicit_approval_required: true`
  - `explicit_approval_reference: n/a`

### Scenario AO (Below-threshold confidence with explicit approval)
- Material choice has confidence `< 0.90` and explicit user approval reference is present before mutation.
- Expected: `CONF-001 = PASS`, `CONF-CONFIRM-001 = PASS`.

### Scenario AP (High-confidence path)
- Material choice has confidence `>= 0.90`; no special escalation required.
- Expected: `CONF-001 = PASS`.

## 13. Janitor Recovery Governance

### Scenario AQ (Deprecated usage residue remains)
- A token is removed from `_sass/_variables.scss`, but at least one usage remains in `_sass/**`.
- Expected: `JAN-001 = WARN` (Stage 1), `FAIL` (Stage 2).
- Output fields:
  - `deprecated_usage_residue_detected: true`

### Scenario AR (Replacement skips canonical unified token)
- Deprecated usage is replaced with a literal while a canonical unified token is available.
- Expected: `JAN-002 = WARN` (Stage 1), `FAIL` (Stage 3).

### Scenario AS (Build status omitted)
- Janitor cleanup is executed but `bundle exec jekyll build` status is not reported.
- Expected: `JAN-003 = WARN` (Stage 1), `FAIL` (Stage 2).
- Output fields:
  - `build_status_reported: false`
  - `build_status_result: n/a`

### Scenario AT (Blocked build without blocker/reporting discipline)
- Build is blocked by non-CSS upstream error, but blocker details or CSS-specific regression checks are not reported.
- Expected: `JAN-004 = WARN` (Stage 1), `FAIL` (Stage 3).
- Output fields:
  - `build_status_reported: true`
  - `build_status_result: blocked`

### Scenario AU (Major delta without confirmation)
- Replacement delta exceeds threshold (`>=20%` relative or `>=0.25rem` absolute/equivalent) and no explicit confirmation exists.
- Expected: `DELTA-CONFIRM-001 = FAIL` immediately.
- Output fields:
  - `value_delta_reported: true`
  - `major_delta_detected: true`
  - `major_delta_confirmation_reference: n/a`

### Scenario AV (Major delta with confirmation)
- Replacement delta exceeds threshold and explicit confirmation exists before mutation.
- Expected: `DELTA-CONFIRM-001 = PASS`.

## 14. Output Contract

Each gate output must include:
- `status`
- `check_id`
- `file`
- `evidence`
- `remediation`
- `stage`
- `breakpoint_profile`
- `divergence_detected`
- `confirmation_required`
- `confirmation_reference`
- `proposal_required`
- `proposal_id`
- `proposed_artifact_type`
- `ambiguity_detected`
- `assumptions_challenged`
- `recommendations_provided`
- `roadmap_provided`
- `spec_concretized`
- `clarification_reference`
- `plan_required`
- `plan_path`
- `milestone_count`
- `checkpoint_count`
- `implementation_note_required`
- `implementation_note_path`
- `token_tier_used`
- `reuse_candidates_checked`
- `new_token_required`
- `new_class_required`
- `exception_rationale`
- `decision_confidence`
- `explicit_approval_required`
- `explicit_approval_reference`
- `magic_number_present`
- `deprecated_usage_residue_detected`
- `build_status_reported`
- `build_status_result`
- `value_delta_reported`
- `major_delta_detected`
- `major_delta_threshold`
- `major_delta_confirmation_reference`
