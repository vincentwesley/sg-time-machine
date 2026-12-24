## Status
- Status: In review
- Updated: 2026-12-25
- This session (24 Dec, builder): the open PRs (#15, #17, #18, #21, #22) and Dependabot #14, #20 are now one draft, so Vin merges once. #16 is from an outside account and is left to Vin. Also (25 Dec): the README opens with the live link, the stage and a picture of the map; Dependabot follows house's preset.
- Earlier: bug hunt (draft #22): address updates spaced out for Safari's cap (the link stopped following quick steps); without WebGL2 the page was stuck on "Loading archive…" (now a note, readings and timeline work); a reshaped dengue file now fails the run instead of archiving "0 clusters"; a day file that failed to load is fetched again when you return to the day.
- Next step: Vin merges the bug-hunt draft and #21 (phone accessibility); then nothing more is planned (past Done when, real bugs only).
- Waiting on Vin: merging the open PRs.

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
- 2026-12-22: GitHub runs the snapshot schedule only 3-5 times a day (e.g. 07:54 then nothing to 15:45 UTC), not every 30 min. Feeds use interval-since-last-line, so data stays correct, just sparse. A steadier trigger would need an outside scheduler and a token: Vin's call, not planned.
- Flood alerts: CAP 'Update' messages are ignored (only Alert and Cancel); not seen live yet, so left as is.
