import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://arese.joshuaedo.com',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
});
