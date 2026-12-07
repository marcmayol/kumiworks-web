import { homeMd, servicesMd, packMd } from '../data/markdown';
import { PACKS, SITE } from '../data/site';
import { POSTS, postMd } from '../data/content';
import { methodMd } from './metodo.md';
export const GET = () =>
  new Response([homeMd(), servicesMd(), ...PACKS.map(packMd), methodMd(), ...POSTS.map((p) => postMd(p, SITE.url))].join('\n---\n\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
