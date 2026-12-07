import { METHOD } from '../data/content';
import { SITE } from '../data/site';

export const methodMd = () =>
  [
    '# Cómo trabajamos',
    '',
    `> ${METHOD.hook}`,
    '',
    ...METHOD.steps.map((s, i) => `${i + 1}. **${s.name}.** ${s.text}`),
    '',
    '## Cómo usamos la IA',
    '',
    ...METHOD.ai.flatMap((p) => [p, '']),
    '## Después de la entrega',
    '',
    ...METHOD.after.flatMap((p) => [p, '']),
    `Contacto: ${SITE.url}/contacto o ${SITE.email}`,
    '',
  ].join('\n');

export const GET = () => new Response(methodMd(), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
