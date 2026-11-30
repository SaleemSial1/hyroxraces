import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const comingSoon = [
  '/races/',
  '/gyms/',
  '/divisions/',
  '/stations/',
  '/results/',
  '/training/',
  '/gear/',
  '/race-day/',
];

export default defineConfig({
  site: 'https://hyroxraces.com',
  trailingSlash: 'always',
  compressHTML: true,
  integrations: [
    sitemap({
      filter: (page) => !comingSoon.some((path) => page.endsWith(path)),
    }),
  ],
});
