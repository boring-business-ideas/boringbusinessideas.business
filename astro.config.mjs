// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://boringbusinessideas.business',
  // Pages are prerendered to static HTML; a route opts into the server with
  // `export const prerender = false` (see src/pages/api/health.ts).
  output: 'static',
  adapter: vercel(),
  devToolbar: { enabled: false },
  build: {
    // The Content-Security-Policy in vercel.json allows no inline styles.
    inlineStylesheets: 'never',
  },
});
