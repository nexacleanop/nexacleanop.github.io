import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Update SITE_URL here AND in src/config/site.ts when switching to a custom domain (e.g. https://nexaclean.app).
const SITE_URL = 'https://nexacleanop.github.io';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      changefreq: 'weekly',
      priority: 0.7,
    }),
  ],
  build: {
    format: 'directory',
  },
});
