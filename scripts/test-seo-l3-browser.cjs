/* Run after npm run build, node scripts/prepare-seo-l3-inventory.mjs, and
 * scripts/verify-seo-l3.py, which writes the expected rendered metadata.
 * Example: node scripts/test-seo-l3-browser.cjs --baseline-dist /tmp/l2/dist
 * Use --phase l4 or --phase l5 with that phase's registry and rendered evidence.
 * Supply --candidate-port and --baseline-port to use existing loopback previews.
 * Use --playwright-module or PLAYWRIGHT_MODULE and --chrome or CHROME_PATH
 * to specify an installed Playwright module and browser executable if needed.
 */
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { access, mkdir, readFile, writeFile } = require('node:fs/promises');
const http = require('node:http');
const { homedir } = require('node:os');
const path = require('node:path');
const { isDeepStrictEqual, parseArgs } = require('node:util');

const origin = 'https://digitecme.com';
const mobile = { width: 390, height: 844 };
const desktop = { width: 1440, height: 900 };
const imageTypes = { '.avif': 'image/avif', '.gif': 'image/gif', '.ico': 'image/x-icon', '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp' };
const contentTypes = { ...imageTypes, '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.webm': 'video/webm', '.json': 'application/json',
  '.xml': 'application/xml', '.txt': 'text/plain', '.pdf': 'application/pdf' };

const { values: args } = parseArgs({ options: {
  phase: { type: 'string', default: 'l3' },
  'baseline-dist': { type: 'string' }, 'candidate-dist': { type: 'string' },
  'baseline-port': { type: 'string' }, 'candidate-port': { type: 'string' },
  registry: { type: 'string' },
  'rendered-evidence': { type: 'string' },
  output: { type: 'string' },
  'playwright-module': { type: 'string' }, chrome: { type: 'string' },
  workers: { type: 'string', default: '4' },
} });
assert(['l3', 'l4', 'l5'].includes(args.phase), 'Use --phase l3, --phase l4 or --phase l5.');
const brandPhase = args.phase === 'l4';
const brandServicePhase = args.phase === 'l5';
const artifactDir = path.join('release-qa.local', args.phase);
const marker = brandServicePhase ? '[data-brand-service-optimization]'
  : brandPhase ? '[data-brand-optimization="true"]' : '[data-service-optimization="true"]';
const extraDesktopRoutes = brandPhase
  ? ['/brands', '/ar/brands', '/brands/bmw-service-dubai', '/ar/brands/bmw-service-dubai',
    '/brands/porsche-service-dubai', '/ar/brands/porsche-service-dubai', '/brands/land-rover-service-dubai',
    '/brands/range-rover-service-dubai', '/ar/brands/range-rover-service-dubai', '/ar/brands/defender-service-dubai',
    '/ar/brands/mercedes-benz-service-dubai', '/ar/brands/cadillac-service-dubai', '/ar/brands/byd-service-dubai']
  : ['/ar/services/transmission-repair-dubai', '/ar/services/paint-protection-film'];
const screenshotRoutes = new Set(['/brands', '/ar/brands', '/brands/bmw-service-dubai',
  '/ar/brands/porsche-service-dubai', '/brands/land-rover-service-dubai', '/ar/brands/range-rover-service-dubai']);
const brandServiceSamples = new Set([
  '/services/mercedes-diagnostics-dubai', '/ar/services/mercedes-suspension-repair-dubai',
  '/brands/bmw-service-dubai/transmission-repair', '/ar/brands/bmw-service-dubai/brake-repair',
  '/brands/porsche-service-dubai/transmission-repair', '/ar/brands/porsche-service-dubai/engine-diagnostics',
  '/brands/range-rover-service-dubai/suspension-repair', '/ar/brands/defender-service-dubai/suspension-repair',
  '/brands/cadillac-service-dubai/electrical-repair', '/ar/brands/audi-service-dubai/electrical-repair',
  '/brands/rox-service-dubai/oil-change', '/ar/brands/rox-service-dubai/soft-close-door-installation',
  '/brands/tesla-service-dubai/brake-repair', '/ar/brands/tesla-service-dubai/suspension-repair',
  '/brands/bugatti-service-dubai/suspension-repair', '/ar/brands/pagani-service-dubai/brake-repair',
  '/brands/bentley-service-dubai/body-repair', '/ar/brands/defender-service-dubai/tire-repair',
]);

