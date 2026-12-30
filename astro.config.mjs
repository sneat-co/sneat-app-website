// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Custom domain: no repo-name base path needed.
  site: 'https://sneat.app',
  output: 'static',
  outDir: './dist',
  // 404 pages are not content: keep /{locale}/404/ out of the sitemap (the
  // localized 404 is moved to /{locale}/404.html by scripts/localize-404.mjs).
  integrations: [sitemap({ filter: (page) => !/\/404\/?$/.test(page) })],
});
