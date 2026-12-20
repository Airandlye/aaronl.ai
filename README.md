# aaronl.ai

Personal website for Aaron Lai — static HTML, CSS, and lightweight JS designed for GitHub Pages.

## Structure

- `index.html` — Homepage (Hero bio, cropped headshot, Experience, and 12-option Sanzo Wada Plate Selector)
- `styles.css` — Hybrid `Newsreader` (headings & intro bio) + `Roboto` (experience copy) + `Roboto Mono` (tags & selector) typography and 12 curated 4-color combinations from Sanzo Wada's *A Dictionary of Color Combinations* (defaulting to **No. 245**)
- `theme.js` — Switches among the 12 Sanzo Wada 4-color combinations and saves visitor selection in `localStorage`
- `assets/photo.jpg` — Headshot cropped cleanly to remove edge whitespace
- `CNAME` — Binds `aaronl.ai` on GitHub Pages
- `robots.txt` — Allows search indexing while opting out of AI training crawlers
- `sitemap.xml` — Canonical XML sitemap for `https://aaronl.ai/`
- `404.html` — Matching 404 page

## Deploying to GitHub Pages + Porkbun

1. Push this directory to a GitHub repository (e.g. `aaronl-ai` or `<username>.github.io`).
2. In GitHub: **Settings → Pages → Build and deployment**, set Source to **Deploy from a branch** (`main` / `/ (root)`). The `CNAME` file automatically sets the custom domain to `aaronl.ai`.
3. In Porkbun (**Domain Management → `aaronl.ai` → DNS**):
   - Delete Porkbun's default `ALIAS` and `*` `CNAME` (`pixie.porkbun.com`) parking records.
   - Add four `A` records with blank **Host** pointing to:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - Add one `CNAME` record with **Host** `www` pointing to `<your-github-username>.github.io`.
4. Once DNS propagates (~10–30 minutes), check **Enforce HTTPS** in GitHub Pages settings.