function installedPlaywright() {
  const configured = args['playwright-module'] ?? process.env.PLAYWRIGHT_MODULE;
  if (configured) return require(path.resolve(configured));
  try {
    return require('playwright');
  } catch (error) {
    if (error.code !== 'MODULE_NOT_FOUND') throw error;
    const bundled = path.join(homedir(), '.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
    try { return require(bundled); } catch (bundledError) {
      if (bundledError.code !== 'MODULE_NOT_FOUND') throw bundledError;
      throw new Error('Playwright is unavailable. Supply the path to an installed module with --playwright-module.');
    }
  }
}

async function browserExecutable(chromium) {
  const configured = args.chrome ?? process.env.CHROME_PATH;
  if (configured) {
    await access(configured);
    return configured;
  }
  try {
    await access(chromium.executablePath());
    return chromium.executablePath();
  } catch {
    const systemChrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
    await access(systemChrome).catch(() => { throw new Error('Chromium is unavailable. Supply an installed executable with --chrome.'); });
    return systemChrome;
  }
}

async function preview(name, defaultDist) {
  const port = args[`${name}-port`];
  const dist = args[`${name}-dist`];
  assert(!(port && dist), `Choose either --${name}-port or --${name}-dist.`);
  if (port) {
    assert(/^\d+$/u.test(port) && Number(port) >= 1 && Number(port) <= 65535, `Invalid ${name} loopback port`);
    return { url: `http://127.0.0.1:${Number(port)}` };
  }
  assert(dist || defaultDist, `Provide --${name}-dist or --${name}-port.`);
  const root = path.resolve(dist ?? defaultDist);
  await access(path.join(root, 'index.html'));
  const server = http.createServer(async (request, response) => {
    try {
      assert(['GET', 'HEAD'].includes(request.method));
      const pathname = decodeURIComponent(new URL(request.url, 'http://127.0.0.1').pathname);
      const filename = path.resolve(root, `.${pathname}`, path.extname(pathname) ? '' : 'index.html');
      assert(filename.startsWith(root + path.sep));
      const body = await readFile(filename);
      response.writeHead(200, { 'Content-Type': contentTypes[path.extname(filename)] ?? 'application/octet-stream' });
      response.end(request.method === 'HEAD' ? undefined : body);
    } catch {
      response.writeHead(404, { 'Content-Type': 'text/plain' });
      response.end('Local QA file not found.');
    }
  });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  return { url: `http://127.0.0.1:${server.address().port}`, close: () => new Promise(resolve => server.close(resolve)) };
}

async function isolatedContext(browser, base, viewport, audit) {
  const context = await browser.newContext({ viewport, locale: 'en-AE', deviceScaleFactor: 1,
    reducedMotion: 'reduce', serviceWorkers: 'block', acceptDownloads: false });
  await context.route('**/*', route => {
    const request = route.request();
    if (new URL(request.url()).origin === base && ['GET', 'HEAD'].includes(request.method())) return route.continue();
    audit.blocked += 1;
    return route.abort();
  });
  if (context.routeWebSocket) {
    await context.routeWebSocket('**/*', socket => {
      audit.blocked += 1;
      return socket.close();
    });
  }
  return context;
}

function watchErrors(page, base) {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => {
    if (message.type() !== 'error' && message.type() !== 'warning') return;
    const text = message.text();
    if (/hydration|did not match|hydrated|server HTML|Minified React error|#41[8-9]|#42[0-5]/iu.test(text)) errors.push(text);
    else if (message.type() === 'error' && !/^Failed to load resource:/u.test(text)) errors.push(text);
  });
  page.on('response', response => {
    const request = response.request();
    if (response.status() >= 400 && new URL(response.url()).origin === base
      && ['script', 'stylesheet'].includes(request.resourceType())) errors.push(`${response.status()} ${new URL(response.url()).pathname}`);
  });
  return errors;
}

async function loaded(page, base, route) {
  const response = await page.goto(`${base}${route}`, { waitUntil: 'load', timeout: 20000 });
  assert.equal(response.status(), 200, `${route}: expected direct local HTTP 200`);
  assert.equal(page.url(), `${base}${route}`, `${route}: unexpected navigation`);
  await page.waitForFunction(() => {
    const root = document.getElementById('root');
    return root && Object.keys(root).some(key => key.startsWith('__reactContainer$')) && document.documentElement.dir;
  }, undefined, { timeout: 8000 });
  await page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });
  return response;
}

