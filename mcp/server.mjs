// Servidor MCP de Kumi Works: herramientas de solo lectura sobre lo que publica la web.
// Lee los datos que genera el build (api/catalog.json y las versiones .md de cada página).
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, normalize } from 'node:path';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { z } from 'zod';

const SITE_DIR = process.env.SITE_DIR ?? '/site';
const PORT = Number(process.env.PORT ?? 3000);
const ORIGIN = 'https://kumiworks.dev';

let cache = { mtime: 0, data: null };
async function catalog() {
  const file = join(SITE_DIR, 'api/catalog.json');
  const { mtimeMs } = await stat(file);
  if (mtimeMs !== cache.mtime) cache = { mtime: mtimeMs, data: JSON.parse(await readFile(file, 'utf8')) };
  return cache.data;
}

const Lang = z.enum(['es', 'en']).default('es').describe('Language of the answer: es (Spanish) or en (English).');
const text = (value) => ({ content: [{ type: 'text', text: typeof value === 'string' ? value : JSON.stringify(value, null, 2) }] });

function build() {
  const server = new McpServer({ name: 'kumiworks', title: 'Kumi Works', version: '1.0.1' });

  server.registerTool(
    'list_services',
    {
      title: 'Services and packs',
      description: 'Packs (Diagnosis, Build, AI) and service areas of Kumi Works, with what each one includes.',
      inputSchema: { lang: Lang },
      annotations: { readOnlyHint: true },
    },
    async ({ lang }) => {
      const d = (await catalog()).languages[lang];
      return text({
        description: d.description,
        scope: d.scope,
        maintenance: d.maintenance,
        packs: d.packs.map(({ slug, name, description, url }) => ({ slug, name, description, url })),
        services: d.services,
        tech: d.tech,
      });
    },
  );

  server.registerTool(
    'get_pack',
    {
      title: 'One pack in detail',
      description: 'Everything about one pack: who it is for, what it includes and its FAQ.',
      inputSchema: { slug: z.enum(['diagnosis', 'build', 'ai']).describe('Pack: diagnosis, build or ai.'), lang: Lang },
      annotations: { readOnlyHint: true },
    },
    async ({ slug, lang }) => text((await catalog()).languages[lang].packs.find((p) => p.slug === slug)),
  );

  server.registerTool(
    'how_we_work',
    {
      title: 'How Kumi Works works',
      description: 'The six steps of every project, how AI is used with human review, and what is promised on every project.',
      inputSchema: { lang: Lang },
      annotations: { readOnlyHint: true },
    },
    async ({ lang }) => {
      const d = (await catalog()).languages[lang];
      return text({ method: d.method, promises: d.promises, faq: d.faq });
    },
  );

  server.registerTool(
    'list_articles',
    {
      title: 'Articles',
      description: 'Blog articles with their summary and links.',
      inputSchema: { lang: Lang },
      annotations: { readOnlyHint: true },
    },
    async ({ lang }) => text((await catalog()).languages[lang].articles),
  );

  server.registerTool(
    'get_article',
    {
      title: 'Read an article',
      description: 'Full text of one article in Markdown. Use list_articles to get the slugs.',
      inputSchema: { slug: z.string().describe('Article slug from list_articles.'), lang: Lang },
      annotations: { readOnlyHint: true },
    },
    async ({ slug, lang }) => {
      const a = (await catalog()).languages[lang].articles.find((x) => x.slug === slug);
      if (!a) return { ...text(`No article with slug "${slug}". Call list_articles first.`), isError: true };
      const path = normalize(new URL(a.markdown).pathname).replace(/^\/+/, '');
      return text(await readFile(join(SITE_DIR, path), 'utf8'));
    },
  );

  server.registerTool(
    'get_contact',
    {
      title: 'Contact and quotes',
      description: 'How to contact Kumi Works and ask for a quote. Replies within 48 hours.',
      inputSchema: { lang: Lang },
      annotations: { readOnlyHint: true },
    },
    async ({ lang }) => {
      const c = (await catalog()).contact;
      return text({ email: c.email, form: c.form[lang], linkedin: c.linkedin, note: (await catalog()).languages[lang].scope });
    },
  );

  return server;
}

const readBody = (req) =>
  new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (c) => {
      raw += c;
      if (raw.length > 1e6) req.destroy();
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : undefined);
      } catch (e) {
        reject(e);
      }
    });
  });

createServer(async (req, res) => {
  const url = new URL(req.url, ORIGIN);
  if (url.pathname === '/health') {
    res.writeHead(200, { 'Content-Type': 'text/plain' }).end('ok');
    return;
  }
  if (url.pathname !== '/mcp') {
    res.writeHead(404).end();
    return;
  }
  if (req.method !== 'POST') {
    // Sin sesiones: no hay flujo GET ni DELETE.
    res.writeHead(405, { Allow: 'POST', 'Content-Type': 'application/json' }).end(
      JSON.stringify({ jsonrpc: '2.0', error: { code: -32000, message: 'Method not allowed. POST JSON-RPC to /mcp.' }, id: null }),
    );
    return;
  }
  let body;
  try {
    body = await readBody(req);
  } catch {
    res.writeHead(400, { 'Content-Type': 'application/json' }).end(
      JSON.stringify({ jsonrpc: '2.0', error: { code: -32700, message: 'Parse error' }, id: null }),
    );
    return;
  }
  const server = build();
  const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
  res.on('close', () => {
    transport.close();
    server.close();
  });
  try {
    await server.connect(transport);
    await transport.handleRequest(req, res, body);
  } catch (e) {
    console.error(e);
    if (!res.headersSent)
      res.writeHead(500, { 'Content-Type': 'application/json' }).end(
        JSON.stringify({ jsonrpc: '2.0', error: { code: -32603, message: 'Internal error' }, id: null }),
      );
  }
}).listen(PORT, () => console.log(`kumiworks MCP on :${PORT}`));
