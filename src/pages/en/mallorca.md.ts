import { mallorcaMd, mdResponse } from '../../data/markdown';
export const GET = () => mdResponse(mallorcaMd('en'));
