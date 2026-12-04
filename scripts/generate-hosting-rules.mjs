import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';
import { isPreservedOilPath } from '../src/lib/historical-paths.js';

const root = process.cwd();
const distDirectory = path.join(root, 'dist');
const serverEntry = path.join(root, 'dist-server', 'entry-server.js');
const discontinuedBrandSlugs = [
  'abarth-service-dubai',
  'alfa-romeo-service-dubai',
  'fiat-service-dubai',
  'infiniti-service-dubai',
  'lexus-service-dubai',
  'lotus-service-dubai',
  'mazda-service-dubai',
  'mitsubishi-service-dubai',
  'nissan-service-dubai',
  'renault-service-dubai',
  'toyota-service-dubai',
];
const discontinuedArticleSlugs = [
  'alfa-romeo-best-workshop-dubai',
  'lexus-best-workshop-dubai',
  'nissan-best-workshop-dubai',
  'toyota-best-workshop-dubai',
];
const coreDiscontinuedServices = [
  'oil-change',
  'brake-repair',
  'transmission-repair',
  'ac-repair',
  'suspension-repair',
  'engine-diagnostics',
];
const extendedDiscontinuedServices = [
  ...coreDiscontinuedServices,
  'mechanical-repair',
  'steering-repair',
  'battery-replacement',
  'electrical-repair',
  'exhaust-repair',
  'fuel-system-repair',
  'body-repair',
  'tire-repair',
];
const appSource = await readFile(path.join(root, 'src', 'App.tsx'), 'utf8');
const servicePageSource = await readFile(path.join(root, 'src', 'pages', 'ServicePage.tsx'), 'utf8');
const { getPublicRoutes } = await import(pathToFileURL(serverEntry).href);
const validRoutes = new Set(getPublicRoutes().map((route) => route.path));
await mkdir(distDirectory, { recursive: true });

const redirects = new Map();
const addRedirect = (source, destination) => {
  if (!source.startsWith('/') || !destination.startsWith('/')) {
    throw new Error(`Redirects must use root-relative paths: ${source} -> ${destination}`);
  }
  const existing = redirects.get(source);
  if (existing && existing !== destination) {
    throw new Error(`Conflicting redirects for ${source}: ${existing} and ${destination}`);
  }
  redirects.set(source, destination);
};

