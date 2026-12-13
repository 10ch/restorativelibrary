# restorativelibrary.org

The Library Workers' Field Guide to Designing and Discovering Restorative
Environments — archived as a plain static site, moved off Squarespace in
December 2026. Content © 2022 Beck Tench, licensed CC BY-NC-SA 4.0.

## What's here

- One `.html` file per page, at the same address as on Squarespace
  (`/00120` is `00120.html`; GitHub Pages serves it without the extension).
- `s/` — the downloadable PDFs, at their original `/s/...` addresses. The four
  that had no `.pdf` ending (e.g. `/s/Visual-Alphabet`) are small redirect
  pages pointing to the PDF.
- `assets/images/` — every image, copied from Squarespace's image server.
- `assets/css/site.css` — the site's stylesheet, written by hand in December 2026
  to reproduce the original look. Nothing in this repo comes from Squarespace's
  code. `fonts.css` self-hosts Poppins and Jost (a free stand-in for Futura PT,
  which came through Squarespace's Adobe license).
- `assets/js/site.js` — the only script: mobile menu, the Field Guide
  slideshow, and the card lookup on `/lookup`. Visits are counted with
  GoatCounter (restorativelibrary.goatcounter.com).

## Editing

Pages are plain HTML. Edit the text in the `.html` file and commit; GitHub
Pages republishes within a minute or two.

## Custom domain

GitHub Pages serves this at `www.restorativelibrary.org` once a `CNAME` file
containing that name is committed and the domain's DNS points to GitHub:
`www` as a CNAME to `<user>.github.io`, and the bare domain as A records to
185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153.
