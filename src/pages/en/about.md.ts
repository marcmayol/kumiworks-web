import { aboutMd, mdResponse } from '../../data/markdown';
export const GET = () => mdResponse(aboutMd('en'));
