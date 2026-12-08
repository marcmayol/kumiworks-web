import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://kumiworks.dev',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
  redirects: {
    '/blog/cerebro-de-empresa': '/blog/ai-brain',
    '/en/blog/company-brain': '/en/blog/ai-brain',
    '/servicios/launch': '/servicios/build',
    '/servicios/insight': '/servicios/diagnosis',
    '/en/services/insight': '/en/services/diagnosis',
    '/en/services/launch': '/en/services/build',
  },
  integrations: [sitemap()],
});
