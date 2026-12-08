import { llmsTxt, mdResponse } from '../data/markdown';
export const GET = () => mdResponse(llmsTxt('es'), 'text/plain');
