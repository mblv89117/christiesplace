import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://christiesplacevegas.com',
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto',
  },
});
