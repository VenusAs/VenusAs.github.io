import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.SITE_URL,
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  // The homepage resolves Three.js through its browser import map.
  vite: { optimizeDeps: { exclude: ['three'] } },
  devToolbar: {
    enabled: false,
  },
  build: {
    format: 'directory',
  },
});
