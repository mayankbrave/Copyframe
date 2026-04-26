# Copyframe

A minimal, timeless landing page for design extraction.

## What this project includes

- One primary flow: paste URL -> extract -> show export files
- Support link via Buy Me a Coffee
- Lightweight audience signal form (saved locally for now)
- Production static hosting configs for Vercel and Netlify
- Basic SEO crawl files (`robots.txt`, `sitemap.xml`)

## Run locally

Open [index.html](index.html) directly in your browser.

## Deploy globally

### Vercel with GitHub (recommended)

1. Create a GitHub repository (for example `copyframe`).
2. In this project folder, run:

```bash
git init
git add .
git commit -m "Initial launch"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

3. Go to Vercel, click `Add New Project`, then import this GitHub repository.
4. Framework preset: `Other` (static site). Build command: empty. Output directory: empty.
5. Click `Deploy`.
6. In Vercel project settings, add your custom domain.

### If your current domain is on GitHub Pages

1. Keep code on GitHub, but point DNS to Vercel (do not host on both at once).
2. If using apex domain (`example.com`): add A record(s) to Vercel as shown in your Vercel domain settings.
3. If using subdomain (`www.example.com`): add CNAME to `cname.vercel-dns.com`.
4. Remove old conflicting GitHub Pages DNS records.
5. Wait for DNS propagation, then verify domain in Vercel.

## Final steps before launch

1. Replace `https://your-domain.com` in `robots.txt` and `sitemap.xml` with your real domain.
2. In Vercel, set this exact domain as the primary domain.
3. Update metadata in `index.html` title/description if your brand message changes.
4. Add a backend endpoint when you want to store audience data centrally (currently localStorage only).

## Mission

Build useful tools that help people create cleaner digital experiences with less complexity.
