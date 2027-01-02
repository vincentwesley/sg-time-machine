## Status
- Status: Shipped
- Updated: 2026-12-29
- 29 Dec (builder, Inbox 552): with reading-help spacing on a 320px phone the credits card cut off the end of its links (its narrow grid let one word set the width inside a box that hides overflow), and at 200% phone text the logo-size picker ran past the edge. Fixed in site/public/credits/credits.css (same change in house's kit) and site/src/logo.css; tests e2e/text-size.spec.ts and e2e/text-200.spec.ts. 52 unit, 34 e2e.
- 25 Dec evening (builder, Inbox 359): Status says Shipped (live on GitHub Pages and in use); one Status block in this file now (an older second one, from 21 Dec, folded into this one).
- This session (24 Dec, builder): the open PRs (#15, #17, #18, #21, #22) and Dependabot #14, #20 are now one draft, so Vin merges once. #16 is from an outside account and is left to Vin. Also (25 Dec): the README opens with the live link, the stage and a picture of the map; Dependabot follows house's preset.
- Earlier: bug hunt (draft #22): address updates spaced out for Safari's cap (the link stopped following quick steps); without WebGL2 the page was stuck on "Loading archive…" (now a note, readings and timeline work); a reshaped dengue file now fails the run instead of archiving "0 clusters"; a day file that failed to load is fetched again when you return to the day.
- Next step: Vin merges this draft; after 2 Jan, check that the December rollup release (data-2026-12) exists. Nothing more is planned (past Done when, real bugs only).
- Waiting on Vin: merging the open PRs.

> Update at the end of any session that changed state. Keep it lean.

Continue work on **SG Time Machine** (repo `vincentwesley/sg-time-machine`, live at https://vincentwesley.github.io/sg-time-machine/).
Handover 2026-11-15, M0–M4 merged, CI green. Open item: GitHub hasn't fired scheduled runs yet (see HANDOVER).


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
