# NexaClean Website (Astro SEO & GEO Hub)

Upgraded Astro static site for **NexaClean** (`com.nexaclean.devicecare`), combining:
- Original visual design (`src/styles/site.css`), `app-ads.txt`, GA4 (`G-5MT91JT05X`), and GSC verification
- Stage 1 SEO/GEO fixes: `llms.txt`, AI-friendly `robots.txt`, `MobileApplication` + `FAQPage` + `HowTo` JSON-LD, WebP screenshots, 1200×630 OG card, Play Install Referrer UTM attribution, and updated Privacy Policy (100% local on-device scanning)
- Stage 3 Content Hub: 15 high-intent GEO pages across `/guides/` (7), `/devices/` (5), and `/compare/` (3) + auto-generated sitemap (`@astrojs/sitemap`)
- Stage 4 CI Automation: GitHub Pages auto-deploy (`.github/workflows/deploy.yml`) + GEO audit gate (`.github/workflows/geo.yml`)

## 1. Local Preview (Before Pushing to GitHub)

Requires Node.js 18.17+ (Node 20 recommended):

```bash
npm install
npm run dev
```

Open `http://localhost:4321/` in your browser to inspect:
- Home: `/`
- Storage Guides: `/guides/` (7 guides)
- Device Guides: `/devices/` (5 brand guides)
- Comparisons: `/compare/` (3 comparison/checklist pages)
- Privacy Policy: `/privacy.html`
- AI Index & Crawlers: `/llms.txt`, `/robots.txt`, `/app-ads.txt`

To test the production build locally:

```bash
npm run build
npm run preview
```

## 2. Switching to a Custom Domain Later (e.g. `nexaclean.app`)

1. Update `SITE_URL` in `astro.config.mjs` and `SITE.url` in `src/config/site.ts`.
2. Update the domain inside `public/robots.txt` and `public/llms.txt` (or run `geo llms --base-url https://nexaclean.app`).
3. Add a `public/CNAME` file containing your custom domain (e.g. `nexaclean.app`).

## 3. Deploying to GitHub Pages (When Ready)

1. Replace your repository contents with this folder (removing old `seo-optimized-v1/` and `.idea/`).
2. Push to `main`.
3. In GitHub Repository **Settings → Pages → Build and deployment → Source**, select **GitHub Actions**.
4. `.github/workflows/deploy.yml` will automatically build and publish the site, and `.github/workflows/geo.yml` will check your GEO score (`min-score: 70`).
