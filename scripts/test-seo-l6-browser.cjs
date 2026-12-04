/* Compare the local L6 build with the preserved L5 baseline.
 * Run after npm run build. Use --playwright-module and --chrome to select an
 * installed Playwright module and Chromium executable when necessary.
 */
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { access, mkdir, readFile, writeFile } = require('node:fs/promises');
const http = require('node:http');
const { homedir } = require('node:os');
const path = require('node:path');
const { parseArgs } = require('node:util');

const origin = 'https://digitecme.com';
const mobile = { width: 390, height: 844 };
const desktop = { width: 1440, height: 900 };
const imageTypes = { '.avif': 'image/avif', '.gif': 'image/gif', '.ico': 'image/x-icon', '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp' };
const contentTypes = { ...imageTypes, '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.webm': 'video/webm', '.json': 'application/json',
  '.xml': 'application/xml', '.txt': 'text/plain', '.pdf': 'application/pdf' };

const { values: args } = parseArgs({ options: {
  'baseline-dist': { type: 'string' }, 'candidate-dist': { type: 'string' },
  'baseline-port': { type: 'string' }, 'candidate-port': { type: 'string' },
  output: { type: 'string', default: 'release-qa.local/l6/browser' },
  'playwright-module': { type: 'string' }, chrome: { type: 'string' },
} });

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

async function waitForRenderedContent(page, selector) {
  await page.waitForFunction(selector => {
    const element = document.querySelector(selector);
    return element && Object.keys(element).some(key => key.startsWith('__reactFiber$'));
  }, selector, { timeout: 8000 });
}

const aboutPages = ['/about', '/ar/about'];
const homes = ['/', '/ar'];
const samples = [
  '/services/transmission-repair-dubai',
  '/ar/services/transmission-repair-dubai',
  '/services/cadillac-cue-screen-repair-dubai',
  '/ar/brands/range-rover-service-dubai',
  '/brands/bmw-service-dubai',
  '/brands/bmw-service-dubai/transmission-repair',
  '/ar/brands/audi-service-dubai/electrical-repair',
  '/brands/rox-service-dubai/oil-change',
  '/services/mercedes-diagnostics-dubai',
  '/mercedes/problems/gearbox-jerking',
  '/brands/porsche-service-dubai/transmission-repair',
  '/porsche/problems/taycan-12v-battery',
];
const stableIds = ['organization', 'business', 'website'].map(id => `${origin}/#${id}`);

async function inspect(page, original, candidate, route) {
  return page.evaluate(({ original, candidate, origin, route }) => {
    const normalize = text => text.trim().replace(/\s+/gu, ' ');
    const attr = (element, keys) => keys.map(key => element.getAttribute(key));
    const contact = href => /^(?:tel:|mailto:|https:\/\/(?:wa\.me|api\.whatsapp\.com|maps\.google\.com)\/)/iu.test(href);
    const nodes = (doc, selector) => [...doc.querySelectorAll(selector)];
    const internalLinks = (doc, selector) => nodes(doc, selector)
      .map(anchor => new URL(anchor.getAttribute('href'), `${origin}${route}`))
      .filter(url => url.origin === origin)
      .map(url => url.pathname + url.search + url.hash);
    const read = doc => ({
      title: doc.title,
      description: doc.querySelector('meta[name=description]')?.content,
      robots: doc.querySelector('meta[name=robots]')?.content,
      canonical: nodes(doc, 'link[rel=canonical]').map(link => link.getAttribute('href')),
      alternates: nodes(doc, 'link[rel=alternate][hreflang]').map(link => attr(link, ['hreflang', 'href'])).sort(),
      socials: nodes(doc, 'meta[property^="og:"], meta[name^="twitter:"]').map(meta => attr(meta, ['property', 'name', 'content'])).sort(),
      headings: nodes(doc, 'h1').map(heading => normalize(heading.textContent)),
      language: doc.documentElement.lang,
      direction: doc.documentElement.dir || 'ltr',
      graph: nodes(doc, 'script[type="application/ld+json"]').map(script => JSON.parse(script.textContent)),
      contacts: nodes(doc, 'a[href]').filter(link => contact(link.getAttribute('href')))
        .map(link => attr(link, ['href', 'data-cta-placement'])).sort(),
      forms: nodes(doc, 'form').map(form => attr(form, ['action', 'method'])),
      workshopGuides: internalLinks(doc, '#workshop-guides a[href]'),
      aboutContentLinks: route.endsWith('/about') ? internalLinks(doc, '.site-page > section a[href]') : [],
      introduction: route.endsWith('/about') ? normalize(doc.querySelector('h1')?.nextElementSibling?.textContent ?? '') : '',
    });
    const parsed = new DOMParser();
    return {
      baseline: read(parsed.parseFromString(original, 'text/html')),
      initial: read(parsed.parseFromString(candidate, 'text/html')),
      hydrated: read(document),
      overflowPixels: Math.max(0, document.documentElement.scrollWidth - innerWidth),
    };
  }, { original, candidate, origin, route });
}

