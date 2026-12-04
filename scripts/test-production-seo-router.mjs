import assert from 'node:assert/strict';
import { writeFile, mkdir } from 'node:fs/promises';
import { canonicalPaths } from '../cloudflare/mercedes-seo-router.js';
import { permanentRedirects, retiredPaths } from '../cloudflare/hosting-route-policy.js';
const { handleRequest } = await import(new URL(process.argv[2] || '../cloudflare/production-seo-router.js', import.meta.url));

const protectionPairs = [
  ['/ppf', '/services/paint-protection-film'],
  ['/services/ppf', '/services/paint-protection-film'],
  ['/paint-protection', '/services/paint-protection-dubai'],
  ['/car-paint-protection', '/services/paint-protection-dubai'],
  ['/services/paint-protection', '/services/paint-protection-dubai'],
  ['/services/car-paint-protection', '/services/paint-protection-dubai'],
].flatMap(([source, target]) => [[source, target], [`/ar${source}`, `/ar${target}`]]);
const protectionCanonicalPaths = [...new Set(protectionPairs.map(([, target]) => target))];
const pairs = permanentRedirects;
const queries = ['', '?utm_source=google&gclid=qa-check&tag=a&tag=b&text=a%20b'];
let redirects = 0, passthroughs = 0, guardedRequests = 0, notFoundChecks = 0, originResponseChecks = 0, protectionNormalizationChecks = 0, protectionSafetyChecks = 0;
const assertGuardedRequest = (forwarded, original) => {
  assert.notEqual(forwarded, original);
  assert.equal(forwarded.url, original.url);
  assert.equal(forwarded.method, original.method);
  assert.deepEqual([...forwarded.headers], [...original.headers]);
  assert.equal(forwarded.redirect, 'manual');
  guardedRequests++;
};
for (const [source, target] of pairs) {
  for (const host of ['https://digitecme.com', 'http://digitecme.com', 'https://www.digitecme.com', 'http://www.digitecme.com']) {
    for (const variant of [source, `${source}/`, source.toUpperCase().replaceAll('/', '//')]) {
      for (const method of ['GET', 'HEAD']) for (const query of queries) {
        const response = await handleRequest(new Request(`${host}${variant}${query}`, { method }), () => { throw new Error('Alias reached origin'); });
        assert.equal(response.status, 308);
        assert.equal(response.headers.get('location'), `https://digitecme.com${target}${query}`);
        redirects++;
      }
    }
  }
}
for (const route of protectionCanonicalPaths) {
  for (const host of ['https://digitecme.com', 'http://digitecme.com', 'https://www.digitecme.com', 'http://www.digitecme.com']) {
    for (const variant of [route, `${route}/`, route.toUpperCase().replaceAll('/', '//')]) {
      for (const method of ['GET', 'HEAD']) for (const query of queries) {
        const request = new Request(`${host}${variant}${query}`, { method });
        const expected = `https://digitecme.com${route}${query}`;
        const origin = new Response(method === 'HEAD' ? null : 'canonical origin', { status: 200 });
        let calls = 0;
        const response = await handleRequest(request, forwarded => { assert.equal(forwarded, request); calls++; return origin; });
        if (request.url === expected) { assert.equal(response, origin); assert.equal(calls, 1); }
        else { assert.equal(response.status, 308); assert.equal(response.headers.get('location'), expected); assert.equal(calls, 0); }
        protectionNormalizationChecks++;
      }
    }
  }
}
for (const route of [...canonicalPaths, ...protectionCanonicalPaths, '/services/tire-repair-dubai', '/ar/services/tire-repair-dubai', '/services/head-unit-repair-dubai', '/services/cadillac-cue-screen-repair-dubai', '/brands/bmw-service-dubai', '/unknown-page', '/functions/contact', '/assets/app.js']) {
  for (const method of ['GET', 'HEAD', 'POST']) {
    const request = new Request(`https://digitecme.com${route}?keep=1`, { method, headers: { 'X-Router-Test': 'preserve' } });
    let count = 0;
    const response = await handleRequest(request, r => {
      if (['GET', 'HEAD'].includes(method) && ['/unknown-page', '/assets/app.js'].includes(route)) assertGuardedRequest(r, request);
      else assert.equal(r, request);
      count++;
      return new Response('origin', {status:200});
    });
    assert.equal(count, 1); assert.equal(response.status, 200); passthroughs++;
  }
}
// The PPF scope must not intercept mutations, application endpoints, another
// hostname or an unrelated valid page merely because its query mentions PPF.
for (const route of [...protectionPairs.map(([source]) => source), ...protectionCanonicalPaths]) {
  for (const method of ['POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS']) {
    const body = method === 'OPTIONS' ? undefined : '{"preserve":"body"}';
    const request = new Request(`https://digitecme.com${route}/?tag=a&tag=b`, { method, headers: { 'X-Router-Test': 'preserve', 'Content-Type': 'application/json' }, body });
    const response = await handleRequest(request, async forwarded => {
      assert.equal(forwarded, request); assert.equal(await forwarded.text(), body || '');
      return new Response('unchanged', { status: 202 });
    });
    assert.equal(response.status, 202); assert.equal(await response.text(), 'unchanged'); protectionSafetyChecks++;
  }
}
for (const url of ['https://unrelated.example/ppf/', 'https://digitecme.com/api/ppf', 'https://digitecme.com/functions/ppf', 'https://digitecme.com/cdn-cgi/ppf', 'https://digitecme.com/tuning?next=/ppf']) {
  for (const method of ['GET', 'HEAD']) {
    const request = new Request(url, { method });
    const response = await handleRequest(request, forwarded => { assert.equal(forwarded, request); return new Response(null, { status: 202 }); });
    assert.equal(response.status, 202); protectionSafetyChecks++;
  }
}
for (const url of ['https://unrelated.example/services/tire-repair', 'https://digitecme.com/services/tire-repair-extra', 'https://digitecme.com/services/mercedes-repair-dubai']) {
  const request = new Request(url, {method:'POST'});
  const response = await handleRequest(request, r => { assert.equal(r, request); return new Response('unchanged'); });
  assert.equal(await response.text(), 'unchanged'); passthroughs++;
}
for (const pathname of ['/unknown-page', '/ar/unknown-page']) {
  for (const method of ['GET', 'HEAD']) {
    const request = new Request(`https://digitecme.com${pathname}?tag=a&tag=b`, { method, headers: { 'X-Router-Test': 'preserve' } });
    let count = 0;
    const response = await handleRequest(request, r => {
      assertGuardedRequest(r, request); count++;
      return new Response('<!doctype html><title>SPA fallback</title>', {status:200, headers:{'Content-Type':'text/html; charset=utf-8'}});
    });
    assert.equal(count, 1);
    assert.equal(response.status, 404);
    assert.equal(response.headers.get('x-robots-tag'), 'noindex, follow');
    assert.equal(response.headers.get('content-language'), pathname.startsWith('/ar/') ? 'ar' : 'en');
    const html = await response.text();
    if (method === 'HEAD') assert.equal(html, '');
    else assert.match(html, new RegExp(`<html lang="${pathname.startsWith('/ar/') ? 'ar' : 'en'}"`));
    notFoundChecks++;
  }
}
for (const [pathname, contentType, content] of [['/assets/app.js', 'application/javascript', 'console.log("asset")'], ['/images/test-router.png', 'image/png', 'image']]) {
  const request = new Request(`https://digitecme.com${pathname}?keep=1`, {headers:{'X-Router-Test':'preserve'}});
  const origin = new Response(content, {status:200, headers:{'Content-Type':contentType}});
  let count = 0;
  const response = await handleRequest(request, r => { assertGuardedRequest(r, request); count++; return origin; });
  assert.equal(count, 1); assert.equal(response, origin);
  assert.equal(response.status, 200); assert.equal(response.headers.get('content-type'), contentType);
  assert.equal(await response.text(), content); originResponseChecks++;
}
for (const status of [302, 307, 503]) {
  const request = new Request('https://digitecme.com/unknown-origin-response?keep=1', {headers:{'X-Router-Test':'preserve'}});
  const location = 'https://digitecme.com/about?tag=a&tag=b';
  const origin = new Response('origin response', {status, headers:{'Content-Type':'text/html', ...(status < 400 ? {'Location':location} : {})}});
  let count = 0;
  const response = await handleRequest(request, r => { assertGuardedRequest(r, request); count++; return origin; });
  assert.equal(count, 1); assert.equal(response, origin); assert.equal(response.status, status);
  assert.equal(response.headers.get('location'), status < 400 ? location : null);
  assert.equal(await response.text(), 'origin response'); originResponseChecks++;
}
const oilPaths = ['/services/mercedes-oil-change-dubai/', '/ar/services/mercedes-oil-change-dubai/'];
for (const pathname of oilPaths) {
  for (const method of ['GET', 'HEAD']) {
    const request = new Request(`https://digitecme.com${pathname}?tag=a&tag=b`, { method });
    const page = new Response(method === 'HEAD' ? null : 'Canonical oil page', {
      status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' },
    });
    const response = await handleRequest(request, forwarded => { assert.equal(forwarded, request); return page; });
    assert.equal(response, page);
    assert.equal(response.headers.get('location'), null);
  }
}
for (const pathname of retiredPaths) {
  for (const method of ['GET', 'HEAD']) {
    const url = `https://digitecme.com${pathname}?tag=a&tag=b`;
    const response = await handleRequest(new Request(url, { method }), () => { throw new Error('Retired path reached origin'); });
    assert.equal(response.status, 410);
    assert.equal(response.headers.get('location'), null);
    const language = pathname.startsWith('/ar/') ? 'ar' : 'en';
    assert.equal(response.headers.get('content-language'), language);
    assert.equal(response.headers.get('x-robots-tag'), 'noindex, follow');
    const html = await response.text();
    if (method === 'HEAD') assert.equal(html, '');
    else {
      assert.match(html, /<h1[^>]*>404<\/h1>/);
      assert.doesNotMatch(html, /rel="canonical"/);
    }
  }
}
const mutation = new Request('https://digitecme.com/unknown-page?keep=1', {method:'POST', headers:{'Content-Type':'application/json'}, body:'{"unchanged":true}'});
let mutationCount = 0;
const mutationResponse = await handleRequest(mutation, async r => {
  assert.equal(r, mutation); mutationCount++;
  assert.equal(await r.text(), '{"unchanged":true}');
  return new Response('mutation unchanged', {status:202});
});
assert.equal(mutationCount, 1); assert.equal(mutationResponse.status, 202); passthroughs++;
const unrelated = new Request('https://unrelated.example/services/tire-repair?keep=1');
const unrelatedResponse = await handleRequest(unrelated, r => { assert.equal(r, unrelated); return new Response('unrelated unchanged', {status:202}); });
assert.equal(unrelatedResponse.status, 202); passthroughs++;
const outputDir = process.env.SEO_ROUTER_TEST_OUTPUT_DIR || 'release-qa.local/production-router';
await mkdir(outputDir, {recursive:true});
const report = { testedAt:new Date().toISOString(), passed:true, redirects, passthroughs, guardedRequests, notFoundChecks, originResponseChecks, protectionAliases:protectionPairs.length, protectionNormalizationChecks, protectionSafetyChecks, retiredChecks: retiredPaths.length * 2, oilHoldChecks: oilPaths.length * 2, deployed:false, scope:`${pairs.length} aliases plus known PPF/paint-options/Mercedes/tyre normalization; canonical, endpoint, unrelated-host and mutation identity; unknown GET/HEAD request preservation and manual origin fetch; HTML 404, HEAD body, assets and origin redirects/errors` };
await writeFile(`${outputDir}/${process.argv[2] ? 'scoped-router-bundle-tests' : 'scoped-router-tests'}.json`, JSON.stringify(report,null,2));
console.log(report);
