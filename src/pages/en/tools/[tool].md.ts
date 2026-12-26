import type { APIRoute } from 'astro';
import { toolMd, mdResponse } from '../../../data/markdown';
import { toolPaths, type Tool } from '../../../data/tools';

export const getStaticPaths = toolPaths;
export const GET: APIRoute = ({ props }) => mdResponse(toolMd('en', (props as { tool: Tool }).tool));
