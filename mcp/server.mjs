// Servidor MCP de Kumi Works: herramientas de solo lectura sobre lo que publica la web.
// Lee los datos que genera el build (api/catalog.json y las versiones .md de cada página).
import { createServer } from 'node:http';
import { readFile, readdir, stat } from 'node:fs/promises';
import { join, normalize, relative } from 'node:path';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { z } from 'zod';
import { contactHandler, smtpSender } from './contact.mjs';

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

// ---- Búsqueda en toda la web (GET /.well-known/search?q= y herramienta search_site) ----
// Índice en memoria con las versiones .md de cada página. Se rehace cuando cambia catalog.json (cada publicación).
const STOP = new Set('a al and are as at be by con de del el en es for from how i in is it la las lo los mi my no o of on or para por que qué se su the to un una y you your'.split(' '));
const fold = (s) => Array.from(s, (c) => c.normalize('NFD')[0].toLowerCase());
const terms = (q) => [...new Set(fold(q).join('').split(/[^\p{L}\p{N}]+/u).filter((t) => t.length > 1 && !STOP.has(t)))];
const plain = (md) =>
  md
    .replace(/^---\n[\s\S]*?\n---\n/, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*_`>#]+/g, '')
    .replace(/\s+/g, ' ')
    .trim();

const htmlText = (html) =>
  (html.match(/<main[\s\S]*?<\/main>/)?.[0] ?? html)
    .replace(/<(script|style|svg|nav|footer)[\s\S]*?<\/\1>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim();

let index = { mtime: -1, docs: [] };
async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.')) continue;
    const full = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(full)));
    else if (/\.(md|html)$/.test(e.name) && e.name !== '404.html') out.push(full);
  }
  return out;
}
async function docs() {
  const { mtimeMs } = await stat(join(SITE_DIR, 'api/catalog.json'));
  if (mtimeMs === index.mtime) return index.docs;
  const list = [];
  const files = await walk(SITE_DIR);
  const mds = new Set(files.filter((f) => f.endsWith('.md')));
  for (const file of files) {
    const isHtml = file.endsWith('.html');
    // Una página con versión .md se indexa por su .md; las que solo tienen HTML, por su texto.
    if (isHtml && mds.has(file.replace(/\.html$/, '.md'))) continue;
    const rel = relative(SITE_DIR, file).split('\\').join('/');
    const raw = await readFile(file, 'utf8');
    const title = (isHtml ? raw.match(/<title>([^<]*)<\/title>/)?.[1] : raw.match(/^# (.+)$/m)?.[1])?.trim() ?? rel;
    const page = '/' + rel.replace(/\.(md|html)$/, '').replace(/(^|\/)index$/, '');
    const body = Array.from(isHtml ? htmlText(raw) : plain(raw));
    const url = ORIGIN + (page === '/' ? '/' : page.replace(/\/$/, ''));
    list.push({ title, url, md: isHtml ? null : `${ORIGIN}/${rel}`, lang: rel.startsWith('en/') ? 'en' : 'es', body, folded: fold(body.join('')).join(''), ftitle: fold(title).join('') });
  }
  index = { mtime: mtimeMs, docs: list };
  return list;
}
const count = (hay, needle) => {
  let n = 0;
  for (let i = hay.indexOf(needle); i !== -1 && n < 20; i = hay.indexOf(needle, i + needle.length)) n++;
  return n;
};
async function searchSite(q, { lang, limit = 8 } = {}) {
  const ts = terms(q);
  const phrase = fold(q).join('').trim();
  const found = [];
  for (const d of await docs()) {
    if (lang && d.lang !== lang) continue;
    let score = 0;
    let first = -1;
    for (const t of ts) {
      const inTitle = d.ftitle.includes(t);
      const n = count(d.folded, t);
      if (!inTitle && !n) continue;
      score += (inTitle ? 6 : 0) + Math.min(n, 10);
      const at = d.folded.indexOf(t);
      if (at !== -1 && (first === -1 || at < first)) first = at;
    }
    if (ts.length > 1 && phrase.length > 3 && d.folded.includes(phrase)) score += 8;
    if (score) found.push({ d, score, first });
  }
  found.sort((a, b) => b.score - a.score);
  return found.slice(0, limit).map(({ d, first }) => {
    const from = Math.max(0, first - 120);
    const snip = d.body.slice(from, from + 360).join('').trim();
    return { title: d.title, url: d.url, markdown: d.md, lang: d.lang, snippet: (from ? '…' : '') + snip + (from + 360 < d.body.length ? '…' : '') };
  });
}
const resultsMd = (q, results) =>
  [
    `# Search results for: "${q.replace(/"/g, "'")}"`,
    '',
    results.length
      ? `${results.length} result(s) from kumiworks.dev. Each result links to the page and, when it has one, to its Markdown version.`
      : `No results. Try other words, or read ${ORIGIN}/llms.txt for an overview of the site.`,
    '',
    ...results.flatMap((r, i) => [`## ${i + 1}. ${r.title}`, '', `- URL: ${r.url}`, ...(r.markdown ? [`- Markdown: ${r.markdown}`] : []), `- Language: ${r.lang}`, '', r.snippet, '']),
  ].join('\n');

