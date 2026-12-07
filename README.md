# The Revolution Technologies website

Astro 7 + TypeScript + Tailwind CSS 4. Pages are prerendered to static HTML; only `POST /api/contact` runs on the server (Node adapter, standalone).

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies (Node 20+). |
| `npm run dev` | Dev server at http://localhost:4321. |
| `npm run build` | Production build into `dist/` (`dist/client` static files, `dist/server` Node entry). |
| `npm start` | Run the production server (`PORT`, `HOST` env vars). |
| `npx astro check` | Type and template checks. |
| `npm test` | Unit tests (Vitest). |
| `npm run test:e2e` | Browser checks against a running server (`BASE_URL`, `CHROMIUM_PATH` optional). |

## Content lives in `src/data/`

- `services.ts` + `catalogue.json`: the 9-category / 105-service catalogue and the 7 service pillar pages built from it.
- `work.ts`: portfolio entries. Add a project by adding one object to `projects` (images go in `src/assets/work/`, videos and posters in `public/media/`). It appears in the Web apps slider if `platforms` includes `'Web'`, in Mobile apps if it includes `'iOS'` or `'Android'`, and in any extra category named in `also` (for example `also: ['automation']`). A project with no picture gets a designed placeholder card. To add a new category, add its id to `Category` and an entry to `categories`; empty categories are hidden.
- `team.ts`, `jobs.ts`, `faq.ts`, `site.ts` (contact details, nav, headline figures).

## Contact form

`/api/contact` validates input, blocks bots (honeypot, rate limit, optional Cloudflare Turnstile) and sends email with Resend. Copy `.env.example` to `.env` and set `RESEND_API_KEY` (and verify the sending domain in Resend). Without a key the form tells visitors it is unavailable instead of pretending to send.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`: it checks, tests, builds and copies `dist/client/` over SSH to `/var/www/trt-staging/`, the folder Nginx serves for therevolutiontechnologies.tech. It needs the `INTERSERVER_SSH_HOST`, `INTERSERVER_SSH_USER`, `INTERSERVER_SSH_PRIVATE_KEY` and `INTERSERVER_SSH_KNOWN_HOSTS` repository secrets.

The live site is plain files, so `/api/contact` does not run there and the contact form opens the visitor's email app instead. To have the form send mail itself, run `node dist/server/entry.mjs` (with its `node_modules`) behind Nginx for `/api/contact/` and set `RESEND_API_KEY`, `CONTACT_TO` and `CONTACT_FROM`.
