import { SITE } from '../data';

export const GET = () => {
  const body = {
    openapi: '3.1.0',
    info: {
      title: 'Kumi Works public API',
      version: '1.0.0',
      description:
        'Read-only data about Kumi Works: services, packs, method, articles and contact, in Spanish and English. The same data is available as MCP tools at /mcp.',
      contact: { name: SITE.name, email: SITE.email, url: SITE.url },
    },
    servers: [{ url: SITE.url }],
    paths: {
      '/api/catalog.json': {
        get: {
          operationId: 'getCatalog',
          summary: 'Services, packs, method, articles and contact in both languages',
          responses: {
            '200': { description: 'The catalogue', content: { 'application/json': { schema: { type: 'object' } } } },
          },
        },
      },
      '/llms.txt': {
        get: {
          operationId: 'getLlmsTxt',
          summary: 'Site summary for language models',
          responses: { '200': { description: 'Markdown', content: { 'text/markdown': { schema: { type: 'string' } } } } },
        },
      },
    },
  };
  return new Response(JSON.stringify(body, null, 2), { headers: { 'Content-Type': 'application/json' } });
};
