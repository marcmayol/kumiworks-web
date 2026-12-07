import { servicesMd } from '../data/markdown';
export const GET = () => new Response(servicesMd(), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
