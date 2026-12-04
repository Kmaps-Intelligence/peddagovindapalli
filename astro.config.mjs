import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const base = process.env.BASE_PATH || '/peddagovindapalli';
const rootPath = `${base.replace(/\/$/, '')}/`;

export default defineConfig({
  site: process.env.SITE_URL || 'https://kmaps-intelligence.github.io',
  base,
  trailingSlash: 'always',
  integrations: [sitemap({ filter: url => new URL(url).pathname !== rootPath })],
  vite: { plugins: [tailwindcss()] }
});
