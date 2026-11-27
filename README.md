# Project Counter Narrative — Website

Website for **Project Counter Narrative (PCN)**, an education initiative in Pakistan working across three areas:

- **Research** — publications, briefs and explainers
- **Workshops** — critical thinking and media literacy sessions
- **Donation** — supporting free, independent learning

## Iteration 1

Static single-page site (HTML / CSS / vanilla JS), no build step.

```
index.html        # page markup (all sections)
css/styles.css    # styles (palette from the PCN seal)
js/main.js        # mobile nav, donation tiers, form handling, scroll reveal
assets/           # seal logo + favicon
package.json      # `serve` for hosting on Railway
```

### Run locally

Open `index.html` in a browser, or:

```bash
npm install
npm run dev       # http://localhost:3000
```

### Deploy on Railway

1. New Project → Deploy from GitHub repo → `pcn-website`.
2. Railway detects Node and runs `npm start` (serves the site on `$PORT`).
3. Settings → Networking → add a custom domain, then add the CNAME record Railway shows in GoDaddy DNS.

(Also works as-is on GitHub Pages, Netlify or Cloudflare Pages — no build command, publish directory `/`.)

## Placeholders to replace (marked `PLACEHOLDER` in `index.html`)

- Research publications
- Workshop programmes / dates
- Donation amounts and impact lines
- Bank details (account, IBAN)
- Contact email and location
- Forms currently show a thank-you message only — connect to Formspree or a backend
