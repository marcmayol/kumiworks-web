import { fullText, mdResponse } from '../data/markdown';
export const GET = () => mdResponse(fullText('es'), 'text/plain');
