import { defineConfig } from 'astro/config';
import tailwind from '@tailwindcss/vite';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://mariankoehler.me',

  vite: {
    plugins: [tailwind()],
    // The CSP only allows fonts from files, not embedded data: URLs.
    build: { assetsInlineLimit: 0 },
  },

  integrations: [react(), sitemap()],
});