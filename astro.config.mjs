// @ts-check
import { defineConfig } from 'astro/config';

// One small page, so the styles and script ship inside the HTML.
export default defineConfig({
  site: 'https://joshuahook.me',
  server: { host: "0.0.0.0" },
  build: { inlineStylesheets: 'always' },
  vite: { build: { assetsInlineLimit: 100000 } }
});
