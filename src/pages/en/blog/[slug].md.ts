import type { APIRoute } from 'astro';
import { postMd, mdResponse } from '../../../data/markdown';
import { data, type Post } from '../../../data';

export const getStaticPaths = () => data('en').POSTS.map((post) => ({ params: { slug: post.slug }, props: { post } }));
export const GET: APIRoute = ({ props }) => mdResponse(postMd('en', (props as { post: Post }).post));
