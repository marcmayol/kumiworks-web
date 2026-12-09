import { SITE } from '../../data';

export const GET = () => {
  const body = {
    linkset: [
      {
        anchor: `${SITE.url}/api/catalog.json`,
        'service-desc': [{ href: `${SITE.url}/openapi.json`, type: 'application/openapi+json' }],
        'service-doc': [{ href: `${SITE.url}/llms.txt`, type: 'text/markdown' }],
      },
      {
        anchor: `${SITE.url}/mcp`,
        'service-desc': [{ href: `${SITE.url}/.well-known/mcp/server-card.json`, type: 'application/json' }],
        'service-doc': [{ href: `${SITE.url}/.well-known/agent-skills/kumiworks-quote/SKILL.md`, type: 'text/markdown' }],
      },
    ],
  };
  return new Response(JSON.stringify(body, null, 2), { headers: { 'Content-Type': 'application/linkset+json' } });
};
