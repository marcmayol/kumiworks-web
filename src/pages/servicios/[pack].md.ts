import type { APIRoute } from 'astro';
import { PACKS, type Pack } from '../../data/site';
import { packMd } from '../../data/markdown';

export function getStaticPaths() {
  return PACKS.map((pack) => ({ params: { pack: pack.slug }, props: { pack } }));
}

export const GET: APIRoute = ({ props }) =>
  new Response(packMd((props as { pack: Pack }).pack), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