async function inspect(page, raw, previous, directory) {
  return page.evaluate(({ rawMarkup, previousMarkup, selector, directory, heroIntro, brandServicePhase }) => {
    const clean = value => value.trim().replace(/\s+/gu, ' ');
    function snapshot(doc) {
      const blocks = [...doc.querySelectorAll(selector)];
      const contact = href => /^(tel:|mailto:|https:\/\/(?:wa\.me|api\.whatsapp\.com|maps\.google\.com)\/)/iu.test(href);
      const contactLinks = [...doc.querySelectorAll('a[href]')].map(anchor => anchor.getAttribute('href')).filter(contact).sort();
      return {
        title: doc.title,
        description: doc.querySelector('meta[name="description"]')?.content,
        robots: doc.querySelector('meta[name="robots"]')?.content,
        canonical: [...doc.querySelectorAll('link[rel="canonical"]')].map(link => link.getAttribute('href')),
        hreflang: [...doc.querySelectorAll('link[rel="alternate"][hreflang]')].map(link => [link.hreflang, link.getAttribute('href')]).sort(),
        h1: [...doc.querySelectorAll('h1')].map(node => clean(node.textContent)),
        lang: doc.documentElement.lang,
        dir: doc.documentElement.dir,
        graph: [...doc.querySelectorAll('script[type="application/ld+json"]')].map(node => JSON.parse(node.textContent)),
        sections: blocks.flatMap(block => [...block.querySelectorAll('h2')].map(node => clean(node.textContent))),
        paragraphs: blocks.flatMap(block => [...block.querySelectorAll('p')].map(node => clean(node.textContent))),
        links: blocks.flatMap(block => [...block.querySelectorAll('a[href]')].map(anchor => [
          anchor.getAttribute('href'),
          clean((directory ? anchor.querySelector('h3') ?? anchor : anchor).textContent),
        ])),
        bodyParagraphs: heroIntro ? [...doc.body.querySelectorAll('p')].map(node => clean(node.textContent)) : [],
        blockCount: blocks.length,
        contactLinks,
        enquiryActions: brandServicePhase ? [...doc.querySelectorAll('a[href]')]
          .filter(anchor => contact(anchor.getAttribute('href')))
          .map(anchor => [anchor.getAttribute('href'), anchor.getAttribute('data-cta-placement')]).sort() : [],
        guardText: brandServicePhase ? [...doc.querySelectorAll('[data-l5-preliminary], [data-l5-fitment], [data-l5-electrified]')]
          .map(node => clean(node.textContent)) : [],
        forms: [...doc.querySelectorAll('form')].map(form => [form.getAttribute('action'), form.getAttribute('method')]),
      };
    }
    const parser = new DOMParser();
    const block = document.querySelector(selector);
    const visible = node => !!(node && node.getClientRects().length && getComputedStyle(node).visibility === 'visible');
    return {
      server: snapshot(parser.parseFromString(rawMarkup, 'text/html')),
      previous: snapshot(parser.parseFromString(previousMarkup, 'text/html')),
      hydrated: snapshot(document),
      visible: visible(block) && [...block.querySelectorAll('h2, p, a')].every(visible),
      dir: document.documentElement.dir,
      overflowPixels: Math.max(0, document.documentElement.scrollWidth - innerWidth),
    };
  }, { rawMarkup: raw, previousMarkup: previous, selector: marker, directory,
    heroIntro: brandPhase || brandServicePhase, brandServicePhase });
}