function build() {
  const server = new McpServer({ name: 'kumiworks', title: 'Kumi Works', version: '1.1.0' });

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
        solutions: d.solutions,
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
    'search_site',
    {
      title: 'Search the site',
      description: 'Search every page and article of kumiworks.dev with keywords or a question, in Spanish or English. Returns the best matches with their links and a snippet.',
      inputSchema: {
        query: z.string().min(2).max(200).describe('Words or a question to search for.'),
        lang: z.enum(['es', 'en']).optional().describe('Only pages in this language. Leave empty to search both.'),
      },
      annotations: { readOnlyHint: true },
    },
    async ({ query, lang }) => text(resultsMd(query, await searchSite(query, { lang }))),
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
      return text({ email: c.email, phone: c.phone, form: c.form[lang], linkedin: c.linkedin, note: (await catalog()).languages[lang].scope });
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

const contact = contactHandler({ send: smtpSender() });

createServer(async (req, res) => {
  const url = new URL(req.url, ORIGIN);
  if (url.pathname === '/health') {
    res.writeHead(200, { 'Content-Type': 'text/plain' }).end('ok');
    return;
  }
  if (url.pathname === '/api/contact') {
    await contact(req, res);
    return;
  }
  if (url.pathname === '/.well-known/search') {
    const md = { 'Content-Type': 'text/markdown; charset=utf-8', 'Accept-Query': 'text/plain', 'Access-Control-Allow-Origin': '*' };
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { ...md, Allow: 'GET, HEAD' }).end('# Method not allowed\n\nUse GET /.well-known/search?q={query}\n');
      return;
    }
    const q = (url.searchParams.get('q') ?? '').trim().slice(0, 200);
    if (q.length < 2) {
      res.writeHead(400, md).end(`# Search\n\nAdd a query: ${ORIGIN}/.well-known/search?q={query}\n`);
      return;
    }
    const lang = ['es', 'en'].includes(url.searchParams.get('lang')) ? url.searchParams.get('lang') : undefined;
    const limit = Math.min(Math.max(Number(url.searchParams.get('limit')) || 8, 1), 20);
    try {
      const body = resultsMd(q, await searchSite(q, { lang, limit }));
      res.writeHead(200, { ...md, 'Cache-Control': 'public, max-age=300' }).end(req.method === 'HEAD' ? undefined : body);
    } catch (e) {
      console.error(e);
      res.writeHead(503, { ...md, 'Retry-After': '30' }).end('# Search unavailable\n\nThe index is not ready. Try again in a moment.\n');
    }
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
