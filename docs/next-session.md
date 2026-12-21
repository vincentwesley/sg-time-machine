> Update at the end of any session that changed state. Keep it lean.

Continue work on **SG Time Machine** (repo `vincentwesley/sg-time-machine`, live at https://vincentwesley.github.io/sg-time-machine/).
Handover 2026-11-15, M0–M4 merged, CI green. Open item: GitHub hasn't fired scheduled runs yet (see HANDOVER).

## Status
- Status: Shipped
- Updated: 2026-12-21
- This session: phone accessibility fix (draft PR claude/sg-time-machine-phone-a11y): the About table's sideways-scrolling box can now be reached and scrolled from the keyboard, and the Readings panel has a real heading so its sub-headings don't skip a level. New 375px axe and keyboard tests.
- Next step: after 2 Jan, check the December rollup release (data-2026-12) exists.
- Waiting on Vin: merge this draft and the open PRs (#17 X handle, #18 identity check, #19 docs, #15 security).

## Before anything
1. Pull `main` (the bot commits data). Read `docs/HANDOVER.md`, then `docs/NEEDS-VIN.md`.
2. Never rewrite `data/`.

## How to work here
Branch, PR, merge on green CI. Rules in `CLAUDE.md`. Checks: `npm run check`, `npm run build`, `npm run test:e2e`.

## Current state
Fetcher, site and rollup are live. The archive began 2026-11-15 14:01 SGT.

Branch `vin-atelier-brand`: draggable Vin's Atelier logo + credits sign-off added (unmerged; on origin as `origin/vin-atelier-brand`).

## Known gaps / ideas
1. Confirm a `schedule`-event snapshot run has succeeded.
2. First monthly release on 2026-12-02 (watch rollup.yml).
3. Report only the outcome and any owner actions.
- 2026-11-17: logo spec waits for the --logo-x transition before measuring (15s polls).
