# jshaner-ventures-v2 — STATUS
_Updated: 2026-12-26 by Claude (branch `website-update-1226`, not pushed)_

**What it is:** JShaner Ventures public website/project shell.
**Stack:** Next.js 16, React 19, Tailwind CSS 4, TypeScript, Geist, Vercel Analytics, Vercel Speed Insights.
**State:** Live.
**Runs how:** `cd /Users/jshaner/HQ/DEV/ACTIVE/jshaner-ventures-v2 && npm run dev`; default Next.js local URL is `http://localhost:3000`.
**What's done:**
- 2026-12-25: new logo in the home hero, header, tab icon and link preview.
- 2026-12-25: `main` matches the live site. Branch `overnight/site-truth` (local only) holds a truth pass:
  - `/services`: missed-call text-back removed (no texting tool running), Data Audit required before a Sprint, review and follow-up fixes worded as deliverable, "Most Popular" badge removed.
  - Vault and llms files say coming soon; "Identity Verified" badge removed from Authority.
  - Audit form accepts `yoursite.com` (stray spaces too; no phone auto-capitals); form requests time out after 15 seconds; success message gets focus; icon names hidden from screen readers.
- 2026-12-25: branch `overnight/local-pages` (local only) adds `/service-area`, linked from home, services, footer, sitemap and llms.txt. One page on purpose: near-copy town pages are doorway pages to Google. Areas live once in `src/lib/service-area.ts`; keep them equal to the Google Business Profile.
- Standard Next.js scripts exist for dev, build, start, and lint.
- Source lives under `src/app` and `src/components`, with robots and sitemap routes present.
- Vercel project metadata is present.
- Both Formspree lead forms show pending and accessible failure states; offline success/failure tests pass.
- Ahrefs analytics is allowed by the site CSP and covered by a config regression test.
- `npm test`, lint, typecheck, and production build pass. Lint reports one Material Symbols stylesheet warning.
**What's left / blocked:**
- README is still mostly create-next-app boilerplate and does not describe the business site.
- Production deployment and live Formspree delivery were not tested during this offline pass.
- `/vault` remains an intentional seven-card COMING SOON/locked surface.
**Depends on:** Vercel, JShaner Ventures content, public positioning decisions, domain/deployment setup.
**Next action:** Jonathan reviews `overnight/site-truth` (pushing deploys). Decisions and evidence: `PORTFOLIO-CONTROL/overnight-2026-12-25/9-website-truth.md`. Then verify the two live Formspree submissions after deployment; decide whether to retire the five unused create-next-app SVG assets.
