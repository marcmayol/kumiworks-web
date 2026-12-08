import { contactMd, mdResponse } from '../../data/markdown';
export const GET = () => mdResponse(contactMd('en'));
