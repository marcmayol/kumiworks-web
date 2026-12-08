import { llmsTxt, mdResponse } from '../../data/markdown';
export const GET = () => mdResponse(llmsTxt('en'), 'text/plain');
