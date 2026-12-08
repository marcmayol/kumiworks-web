import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const skills = [
  {
    name: 'kumiworks-quote',
    description:
      'Find out what Kumi Works offers (websites, apps, custom software, AI such as AI Brain, website and SEO reviews) and ask it for a quote.',
  },
];

export const GET = () => {
  const body = {
    $schema: 'https://schemas.agentskills.io/discovery/0.2.0/schema.json',
    skills: skills.map((s) => {
      const path = `/.well-known/agent-skills/${s.name}/SKILL.md`;
      const file = readFileSync(`${process.cwd()}/public${path}`);
      return { ...s, type: 'skill-md', url: path, digest: `sha256:${createHash('sha256').update(file).digest('hex')}` };
    }),
  };
  return new Response(JSON.stringify(body, null, 2), { headers: { 'Content-Type': 'application/json' } });
};
