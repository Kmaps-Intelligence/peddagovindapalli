import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// The site is served from the root of its custom domain.
const base = process.env.BASE_PATH || '/';
const rootPath = `${base.replace(/\/$/, '')}/`;

export default defineConfig({
  site: process.env.SITE_URL || 'https://peddagovindapalli.com',
  base,
  trailingSlash: 'always',
  integrations: [sitemap({ filter: url => new URL(url).pathname !== rootPath })],
  vite: { plugins: [tailwindcss()] }
});
