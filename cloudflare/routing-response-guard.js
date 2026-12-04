import { validPaths, notFoundHtml } from './routing-response-data.js';
import { permanentRedirects, retiredPaths } from './hosting-route-policy.js';
import { isPreservedOilPath, normalizeContentPath } from '../src/lib/historical-paths.js';

const siteOrigin = 'https://digitecme.com';
const productionHosts = new Set(['digitecme.com', 'www.digitecme.com']);
const valid = new Set(validPaths);
const aliases = new Map(permanentRedirects);
const retired = new Set(retiredPaths);

function redirect(url, path) {
  const target = new URL(siteOrigin);
  target.pathname = path;
  target.search = url.search;
  return Response.redirect(target.href, 308);
}

function errorResponse(request, path, status) {
  const language = path === '/ar' || path.startsWith('/ar/') ? 'ar' : 'en';
  return new Response(request.method === 'HEAD' ? null : notFoundHtml[language], {
    status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Language': language,
      'X-Robots-Tag': 'noindex, follow',
      'Cache-Control': 'no-store',
    },
  });
}

export async function guardResponse(request, originFetch = fetch) {
  const url = new URL(request.url);
  if (!['GET', 'HEAD'].includes(request.method) || !productionHosts.has(url.hostname)) return originFetch(request);

  const normalized = normalizeContentPath(url.pathname);
  if (/^\/(?:api|functions|cdn-cgi)(?:\/|$)/.test(normalized)) return originFetch(request);

  const aliasTarget = aliases.get(normalized);
  if (aliasTarget) return redirect(url, aliasTarget);
  if (retired.has(normalized)) return errorResponse(request, normalized, 410);

  const wrongOrigin = url.origin !== siteOrigin;
  if (valid.has(normalized)) {
    // Both Mercedes oil URL forms remain live until current canonical evidence.
    const path = isPreservedOilPath(url.pathname) ? url.pathname : normalized;
    return wrongOrigin || path !== url.pathname ? redirect(url, path) : originFetch(request);
  }

  // Keep real origin redirects, assets and operational errors visible to users.
  // The static origin can reply with a successful homepage HTML for any path.
  const response = await originFetch(new Request(request, { redirect: 'manual' }));
  if (response.status !== 404 && (!response.ok || !response.headers.get('content-type')?.includes('text/html'))) {
    if (wrongOrigin && response.ok) {
      if (response.body) await response.body.cancel();
      return redirect(url, url.pathname);
    }
    return response;
  }

  if (response.body) await response.body.cancel();
  return errorResponse(request, normalized, 404);
}
