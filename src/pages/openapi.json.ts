import { SITE } from '../data';

export const GET = () => {
  const body = {
    openapi: '3.1.0',
    info: {
      title: 'Kumi Works public API',
      version: '1.1.0',
      description:
        'Read-only data about Kumi Works: services, packs, method, articles and contact, in Spanish and English, plus a site search. The same data is available as MCP tools at /mcp.',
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
      '/.well-known/search': {
        get: {
          operationId: 'searchSite',
          summary: 'Search every page and article of the site',
          description:
            'Keyword or natural-language search across all pages, in Spanish and English. Returns the best matches as Markdown, each with its URL, its Markdown version and a snippet.',
          parameters: [
            { name: 'q', in: 'query', required: true, description: 'Words or a question.', schema: { type: 'string', minLength: 2, maxLength: 200 } },
            { name: 'lang', in: 'query', required: false, description: 'Only pages in this language.', schema: { type: 'string', enum: ['es', 'en'] } },
            { name: 'limit', in: 'query', required: false, description: 'Maximum results (1 to 20, default 8).', schema: { type: 'integer', minimum: 1, maximum: 20 } },
          ],
          responses: {
            '200': { description: 'Results', content: { 'text/markdown': { schema: { type: 'string' } } } },
            '400': { description: 'Missing query', content: { 'text/markdown': { schema: { type: 'string' } } } },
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
