import type { APIRoute } from 'astro';
import { packMd, mdResponse } from '../../data/markdown';
import { data, type Pack } from '../../data';

export const getStaticPaths = () => data('es').PACKS.map((pack) => ({ params: { pack: pack.slug }, props: { pack } }));
export const GET: APIRoute = ({ props }) => mdResponse(packMd('es', (props as { pack: Pack }).pack));