const entities = snapshot => snapshot.graph.flatMap(graph => graph['@graph'] ?? [graph]);

function compareAbout(route, before, after) {
  const arabic = route.startsWith('/ar/');
  const prefix = arabic ? '/ar' : '';
  const page = entities(after).find(node => node['@type'] === 'AboutPage' && node.url === origin + route);
  assert(page, `${route}: missing AboutPage markup`);
  assert.equal(page['@id'], `${origin}${route}#webpage`);
  assert.equal(page.mainEntity?.['@id'], stableIds[1]);
  assert.deepEqual(page.significantLink, ['/services', '/brands'].map(path => `${origin}${prefix}${path}`));
  for (const path of ['/services', '/brands']) {
    assert(after.aboutContentLinks.includes(prefix + path), `${route}: missing visible supporting link to ${prefix}${path}`);
  }
  assert.equal(after.introduction, page.description, `${route}: schema description must match the rendered introduction`);
  assert(page.description.includes('2002') && page.description.includes(arabic ? 'القوز الصناعية 3' : 'Al Quoz Industrial Area 3'),
    `${route}: introduction lacks public identity facts`);
  const baselinePage = entities(before).find(node => node['@id'] === page['@id']);
  assert(baselinePage, `${route}: baseline AboutPage missing`);
  for (const [property, id] of [['publisher', stableIds[0]], ['about', stableIds[1]], ['mainEntity', stableIds[1]],
    ['isPartOf', stableIds[2]]]) {
    assert.equal(page[property]?.['@id'], id, `${route}: incorrect ${property} entity`);
    assert.deepEqual(page[property], baselinePage[property], `${route}: changed stable ${property} reference`);
  }
  return { significantLinks: page.significantLink, visibleGuideLinks: after.workshopGuides, supportingContentLinks: after.aboutContentLinks, identityIds: stableIds };
}

async function settledScreenshot(page, filename) {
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
  // The composited logo needs time for deterministic captures on both layouts.
  await page.waitForTimeout(1600);
  const data = await page.screenshot({ path: filename, animations: 'disabled', caret: 'hide' });
  return { file: path.basename(filename), sha256: createHash('sha256').update(data).digest('hex') };
}

