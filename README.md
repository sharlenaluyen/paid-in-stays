# Paid in Stays

Landing page for [paidinstays.com](https://paidinstays.com), served via GitHub Pages.

## How it deploys

GitHub Pages is configured to build from the `main` branch. Every push to
`main` triggers a new Pages deployment automatically — no extra workflow
needed.

## Custom domain

The `CNAME` file in this repo tells GitHub Pages to serve this site at
`paidinstays.com`. DNS must point at GitHub's servers (see setup notes below).

## Editing the site

The whole site is `index.html` — a single self-contained file. Edit it and
push to `main` to publish.
