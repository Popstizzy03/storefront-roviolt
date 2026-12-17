// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://roviolt.com',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      // Placeholder legal pages are kept out of the index until finalized.
      filter: (page) => !/\/(privacy|terms)\/?$/.test(page),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
