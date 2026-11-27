# Project Counter Narrative — Website

Website for **Project Counter Narrative (PCN)**, an education initiative in Pakistan working across three areas:

- **Research** — publications, briefs and explainers
- **Workshops** — critical thinking and media literacy sessions
- **Donation** — supporting free, independent learning

## Structure

```
public/              # everything in here is published to the website
  index.html         # page markup (all sections)
  css/styles.css     # styles (palette from the PCN seal)
  js/main.js         # mobile nav, donation tiers, form handling, scroll reveal
  assets/            # seal logo + favicon
wrangler.jsonc       # Cloudflare config (serves ./public)
```

Plain HTML / CSS / JS — no build step.

## Run locally

Open `public/index.html` in a browser, or run `npx serve public`.

## Deployment (Cloudflare Workers)

Connected to this GitHub repo — every push to `main` redeploys automatically.
Deploy command: `npx wrangler deploy` (reads `wrangler.jsonc`).

Live: https://pcn-website.projectcounternarrative.workers.dev

## Placeholders to replace (marked `PLACEHOLDER` in `public/index.html`)

- Research publications
- Workshop programmes / dates
- Donation amounts and impact lines
- Bank details (account, IBAN)
- Contact email & phone — done (projectcounternarrative@gmail.com, +92 339 2011965)
- Forms currently show a thank-you message only — connect to Formspree or a backend
