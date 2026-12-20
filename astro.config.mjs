import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://mayankkashyap.in',
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
  compressHTML: true,
});
