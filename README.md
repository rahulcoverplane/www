# www — the Coverplane website

The public Coverplane landing page — a single static site, no build step.
Deployed by Netlify straight from this repo: every push to `main` republishes.

## Contents

- `index.html` — the whole page (styles inlined; light blue theme matching the product; platform font stack)
- Icon set — `favicon.ico`, `favicon-16.png`, `favicon-32.png`, `favicon-48.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `site.webmanifest`
- `coverplane-logo.svg` / `coverplane-logo.png` — the Coverplane mark (three stacked planes, blue — this is the canonical logo)
- `robots.txt` — welcomes all crawlers, including AI search and AI assistants
- `llms.txt` — a plain-language summary of Coverplane for AI systems
- `sitemap.xml` — the site map for search engines

## Deploy on Netlify

This repo is the publish directory — there is nothing to build.

- **Build command:** *(empty)*
- **Publish directory:** `.` (the repo root)

Netlify → Add new site → Import an existing project → GitHub → pick this repo → deploy.
Every push to `main` redeploys automatically.

## Early-access form (Netlify Forms)

The form (`name="early-access"`) is protected in three layers:

1. **Honeypot** — a hidden `bot-field` that only bots fill in.
2. **reCAPTCHA** — Netlify's built-in reCAPTCHA is switched on in the form markup
   (`data-netlify-recaptcha`); Netlify supplies the keys, no separate account needed.
3. **Netlify spam filtering** — runs automatically on Netlify's servers for every submission.

Submissions appear under the site's **Forms** tab in Netlify.

### REQUIRED: turn on email notifications

Form submissions must email **hello@coverplane.com**. This is an account-side
Netlify setting — it cannot be set from this repo:

**Netlify site → Site configuration → Forms → Form notifications → Add notification
→ Email notification → hello@coverplane.com**

Do this as part of the first deploy, not later — until it is set, submissions
sit silently in the Forms tab.

## Custom domain

Site settings → Domain management → add `coverplane.com` (and `www` if wanted).
If the domain is already attached to an older Netlify site, remove it there
first — a domain can only live on one Netlify site at a time.
