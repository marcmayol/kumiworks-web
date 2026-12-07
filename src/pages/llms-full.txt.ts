import { homeMd, servicesMd, packMd } from '../data/markdown';
import { PACKS } from '../data/site';
export const GET = () =>
  new Response([homeMd(), servicesMd(), ...PACKS.map(packMd)].join('\n---\n\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
