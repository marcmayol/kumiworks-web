import { homeMd, mdResponse } from '../../data/markdown';
export const GET = () => mdResponse(homeMd('en'));
