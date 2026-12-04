// Cloudflare Pages asset adapter. Wrangler uses production-seo-router.js.
import { handleRequest as handleOriginRequest } from './production-seo-router.js';

export function handleRequest(request, env) {
  return handleOriginRequest(request, env?.ASSETS?.fetch.bind(env.ASSETS));
}

export default { fetch: handleRequest };
