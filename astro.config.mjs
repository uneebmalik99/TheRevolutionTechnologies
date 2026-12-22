import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

import cloudflare from '@astrojs/cloudflare';

const site = process.env.SITE_URL || 'https://therevolutiontechnologies.tech';

// Pages are prerendered to static HTML. Cloudflare serves the contact API.
export default defineConfig({
  site,
  trailingSlash: 'always',
  output: 'static',
  // Prerender in Node: workerd's clock reads 1970 at module load, which broke "Years in business".
  adapter: cloudflare({ prerenderEnvironment: 'node' }),
  integrations: [sitemap({ filter: (p) => !p.includes('/404') && !p.includes('/api/') })],
  vite: { plugins: [tailwindcss()] },
  image: { layout: 'constrained' },
  security: { checkOrigin: true },
});
