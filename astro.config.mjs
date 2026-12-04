import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const site = process.env.SITE_URL || 'https://therevolutiontechnologies.tech';

// Pages are prerendered to static HTML. Only /api/contact runs on the server,
// so the Node adapter is used in standalone mode.
export default defineConfig({
  site,
  trailingSlash: 'always',
  output: 'static',
  adapter: node({ mode: 'standalone' }),
  integrations: [sitemap({ filter: (p) => !p.includes('/404') && !p.includes('/api/') })],
  vite: { plugins: [tailwindcss()] },
  image: { layout: 'constrained' },
  security: { checkOrigin: true },
});
