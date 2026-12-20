# aaronl.ai

Personal website for Aaron Lai — static HTML & CSS designed for GitHub Pages.

## Structure

- `index.html` — Homepage (Bio, contact links, and Writing index)
- `styles.css` — Monochrome light/dark design tokens and typography
- `theme.js` — Automatic OS light/dark detection with persistent toggle
- `assets/photo.jpg` — Hero photo (replace with any square headshot or photograph; `styles.css` applies `grayscale(100%)` automatically, or remove `filter: grayscale(100%)` in `.hero-photo` for color)
- `posts/hello-world.html` — First post
- `posts/_template.html` — Copy to `posts/your-slug.html` to publish a new post, then add a `<li class="post-item">` entry in `index.html`
- `CNAME` — Binds `aaronl.ai` on GitHub Pages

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
