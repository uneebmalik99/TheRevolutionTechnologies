# The Revolution Technologies website

Astro 7 + TypeScript + Tailwind CSS 4. Pages are prerendered to static HTML and deployed to Cloudflare Workers with the Astro Cloudflare adapter. `POST /api/contact` runs in the Worker.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies (Node 20+). |
| `npm run dev` | Dev server at http://localhost:4321. |
| `npm run build` | Build the static pages and Cloudflare Worker into `dist/`. |
| `npm run deploy` | Build and deploy the Worker with the Cloudflare CLI. |
| `npx astro check` | Type and template checks. |
| `npm test` | Unit tests (Vitest). |
| `npm run test:e2e` | Browser checks against a running server (`BASE_URL`, `CHROMIUM_PATH` optional). |

## Content lives in `src/data/`

- `services.ts` + `catalogue.json`: the 10-category / 115-service catalogue and the 8 service pillar pages built from it.
- `work.ts`: portfolio entries. Add a project by adding one object to `projects` (images go in `src/assets/work/`, videos and posters in `public/media/`). It appears in the Web apps slider if `platforms` includes `'Web'`, in Mobile apps if it includes `'iOS'` or `'Android'`, and in any extra category named in `also` (for example `also: ['automation']`). A project with no picture gets a designed placeholder card. Entries with `sample: true` are placeholders: their cards say "Sample preview" and they are not counted as projects. To add a new category, add its id to `Category` and an entry to `categories`; empty categories are hidden.
- `team.ts`, `jobs.ts`, `faq.ts`, `site.ts` (contact details, nav, headline figures).

## Contact form

`/api/contact` validates input, blocks bots (honeypot, rate limit, optional Cloudflare Turnstile) and sends email with Resend. Add `RESEND_API_KEY` as a Worker secret in Cloudflare. Optionally add `TURNSTILE_SECRET_KEY`, `CONTACT_TO` and `CONTACT_FROM` as Worker secrets or environment variables. For local Cloudflare development, put these values in `.dev.vars` (see `.env.example` for names). 

The browser also saves every enquiry in the company CRM (`saveToCrm` in `src/lib/contact.ts`; it appears under Website Forms, Incoming). This works on the static Nginx hosting too, where `/api/contact` does not exist. The visitor is thanked when the email was sent or the CRM confirms it stored the message. If neither worked, the form offers a ready-to-send email. `npm run test:e2e` replaces the CRM with a stand-in, so it never creates entries.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`: it checks, tests, builds and copies the generated static assets from `.cloudflare/output/v1/workers/default/assets/` over SSH to `/var/www/trt-staging/`, the folder Nginx serves for therevolutiontechnologies.tech. It needs the `INTERSERVER_SSH_HOST`, `INTERSERVER_SSH_USER`, `INTERSERVER_SSH_PRIVATE_KEY` and `INTERSERVER_SSH_KNOWN_HOSTS` repository secrets.

The existing Nginx deployment serves the generated static files. Deploy the Worker separately with `npm run deploy` to enable `/api/contact` on Cloudflare.