const clean = value => value.trim().replace(/\s+/gu, ' ');

async function waitForRenderedContent(page, selector) {
  await page.waitForFunction(selector => {
    const element = document.querySelector(selector);
    return element && Object.keys(element).some(key => key.startsWith('__reactFiber$'));
  }, selector, { timeout: 8000 });
}

async function assetMeasurements(page) {
  return page.evaluate(() => {
    const resources = performance.getEntriesByType('resource').filter(entry => new URL(entry.name).origin === location.origin);
    const metrics = entries => ({
      requests: entries.length,
      transferredBytes: entries.reduce((sum, entry) => sum + entry.transferSize, 0),
      decodedBytes: entries.reduce((sum, entry) => sum + entry.decodedBodySize, 0),
      assets: entries.map(entry => new URL(entry.name).pathname),
    });
    return {
      localRequests: resources.length,
      js: metrics(resources.filter(entry => /\.m?js$/u.test(new URL(entry.name).pathname))),
      css: metrics(resources.filter(entry => /\.css$/u.test(new URL(entry.name).pathname))),
    };
  });
}

async function measureBaseline(browser, base, route, viewport, audit) {
  const context = await isolatedContext(browser, base, viewport, audit);
  try {
    const page = await context.newPage();
    await loaded(page, base, route);
    await waitForRenderedContent(page, 'h1');
    return await assetMeasurements(page);
  } finally {
    await context.close();
  }
}

