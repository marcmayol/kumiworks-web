import { servicesMd, mdResponse } from '../../data/markdown';
export const GET = () => mdResponse(servicesMd('en'));
