import { defineConfig } from 'astro/config';

// Static build for alwaysdata (Apache): every page becomes /path/index.html.
export default defineConfig({
  site: 'https://slzr.alwaysdata.net',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  compressHTML: true,
});