async function checkPage(browser, baseline, candidate, route, viewport, output, audit) {
  const context = await isolatedContext(browser, candidate, viewport, audit);
  const page = await context.newPage();
  const errors = watchErrors(page, candidate);
  try {
    const [previous, current] = await Promise.all([
      fetch(baseline + route, { redirect: 'error', signal: AbortSignal.timeout(15000) }),
      loaded(page, candidate, route),
    ]);
    assert.equal(previous.status, 200, `${route}: baseline unavailable`);
    await waitForRenderedContent(page, 'h1');
    const [beforeHtml, afterHtml] = await Promise.all([previous.text(), current.text()]);
    const { baseline: before, initial, hydrated, overflowPixels } = await inspect(page, beforeHtml, afterHtml, route);
    const about = aboutPages.includes(route);
    assert.deepEqual(hydrated, initial, `${route}: initial and hydrated content contracts differ`);
    for (const key of ['title', 'robots', 'canonical', 'alternates', 'headings', 'language', 'direction', 'contacts', 'forms']) {
      assert.deepEqual(initial[key], before[key], `${route}: baseline ${key} changed`);
    }
    if (!about) {
      assert.equal(initial.description, before.description, `${route}: changed description`);
      assert.deepEqual(initial.socials, before.socials, `${route}: changed social metadata`);
    }
    const arabic = route === '/ar' || route.startsWith('/ar/');
    assert.equal(initial.language, arabic ? 'ar' : 'en');
    assert.equal(initial.direction, arabic ? 'rtl' : 'ltr');
    assert.equal(initial.headings.length, 1);
    assert.deepEqual(initial.canonical, [origin + route]);
    assert(initial.contacts.some(([href]) => href.startsWith('tel:') || href.startsWith('https://wa.me/')),
      `${route}: missing a public enquiry destination`);
    assert(overflowPixels <= 1, `${route}: horizontal overflow of ${overflowPixels}px`);
    if (homes.includes(route)) {
      for (const id of stableIds) {
        const existing = entities(before).find(node => node['@id'] === id);
        const current = entities(initial).find(node => node['@id'] === id);
        assert(existing && current, `${route}: missing root entity ${id}`);
        assert.deepEqual(current, existing, `${route}: changed root entity ${id}`);
      }
    }
    const record = { route, width: viewport.width, language: initial.language, overflowPixels,
      metadata: { title: initial.title, description: initial.description, canonical: initial.canonical, robots: initial.robots,
        hreflang: initial.alternates, h1: initial.headings[0] },
      contactDestinations: initial.contacts, hydrationParity: true, passed: true };
    if (about) {
      record.identity = compareAbout(route, before, initial);
      for (const href of record.identity.significantLinks) {
        const pathname = new URL(href).pathname;
        assert(await page.locator(`.site-page > section a[href="${pathname}"]:visible`).count(),
          `${route}: hidden supporting link to ${pathname}`);
      }
      record.screenshot = await settledScreenshot(page, path.join(output, `candidate-about-${initial.language}-${viewport.width}.png`));
    }
    assert.deepEqual(errors, [], `${route}: runtime or hydration errors`);
    return record;
  } catch (error) {
    return { route, width: viewport.width, passed: false, error: error.message, runtimeErrors: errors };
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
    await waitForRenderedContent(page, 'h1');
    const name = `${stage}-home-${route === '/' ? 'en' : 'ar'}-${viewport.width}.png`;
    const screenshot = await settledScreenshot(page, path.join(output, name));
    assert.deepEqual(errors, [], `${stage} ${route}: runtime or hydration errors`);
    return screenshot;
  } finally {
    await context.close();
  }
}

async function main() {
  const output = path.resolve(args.output);
  await mkdir(output, { recursive: true });
  const audit = { blocked: 0 };
  const report = { routes: [], homepage: [], errors: [] };
  let browser;
  let baseline;
  let candidate;
  try {
    const { chromium } = installedPlaywright();
    const executablePath = await browserExecutable(chromium);
    browser = await chromium.launch({ executablePath, headless: true, args: ['--disable-gpu'] });
    baseline = await preview('baseline', '../Digitec-Performance-L5/dist');
    candidate = await preview('candidate', 'dist');
    const cases = [...aboutPages.flatMap(route => [mobile, desktop].map(viewport => [route, viewport])),
      ...samples.map(route => [route, mobile])];
    for (let offset = 0; offset < cases.length; offset += 4) {
      const group = cases.slice(offset, offset + 4);
      report.routes.push(...await Promise.all(group.map(([route, viewport]) => checkPage(
        browser, baseline.url, candidate.url, route, viewport, output, audit))));
    }
    for (const route of homes) {
      for (const viewport of [mobile, desktop]) {
        try {
          const page = await checkPage(browser, baseline.url, candidate.url, route, viewport, output, audit);
          const before = await captureHome(browser, baseline.url, 'baseline', route, viewport, output, audit);
          const after = await captureHome(browser, candidate.url, 'candidate', route, viewport, output, audit);
          report.homepage.push({ ...page, identical: before.sha256 === after.sha256, before, after });
        } catch (error) {
          report.homepage.push({ route, width: viewport.width, identical: false, passed: false, error: error.message });
        }
      }
    }
  } catch (error) {
    report.errors.push(error.message);
  } finally {
    await browser?.close();
    await Promise.all([baseline?.close?.(), candidate?.close?.()]);
  }
  report.blockedRequests = audit.blocked;
  report.passed = report.errors.length === 0 && report.routes.length === 16 && report.routes.every(row => row.passed)
    && report.homepage.length === 4 && report.homepage.every(row => row.passed && row.identical);
  const file = path.join(output, 'browser-regression.json');
  await writeFile(file, `${JSON.stringify(report, null, 2)}\n`);
  console.log(JSON.stringify({
    passed: report.passed,
    paths: report.routes.filter(row => row.passed).length,
    homepageMatches: report.homepage.filter(row => row.identical).length,
    blockedRequests: report.blockedRequests,
    failures: [...report.routes, ...report.homepage].filter(row => !row.passed || row.identical === false)
      .map(({ route, width, error, runtimeErrors }) => ({ route, width, error, runtimeErrors })),
    errors: report.errors,
    report: file,
  }, null, 2));
  if (!report.passed) process.exitCode = 1;
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