// Keep deploy-time redirects synchronized with every literal React <Navigate>.
const literalRoutePattern = /<Route\s+path="([^"]+)"\s+element=\{<(?:Navigate|PreserveQueryNavigate)\s+to="([^"]+)"\s+replace\s*\/>\}\s*\/>/g;
for (const match of appSource.matchAll(literalRoutePattern)) {
  if (!/[:*]/.test(match[1])) addRedirect(match[1], match[2]);
}

const readArrayPairs = (source, declarationName) => {
  const block = source.match(new RegExp(`const\\s+${declarationName}[^=]*=\\s*\\[([\\s\\S]*?)\\n\\];`))?.[1];
  if (!block) throw new Error(`Unable to find ${declarationName}`);
  return [...block.matchAll(/\["([^"]+)",\s*"([^"]+)"\]/g)].map((match) => [match[1], match[2]]);
};

for (const [serviceSlug, destination] of readArrayPairs(appSource, 'mercedesBrandServiceRedirects')) {
  addRedirect(`/brands/mercedes-benz-service-dubai/${serviceSlug}`, destination);
  addRedirect(`/ar/brands/mercedes-benz-service-dubai/${serviceSlug}`, `/ar${destination}`);
}

const readObjectPairs = (source, declarationName) => {
  const block = source.match(new RegExp(`const\\s+${declarationName}[^=]*=\\s*\\{([\\s\\S]*?)\\n\\};`))?.[1];
  if (!block) throw new Error(`Unable to find ${declarationName}`);
  return [...block.matchAll(/'([^']+)'\s*:\s*'([^']+)'/g)].map((match) => [match[1], match[2]]);
};

for (const [oldSlug, newSlug] of readObjectPairs(servicePageSource, 'OLD_TO_NEW_SLUG')) {
  addRedirect(`/services/${oldSlug}`, `/services/${newSlug}`);
  addRedirect(`/ar/services/${oldSlug}`, `/ar/services/${newSlug}`);
}
for (const [oldSlug, destination] of readObjectPairs(servicePageSource, 'EXTERNAL_REDIRECTS')) {
  addRedirect(`/services/${oldSlug}`, destination);
  addRedirect(`/ar/services/${oldSlug}`, `/ar${destination}`);
}

// Legacy English URLs may also have been crawled below /ar. Retain locale when
// the target has an Arabic equivalent instead of sending visitors to English.
for (const [source, destination] of [...redirects]) {
  if (source === '/' || source.startsWith('/ar/')) continue;
  const localizedSource = `/ar${source}`;
  const localizedDestination = destination === '/' ? '/ar' : `/ar${destination}`;
  if (!redirects.has(localizedSource)) addRedirect(localizedSource, localizedDestination);
}

// Only the explicit, reviewed Arabic fallback inventory may expand source routes
// with dynamic React parameters into real redirect paths.
const localizedFallbacks = JSON.parse(await readFile(path.join(root, 'src/i18n/arabic-route-fallbacks.json'), 'utf8'));
for (const [source, destination] of Object.entries(localizedFallbacks)) addRedirect(source, destination);

const flattenDestination = (source) => {
  let destination = redirects.get(source);
  const visited = new Set([source]);
  while (redirects.has(destination)) {
    if (visited.has(destination)) {
      throw new Error(`Redirect loop detected from ${source}`);
    }
    visited.add(destination);
    destination = redirects.get(destination);
  }
  return destination;
};

for (const source of redirects.keys()) redirects.set(source, flattenDestination(source));

for (const [source, destination] of redirects) {
  if (validRoutes.has(source)) {
    throw new Error(`Redirect source is also a public content route: ${source}`);
  }
  if (!validRoutes.has(destination)) {
    throw new Error(`Redirect destination is not a public content route: ${source} -> ${destination}`);
  }
}

const sortedRedirects = [...redirects].sort(([left], [right]) => left.localeCompare(right));
const redirectsFile = [
  '# Generated by scripts/generate-hosting-rules.mjs. Do not edit by hand.',
  '# Static 308 redirects preserve authority and avoid redirect chains.',
  ...sortedRedirects.map(([source, destination]) => `${source} ${destination} 308`),
  '',
].join('\n');
await writeFile(path.join(distDirectory, '_redirects'), redirectsFile);

const cloudflareDirectory = path.join(root, 'cloudflare');

const docsDirectory = path.join(root, 'docs', 'seo');
await mkdir(docsDirectory, { recursive: true });
const removedUrlRows = [['url', 'status', 'reason']];
for (const brandSlug of discontinuedBrandSlugs) {
  const serviceSlugs = ['nissan-service-dubai', 'toyota-service-dubai'].includes(brandSlug)
    ? extendedDiscontinuedServices
    : coreDiscontinuedServices;
  for (const localePrefix of ['', '/ar']) {
    removedUrlRows.push([`https://digitecme.com${localePrefix}/brands/${brandSlug}`, '410', 'Discontinued brand marketing page']);
    for (const serviceSlug of serviceSlugs) {
      removedUrlRows.push([`https://digitecme.com${localePrefix}/brands/${brandSlug}/${serviceSlug}`, '410', 'Discontinued brand service page']);
    }
  }
}
for (const articleSlug of discontinuedArticleSlugs) {
  for (const localePrefix of ['', '/ar']) {
    removedUrlRows.push([`https://digitecme.com${localePrefix}/blog/${articleSlug}`, '410', 'Discontinued commercial brand article']);
  }
}
const removedUrlsCsv = removedUrlRows
  .map((row) => row.map((value) => `"${value.replaceAll('"', '""')}"`).join(','))
  .join('\n') + '\n';
await writeFile(path.join(docsDirectory, 'removed-brand-urls.csv'), removedUrlsCsv);
const retiredPaths = removedUrlRows.slice(1).map(([url]) => new URL(url).pathname);
for (const route of retiredPaths) {
  if (validRoutes.has(route) || redirects.has(route)) {
    throw new Error(`Retired route is public or a redirect source: ${route}`);
  }
}
const routingPolicyOutput = [
  '// Generated by scripts/generate-hosting-rules.mjs. Do not edit by hand.',
  `export const permanentRedirects = ${JSON.stringify(sortedRedirects)};`,
  `export const retiredPaths = ${JSON.stringify(retiredPaths)};`,
  '',
].join('\n');
await writeFile(path.join(cloudflareDirectory, 'hosting-route-policy.js'), routingPolicyOutput);

// Pages and the zone-front Worker run the same response guard with their
// respective asset or origin fetch implementation.
await build({
  configFile: false,
  publicDir: false,
  build: {
    outDir: distDirectory,
    emptyOutDir: false,
    minify: false,
    reportCompressedSize: false,
    lib: {
      entry: path.join(cloudflareDirectory, 'digitec-seo-router.js'),
      formats: ['es'],
      fileName: () => '_worker.js',
    },
  },
});

// Cloudflare Bulk Redirect import format:
// source,target,status,preserve_query,include_subdomains,subpath,preserve_suffix
// Source omits the scheme so both HTTP and HTTPS historical links match.
// Cloudflare requires no header row.
const csv = [
  ...sortedRedirects.map(([source, destination]) =>
    `"digitecme.com${source}","https://digitecme.com${destination}",301,TRUE,FALSE,FALSE,FALSE`),
  '',
].join('\n');
await writeFile(path.join(docsDirectory, 'permanent-redirects.csv'), csv);

// A scoped zone handler for the Mercedes release. Unrelated URLs and all
// mutation/API traffic retain their existing origin behavior.
const mercedesPath = (value) => /(?:^|\/)(?:best-)?mercedes(?:-|\/|$)/.test(value);
const mercedesAliasMap = new Map(sortedRedirects.filter(([source]) => mercedesPath(source) && !source.includes(':')));
// React parameter placeholders are not literal HTTP paths. Expand only known
// English model/problem/case routes into their existing Arabic hub fallback.
for (const route of validRoutes) {
  if (/^\/mercedes\/(models|problems|case-studies)\//.test(route)) mercedesAliasMap.set(`/ar${route}`, '/ar/brands/mercedes-benz-service-dubai');
}
const mercedesAliases = [...mercedesAliasMap].sort(([a], [b]) => a.localeCompare(b));
const mercedesCanonicalPaths = [...validRoutes].filter(mercedesPath);
const mercedesWorker = `// Generated by scripts/generate-hosting-rules.mjs; Mercedes routes only.
export const aliases = new Map(${JSON.stringify(mercedesAliases)});
export const canonicalPaths = new Set(${JSON.stringify(mercedesCanonicalPaths)});
const isPreservedOilPath = ${isPreservedOilPath.toString()};
export async function handleRequest(request, originFetch = fetch) {
  const url = new URL(request.url);
  if (!['GET', 'HEAD'].includes(request.method) || !['digitecme.com', 'www.digitecme.com'].includes(url.hostname)) return originFetch(request);
  const normalized = url.pathname.replace(/\\/{2,}/g, '/').toLowerCase().replace(/\\/+$/, '') || '/';
  const target = aliases.get(normalized) || (canonicalPaths.has(normalized) ? (isPreservedOilPath(url.pathname) ? url.pathname : normalized) : undefined);
  if (!target) return originFetch(request);
  const destination = new URL('https://digitecme.com');
  destination.pathname = target;
  destination.search = url.search;
  if (destination.href === url.href) return originFetch(request);
  return Response.redirect(destination.href, 308);
}
export default { fetch(request) { return handleRequest(request); } };
`;
await writeFile(path.join(cloudflareDirectory, 'mercedes-seo-router.js'), mercedesWorker);
// Exact Cloudflare Bulk Redirect entries: apex/www, slash/no-slash, no subpaths.
const mercedesBulk = new Map(mercedesAliases.flatMap(([source, target]) => [[source, target], [source + '/', target]]));
for (const target of mercedesCanonicalPaths) {
  if (!isPreservedOilPath(target + '/')) mercedesBulk.set(target + '/', target);
}
const mercedesCsvRows = [...mercedesBulk].flatMap(([source, target]) => ['digitecme.com', 'www.digitecme.com'].map((host) => `"${host}${source}","https://digitecme.com${target}",308,TRUE,FALSE,FALSE,FALSE`));
for (const target of mercedesCanonicalPaths) {
  mercedesCsvRows.push(`"www.digitecme.com${target}","https://digitecme.com${target}",308,TRUE,FALSE,FALSE,FALSE`);
  mercedesCsvRows.push(`"http://digitecme.com${target}","https://digitecme.com${target}",308,TRUE,FALSE,FALSE,FALSE`);
}
const mercedesCsv = mercedesCsvRows.join('\n') + '\n';
await writeFile(path.join(docsDirectory, 'mercedes-permanent-redirects.csv'), mercedesCsv);

console.log(`Generated ${sortedRedirects.length} permanent redirects and an edge route guard for ${validRoutes.size} public routes.`);
