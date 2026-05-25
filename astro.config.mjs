import { defineConfig } from 'astro/config';

import cloudflare from "@astrojs/cloudflare";

export default defineConfig({
  site: 'https://christiesplacevegas.com',
  compressHTML: true,

  build: {
    inlineStylesheets: 'auto',
  },

  adapter: cloudflare()
});