async function checkPage(browser, candidate, baseline, row, viewport, output, audit) {
  const context = await isolatedContext(browser, candidate, viewport, audit);
  const page = await context.newPage();
  const runtimeErrors = watchErrors(page, candidate);
  try {
    const [response, reference] = await Promise.all([
      loaded(page, candidate, row.path),
      fetch(`${baseline}${row.path}`, { redirect: 'error', signal: AbortSignal.timeout(15000) }),
    ]);
    await waitForRenderedContent(page, row.copy ? marker : 'h1');
    assert.equal(reference.status, 200, `${row.path}: baseline document missing`);
    const [raw, previous] = await Promise.all([response.text(), reference.text()]);
    const directory = row.batch === 'L4.8';
    const { server, hydrated, previous: before, overflowPixels, visible, dir } = await inspect(page, raw, previous, directory);
    const { copy, language, expected } = row;
    const sections = copy?.sections ?? [];
    const headings = sections.map(section => clean(section.heading));
    const heroIntro = brandPhase || brandServicePhase;
    const paragraphs = [heroIntro ? undefined : copy?.intro, ...sections.flatMap(section => section.paragraphs),
      copy?.enquiry].filter(Boolean).map(clean);
    const links = sections.flatMap(section => (section.links ?? []).map(link => [link.path, clean(link.label)]));
    for (const field of ['h1', 'title', 'description']) {
      assert.deepEqual(before[field], expected.before[field], `baseline ${field} differs from the rendered evidence`);
    }

    for (const [phase, doc] of [['initial', server], ['hydrated', hydrated]]) {
      assert.equal(doc.blockCount, copy ? 1 : 0, `${phase}: unexpected number of editorial blocks`);
      assert.equal(doc.h1.length, 1, `${phase}: expected one H1`);
      assert.equal(doc.h1[0], copy?.heading ? clean(copy.heading) : expected.after.h1[0], `${phase}: wrong H1`);
      assert.equal(doc.title, copy?.title ?? expected.after.title, `${phase}: wrong title`);
      assert.equal(doc.description, copy?.description ?? expected.after.description, `${phase}: wrong description`);
      assert.deepEqual(doc.canonical, [`${origin}${row.path}`], `${phase}: wrong canonical`);
      assert.deepEqual(doc.canonical, before.canonical, `${phase}: baseline canonical differs`);
      assert.deepEqual(doc.hreflang, before.hreflang, `${phase}: changed language alternates`);
      assert.equal(doc.robots, before.robots, `${phase}: changed robots directives`);
      assert.equal(doc.lang, language, `${phase}: unexpected HTML language`);
      if (brandServicePhase) assert.equal(doc.dir || 'ltr', language === 'ar' ? 'rtl' : 'ltr', `${phase}: unexpected writing direction`);
      assert(doc.graph.length, `${phase}: missing JSON-LD`);
      assert(isDeepStrictEqual(doc.contactLinks, before.contactLinks), `${phase}: contact destinations changed`);
      if (brandServicePhase) assert.deepEqual(doc.enquiryActions, before.enquiryActions, `${phase}: enquiry attribution placements changed`);
      assert(doc.contactLinks.some(href => /(?:tel:|https:\/\/(?:wa\.me|api\.whatsapp\.com)\/)/iu.test(href)), `${phase}: missing telephone or WhatsApp enquiry`);
      assert.deepEqual(doc.forms, before.forms, `${phase}: form destinations changed`);
      assert.deepEqual(doc.sections, headings, `${phase}: missing authored headings`);
      if (heroIntro && copy?.intro) {
        assert(doc.bodyParagraphs.includes(clean(copy.intro)), `${phase}: missing authored introduction`);
      }
      if (directory) {
        assert.equal(doc.links.length, 38, `${phase}: expected 38 linked brand destinations`);
        assert.equal(new Set(doc.links.map(([href]) => href)).size, 38, `${phase}: duplicate brand directory destinations`);
        assert.deepEqual(doc.links.toSorted(), links.toSorted(), `${phase}: brand directory links differ`);
        assert.deepEqual(doc.paragraphs, paragraphs, `${phase}: missing authored directory text`);
        const itemList = doc.graph.flatMap(graph => graph['@graph'] ?? [graph]).find(node => node['@type'] === 'ItemList');
        assert.equal(itemList?.numberOfItems, 38, `${phase}: unexpected structured directory count`);
        assert.deepEqual(itemList.itemListElement.map(item => item.url), doc.links.map(([href]) => `${origin}${href}`),
          `${phase}: structured directory and visible links differ`);
      } else {
        assert.deepEqual(doc.paragraphs, paragraphs, `${phase}: missing authored editorial paragraphs`);
        assert.deepEqual(doc.links, links, `${phase}: contextual links differ`);
      }
    }
    assert(isDeepStrictEqual(hydrated.graph, server.graph), 'Initial and hydrated JSON-LD differ');
    if (brandServicePhase) assert.deepEqual(hydrated.guardText, server.guardText, 'Initial and hydrated capability guidance differs');
    assert.equal(dir, language === 'ar' ? 'rtl' : 'ltr', 'Unexpected writing direction');
    if (copy) assert(visible, 'Authored heading, text or links are not visible');
    assert(overflowPixels <= 1, `Horizontal overflow: ${overflowPixels}px`);
    assert.deepEqual(runtimeErrors, [], 'Runtime or hydration errors');
    const result = { path: row.path, width: viewport.width, language, passed: true, overflowPixels,
      initialAndHydratedGraphEntries: hydrated.graph.length, contactLinkCount: hydrated.contactLinks.length };
    const representativeBrandService = brandServicePhase && brandServiceSamples.has(row.path);
    if (representativeBrandService) {
      result.assets = {
        before: await measureBaseline(browser, baseline, row.path, viewport, audit),
        after: await assetMeasurements(page),
        initialHtml: { before: Buffer.byteLength(previous), after: Buffer.byteLength(raw) },
      };
    }
    if ((brandPhase && screenshotRoutes.has(row.path)) || representativeBrandService) {
      await page.locator(copy ? `${marker} h2` : 'h1').first().scrollIntoViewIfNeeded();
      const filename = `${row.path.slice(1).replaceAll('/', '-')}-${viewport.width}.png`;
      await page.screenshot({ path: path.join(output, filename), animations: 'disabled', caret: 'hide' });
      result.screenshot = filename;
    }
    return result;
  } catch (error) {
    return { path: row.path, width: viewport.width, language: row.language, passed: false, error: error.message, runtimeErrors };
  } finally {
    await context.close();
  }
}

