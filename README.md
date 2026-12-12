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

## Editing the site

The whole site is `index.html` — a single self-contained file. Edit it and
push to `main` to publish.
