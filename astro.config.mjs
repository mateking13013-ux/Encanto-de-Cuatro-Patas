import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.encantodecuatropatas.com',
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto'
  }
});
