# CLAUDE.md (SG Time Machine)

Follows `../CLAUDE.md` house rules (orchestrate, house style, safety, identity).

## Purpose
Public git-scraping archive of Singapore data.gov.sg live feeds plus a GitHub Pages time-slider map.

## Stack
Node 24 zero-dependency TypeScript fetcher (`scripts/`, run directly by Node type stripping) + Vite/TS/MapLibre site in `site/` (npm, `.nvmrc`, install with `npm ci --ignore-scripts`).

## Commands
- Snapshot: `npm run snapshot` (about 6 real network calls)
- Dev: `npm run dev`
- Typecheck: `npm run typecheck`
- Lint: `npm run lint`
- Unit: `npm test`
- Check: `npm run check` = typecheck + lint + unit
- Build: `npm run build`
- E2E: `npm run test:e2e`

## Rules
- `data/` is the archive, tracked in git on purpose. Never rewrite, delete or reformat it; history is the product. Format: `data/SCHEMA.md`.
- Stay under data.gov.sg rate limits (see `THIRD_PARTY_NOTICES.md`).
- Decisions: `docs/DECISIONS.md`. Resume: `docs/HANDOVER.md`.

## Verification
Tiers are defined only in root `../CLAUDE.md` section 4.

## Notes
Keep `docs/next-session.md` current (Before anything / How to work here / Current state / Known gaps).

## Progress notes (every session)

Before a session ends, update `docs/next-session.md`. Both of Vin's Claude accounts start from it, and his project tracker is synced from it each day. Keep a `## Status` section at the top of that file with these five lines, current and short:

- Status: one of Next, Planning, Building, In review, Shipped, Paused
- Updated: the date (YYYY-MM-DD)
- This session: what changed
- Next step: the single next thing to do
- Waiting on Vin: anything only Vin can do, or "nothing"

At the end of every session, before reporting, update this project's row in its source tab of Vin's Projects (Focus Projects, Autopilot Projects or IRL & Robotics): status, next step, open PRs and progress toward Done when. Never edit the Now or Shipped & Upkeep tabs.

Commit it with the session's work. Skip this only when the session changed nothing.

## Done when

Scheduled snapshots and the monthly rollup run on their own, and the live site lets you scrub the history of each saved map.

Once this is met, the project is finished: don't add features or polish, only fix real bugs.

## Safety and quality (every session)

Vin's first priority is that this project never gets him into security or legal trouble. Quality comes next. Take the time and add the free tools you need; ask before anything that costs money.

- **Secrets:** never commit keys, tokens, passwords or personal data. Use environment variables or Worker secrets, keep `.env*` and `.dev.vars` in `.gitignore`, and give `.env.example` names only. If a secret was ever committed, treat it as leaked: flag it for rotation, don't just delete the line.
- **Licences:** before adding any dependency, font, image, icon, sound, model, dataset or API, check its licence allows this use (including commercial use and redistribution in a public repo). Record what you add and its licence in `THIRD_PARTY_NOTICES.md`. Never copy code from somewhere without a compatible licence.
- **API and data terms:** read and follow each service's terms of use: rate limits, caching limits, required attribution, and whether public or commercial use is allowed. No scraping a site whose terms or robots.txt forbid it. Keep API keys server-side, and put rate limits and an origin allow-list on any proxy or Worker so it can't be abused or run up costs.
- **Personal data:** collect none unless the feature needs it, keep it on the user's device where possible, and add a short privacy note (what is collected, where it goes, how to delete it) to any app or extension that handles user data. Keep Singapore's PDPA in mind; browser extensions also need a privacy policy for store listings.
- **Trademarks and copyright:** don't use other companies' logos, names, characters, art or music unless clearly allowed. Fan projects carry a "not affiliated with or endorsed by" disclaimer and use no official assets.
- **Dependencies and CI:** prefer small, well-maintained, widely used packages; keep them patched (`npm audit`, `cargo audit`, Dependabot). Pin GitHub Actions to commit SHAs with least-privilege `permissions:` and never use `pull_request_target`. Extensions request the narrowest permissions that work.
- **Git identity:** commit and push only as `vincentwesley <221810966+vincentwesley@users.noreply.github.com>`, never as Claude or any other name. In a fresh environment, pass it on each commit (`git -c user.name=vincentwesley -c user.email=221810966+vincentwesley@users.noreply.github.com commit ...`) or set it in the repo before the first commit, and check `git log -1 --format="%an <%ae>"` before pushing. CI rejects any other identity.
- **When unsure:** don't guess on anything risky. Add it to `docs/next-session.md` under "Waiting on Vin" with what could go wrong and what you recommend, and carry on with the safe parts.
- **Design:** the shared palette, fonts and starter styles (`vincentwesley/house`) are a reference, not a rule. Adapt or drop fonts, colours and layout when another choice serves this project better; keep accessibility (contrast, reduced motion, keyboard use) either way.
