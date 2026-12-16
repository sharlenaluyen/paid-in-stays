# Paid in Stays

Landing page for [paidinstays.com](https://paidinstays.com), served via GitHub Pages.

## How it deploys

GitHub Pages is configured to build from the `main` branch. Every push to
`main` triggers a new Pages deployment automatically — no extra workflow
needed.

## Custom domain

The `CNAME` file in this repo tells GitHub Pages to serve this site at
`paidinstays.com`. At your domain registrar, set:

- Four `A` records on `@` (the apex/root domain) pointing to:
  `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- A `CNAME` record on `www` pointing to `sharlenaluyen.github.io`
  (this is GitHub's Pages subdomain for this account, not a separate repo —
  it resolves the same way for every repo this account serves via Pages)

Without these DNS records, `paidinstays.com` will not resolve, even though
the site is already live at `sharlenaluyen.github.io/paid-in-stays`.

## What's in here

| Path | What it is |
|---|---|
| `index.html` | Landing page: tracker waitlist + the $49 playbook |
| `privacy.html`, `ai-policy.html`, `terms.html` | Legal pages (templates; see `LEGAL-REVIEW.md`) |
| `assets/site.css` | Shared styles, built from the brand kit |
| `brand/` | Brand kit: `brand/index.html` (served at /brand/), logos, fonts, Instagram templates, guidelines in `brand/kit/` |
| `.nojekyll` | Tells GitHub Pages to serve files as-is |

## Editing the site

Edit the HTML files and push to `main` to publish. Colours and fonts live in
`assets/site.css` as CSS variables that match the brand kit.

The waitlist links go to the Tally form with `?source=site` so signups from the
site can be told apart from Instagram ones.
