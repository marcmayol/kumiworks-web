import type { APIRoute } from 'astro';
import { POSTS, postMd, type Post } from '../../data/content';
import { SITE } from '../../data/site';

export function getStaticPaths() {
  return POSTS.map((post) => ({ params: { slug: post.slug }, props: { post } }));
}

export const GET: APIRoute = ({ props }) =>
  new Response(postMd((props as { post: Post }).post, SITE.url), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