async function captureHome(browser, base, stage, route, viewport, output, audit) {
  const context = await isolatedContext(browser, base, viewport, audit);
  try {
    const page = await context.newPage();
    const errors = watchErrors(page, base);
    await loaded(page, base, route);
    await page.evaluate(async () => {
      const inView = [...document.images].filter(image => {
        const bounds = image.getBoundingClientRect();
        return bounds.width > 0 && bounds.height > 0 && bounds.top < innerHeight && bounds.bottom > 0;
      });
      await Promise.all(inView.map(image => image.decode().catch(() => {})));
      for (const video of document.querySelectorAll('video')) {
        video.pause();
        if (video.readyState > 0) video.currentTime = 0;
      }
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    });
    // Let the transformed, blend-mode header logo finish compositing before capture.
    await page.waitForTimeout(1600);
    const name = `${stage}-home-${route === '/' ? 'en' : 'ar'}-${viewport.width}.png`;
    const bytes = await page.screenshot({ path: path.join(output, name), animations: 'disabled', caret: 'hide' });
    assert.deepEqual(errors, [], `${stage} ${route}: runtime or hydration errors`);
    return { file: name, sha256: createHash('sha256').update(bytes).digest('hex') };
  } finally {
    await context.close();
  }
}

async function main() {
  const registry = args.registry ?? path.join(artifactDir, 'registry-selection.json');
  const evidence = args['rendered-evidence'] ?? path.join(artifactDir, 'rendered-evidence.json');
  const { records } = JSON.parse(await readFile(registry, 'utf8'));
  const { pages } = JSON.parse(await readFile(evidence, 'utf8'));
  const expectedByPath = new Map(pages.map(row => [row.path, row]));
  const routeNames = new Set(records.map(row => row.path));
  const inventoryCount = brandServicePhase ? 848 : brandPhase ? 78 : 82;
  assert.equal(records.length, inventoryCount, 'Unexpected localized page count.');
  assert.equal(records.filter(row => row.language === 'ar').length, brandServicePhase ? 424 : 39, 'Unexpected Arabic page count.');
  assert.equal(routeNames.size, records.length, 'Duplicate editorial paths.');
  assert.deepEqual(new Set(expectedByPath.keys()), routeNames, 'Rendered evidence does not cover the same pages as the editorial selection.');
  const expectedBatches = new Set(Array.from({ length: 8 }, (_, index) => `${args.phase.toUpperCase()}.${index + 1}`));
  const observedBatches = new Set(records.map(row => row.batch));
  // L5.8 reconciles all batches without assigning every owner a second row.
  if (brandServicePhase && !observedBatches.has('L5.8')) expectedBatches.delete('L5.8');
  assert.deepEqual(observedBatches, expectedBatches, 'Expected every editorial batch.');
  assert(records.every(row => /^\/(?!\/)[a-z0-9/-]+$/u.test(row.path)), 'Invalid path in editorial selection.');
  if (brandPhase) {
    const directories = records.filter(row => row.batch === 'L4.8').map(row => row.path).sort();
    assert.deepEqual(directories, ['/ar/brands', '/brands'], 'Expected both existing brand directory owners.');
    const hubPaths = records.filter(row => row.batch !== 'L4.8').map(row => row.path);
    assert(hubPaths.every(route => /^(?:\/ar)?\/brands\/[a-z0-9-]+-service-dubai$/u.test(route)), 'Unexpected brand hub route.');
    const english = hubPaths.filter(route => !route.startsWith('/ar/')).map(route => `/ar${route}`).sort();
    assert.deepEqual(hubPaths.filter(route => route.startsWith('/ar/')).sort(), english, 'Missing existing language equivalents.');
  }
  if (brandServicePhase) {
    const english = records.filter(row => row.language === 'en').map(row => `/ar${row.path}`).sort();
    assert.deepEqual(records.filter(row => row.language === 'ar').map(row => row.path).sort(), english, 'Missing brand-service language equivalents.');
    assert(records.some(row => row.copy), 'Expected authored brand-service content.');
    for (const route of brandServiceSamples) {
      assert(routeNames.has(route), `Missing representative route ${route}`);
    }
  }
  const sampledGuardKeys = new Set();
  const selected = brandServicePhase ? records.filter(row => {
    const newGuardKeys = (expectedByPath.get(row.path).guards ?? []).map(guard => `${row.language}:${guard}`)
      .filter(key => !sampledGuardKeys.has(key));
    if (!row.copy) newGuardKeys.forEach(key => sampledGuardKeys.add(key));
    return row.copy || brandServiceSamples.has(row.path) || newGuardKeys.length;
  }) : records;
  const workers = Number(args.workers);
  assert(Number.isInteger(workers) && workers > 0 && workers <= 8, 'Use --workers between 1 and 8.');
  const output = path.resolve(args.output ?? path.join(artifactDir, 'browser'));
  await mkdir(output, { recursive: true });
  const audit = { blocked: 0 };
  const report = { results: [], homepage: [], errors: [] };
  const { chromium } = installedPlaywright();
  const executablePath = await browserExecutable(chromium);
  const browser = await chromium.launch({ executablePath, headless: true, args: ['--disable-gpu'] });
  let expectedResultCount = 92;
  let candidate;
  let baseline;
  try {
    baseline = await preview('baseline');
    candidate = await preview('candidate', 'dist');
    const representative = new Set(selected.filter(row => row.language === 'en')
      .filter((row, i, all) => all.findIndex(item => item.batch === row.batch) === i).map(row => row.path));
    (brandServicePhase ? brandServiceSamples : extraDesktopRoutes).forEach(route => representative.add(route));
    const exercises = selected.map(row => ({ ...row, expected: expectedByPath.get(row.path) })).flatMap(row => [
      { row, viewport: mobile },
      ...(representative.has(row.path) ? [{ row, viewport: desktop }] : []),
    ]);
    if (brandPhase || brandServicePhase) {
      assert(exercises.length - selected.length >= 10, 'Expected at least 10 representative desktop checks.');
      expectedResultCount = exercises.length;
    }
    if (brandServicePhase) {
      report.coverage = { inventory: records.length, authored: records.filter(row => row.copy).length,
        browserPaths: selected.length, representativeAssetsPaths: brandServiceSamples.size };
    }
    for (let start = 0; start < exercises.length; start += workers) {
      const group = exercises.slice(start, start + workers);
      report.results.push(...await Promise.all(group.map(({ row, viewport }) =>
        checkPage(browser, candidate.url, baseline.url, row, viewport, output, audit))));
    }
    for (const viewport of [mobile, desktop]) {
      for (const route of ['/', '/ar']) {
        try {
          const before = await captureHome(browser, baseline.url, 'baseline', route, viewport, output, audit);
          const after = await captureHome(browser, candidate.url, 'candidate', route, viewport, output, audit);
          report.homepage.push({ route, width: viewport.width, identical: before.sha256 === after.sha256, before, after });
        } catch (error) {
          report.homepage.push({ route, width: viewport.width, identical: false, error: error.message });
        }
      }
    }
  } catch (error) {
    report.errors.push(error.message);
  } finally {
    await browser.close();
    await Promise.all([baseline?.close?.(), candidate?.close?.()]);
  }
  report.blockedRequests = audit.blocked;
  const failures = report.results.filter(result => !result.passed);
  report.passed = !report.errors.length && !failures.length && report.results.length === expectedResultCount
    && report.homepage.length === 4 && report.homepage.every(result => result.identical);
  await writeFile(path.join(output, 'browser-regression.json'), `${JSON.stringify(report, null, 2)}\n`);
  console.log(JSON.stringify({ passed: report.passed, mobile: report.results.filter(result => result.width === mobile.width && result.passed).length,
    desktop: report.results.filter(result => result.width === desktop.width && result.passed).length,
    homepageMatches: report.homepage.filter(result => result.identical).length, blockedRequests: audit.blocked,
    failures: failures.length, errors: report.errors, report: path.join(output, 'browser-regression.json') }, null, 2));
  if (!report.passed) process.exitCode = 1;
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
