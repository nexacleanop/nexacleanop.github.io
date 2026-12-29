export const SITE = {
  name: 'NexaClean',
  // Change this single value (and astro.config.mjs) when moving to a custom domain such as https://nexaclean.app
  url: 'https://nexacleanop.github.io',
  title: 'NexaClean | Android Storage Cleaner and Device Care',
  description:
    'Free Android cleaner for screenshots, duplicates, large videos and apps. Scanning runs on-device; photos are never uploaded. See our privacy policy.',
  packageId: 'com.nexaclean.devicecare',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=com.nexaclean.devicecare',
  ga4Id: 'G-5MT91JT05X',
  gscVerification: '79eC082Fna1ONRhCv3gIORJSuOQr4bwxY56cy-u87dI',
  contactEmail: 'nexaclean20@outlook.com',
  ogImage: '/site-assets/og-banner.png',
  iconImage: '/site-assets/nexaclean-icon.png',
  effectivePrivacyDate: '2026-12-29',
  effectivePrivacyDateLabel: 'December 29, 2026',
} as const;

/**
 * Generates a Google Play Store link with Play Install Referrer UTM attribution.
 * Example: getPlayStoreUrl('home_hero') ->
 * https://play.google.com/store/apps/details?id=com.nexaclean.devicecare&referrer=utm_source%3Dwebsite%26utm_medium%3Dseo%26utm_content%3Dhome_hero
 */
export function getPlayStoreUrl(contentTag: string, medium: string = 'seo'): string {
  const referrer = encodeURIComponent(
    `utm_source=website&utm_medium=${medium}&utm_content=${contentTag}`
  );
  return `https://play.google.com/store/apps/details?id=${SITE.packageId}&referrer=${referrer}`;
}

export function absoluteUrl(path: string): string {
  const cleanBase = SITE.url.replace(/\/$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${cleanBase}${cleanPath}`;
}
