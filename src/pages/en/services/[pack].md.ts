import type { APIRoute } from 'astro';
import { packMd, mdResponse } from '../../../data/markdown';
import { data, type Pack } from '../../../data';

export const getStaticPaths = () => data('en').PACKS.map((pack) => ({ params: { pack: pack.slug }, props: { pack } }));
export const GET: APIRoute = ({ props }) => mdResponse(packMd('en', (props as { pack: Pack }).pack));
