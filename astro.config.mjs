import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Update SITE_URL here AND in src/config/site.ts when switching to a custom domain (e.g. https://nexaclean.app).
const SITE_URL = 'https://nexacleanop.github.io';

// Real last-modified dates only: articles were substantively edited 2026-12-29
// (published 2026-12-27, see src/data/articles.ts); the privacy policy was
// revised the same day. Pages without a known edit date omit <lastmod>.
const LASTMOD = new Map([
  ['https://nexacleanop.github.io/privacy/', '2026-12-29'],
  ['https://nexacleanop.github.io/about/', '2026-12-29'],
]);
// Article paths are filled from the same edit date used in articles.ts.
const ARTICLE_SLUGS = [
  'guides/bulk-delete-screenshots-android',
  'guides/find-remove-large-videos-android',
  'guides/android-storage-full-no-photos',
  'guides/remove-duplicate-photos-android',
  'guides/clear-app-cache-android-safely',
  'guides/free-up-whatsapp-telegram-storage-android',
  'guides/android-other-storage-explained',
  'devices/samsung-galaxy-storage-full',
  'devices/xiaomi-redmi-poco-storage-cleanup',
  'devices/google-pixel-storage-full',
  'devices/oppo-realme-oneplus-storage-cleanup',
  'devices/motorola-android-storage-full',
  'compare/offline-local-android-cleaner-vs-cloud',
  'compare/nexaclean-vs-manual-android-cleanup',
  'compare/safe-android-storage-cleaner-checklist',
];
for (const slug of ARTICLE_SLUGS) {
  LASTMOD.set(`https://nexacleanop.github.io/${slug}/`, '2026-12-29');
}

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      serialize(item) {
        const lastmod = LASTMOD.get(item.url);
        if (lastmod) item.lastmod = lastmod;
        return item;
      },
    }),
  ],
  build: {
    format: 'directory',
  },
});
