import { bookingsMd, mdResponse } from '../../data/markdown';
export const GET = () => mdResponse(bookingsMd('en'));
