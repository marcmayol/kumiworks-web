import { blogMd, mdResponse } from '../../data/markdown';
export const GET = () => mdResponse(blogMd('en'));
