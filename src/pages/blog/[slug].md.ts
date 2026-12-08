import type { APIRoute } from 'astro';
import { postMd, mdResponse } from '../../data/markdown';
import { data, type Post } from '../../data';

export const getStaticPaths = () => data('es').POSTS.map((post) => ({ params: { slug: post.slug }, props: { post } }));
export const GET: APIRoute = ({ props }) => mdResponse(postMd('es', (props as { post: Post }).post));
