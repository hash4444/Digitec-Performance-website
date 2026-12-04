import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';

const output = resolve('release-qa.local/l6/mcp');
await mkdir(output, { recursive: true });

async function bundle(name, contents) {
  const outfile = resolve(output, name + '.mjs');
  await build({
    stdin: { contents, resolveDir: process.cwd() },
    bundle: true,
    platform: 'node',
    format: 'esm',
    packages: 'external',
    outfile,
    loader: { '.jpg': 'empty', '.jpeg': 'empty', '.png': 'empty', '.webp': 'empty', '.mov': 'empty', '.svg': 'empty', '.css': 'empty' },
  });
  return import(pathToFileURL(outfile));
}

const { inventory, registry } = await bundle('registry', [
  "export * as inventory from './src/lib/seo-registry/inventory.ts';",
  "export * as registry from './src/lib/seo-registry/index.ts';",
].join('\n'));

const projectionPath = resolve('src/lib/mcp/enquiry-vehicles.ts');
const powertrainMap = { bev: 'battery-electric', reev: 'range-extender', phev: 'plug-in-hybrid' };
const exactElectricModels = new Set(registry.relationships.filter(row => row.powertrain === 'battery-electric' && row.modelId).map(row => row.modelId));
const projection = inventory.brands.map(brand => {
  const aliases = [...new Set([brand.nameEn, brand.nameAr, ...brand.alternativeNames, ...brand.arabicAliases].filter(Boolean))];
  const models = inventory.models.filter(model => model.brandId === brand.id).map(model => {
    const leadingBrandName = aliases.find(name => model.nameEn.toLowerCase().startsWith(name.toLowerCase() + ' '));
    const name = leadingBrandName ? model.nameEn.slice(leadingBrandName.length + 1) : model.nameEn;
    const commonAmgOrder = name.replace(/^AMG (.+)$/i, '$1 AMG');
    return {
      name,
      aliases: [...new Set([name, commonAmgOrder, model.nameAr, model.modelKey].filter(Boolean))],
      powertrain: exactElectricModels.has(model.id) ? 'battery-electric'
        : model.powertrains?.length === 1 ? powertrainMap[model.powertrains[0]] : undefined,
    };
  });
  return {
    id: brand.id, name: brand.nameEn, aliases,
    powertrain: brand.powertrains?.length === 1 ? powertrainMap[brand.powertrains[0]] : undefined,
    models,
  };
});

function formatProjection(data) {
  const rows = data.map(({ models, ...brand }) =>
    `  ${JSON.stringify(brand).slice(0, -1)}, models: [\n${models.map(model => '    ' + JSON.stringify(model) + ',').join('\n')}\n  ] },`);
  return `// Generated from the L2 registry by scripts/validate-assistant-facing.mjs --write-vehicle-projection.\n`
    + `// The draft matcher uses only public vehicle labels and established powertrain classifications.\n`
    + `import type { Powertrain } from "../seo-registry/policy";\n\n`
    + `interface EnquiryVehicle {\n  id: string;\n  name: string;\n  aliases: string[];\n  powertrain?: Powertrain;\n  models: { name: string; aliases: string[]; powertrain?: Powertrain }[];\n}\n\n`
    + `export const enquiryVehicles: readonly EnquiryVehicle[] = [\n${rows.join('\n')}\n];\n`;
}

const projected = formatProjection(projection);
if (process.argv.includes('--write-vehicle-projection')) {
  await writeFile(projectionPath, projected);
  console.log(`Generated the enquiry projection for ${projection.length} brands and ${projection.reduce((count, brand) => count + brand.models.length, 0)} model labels.`);
  process.exit(0);
}
assert.equal(await readFile(projectionPath, 'utf8'), projected, 'The public draft labels have drifted from L2.');

const { mcp, identity } = await bundle('tools', [
  "export { default as mcp } from './src/lib/mcp/index.ts';",
  "export { publicWorkshopIdentity as identity } from './src/lib/public-workshop-identity.ts';",
].join('\n'));
const expectedNames = ['get_contact_info', 'list_services', 'list_brands', 'build_booking_link'];
assert.deepEqual(mcp.tools.map(tool => tool.name), expectedNames);
assert.ok(mcp.tools.every(tool => tool.annotations?.readOnlyHint && !tool.annotations.openWorldHint));
const tools = new Map(mcp.tools.map(tool => [tool.name, tool]));

function structured(name, input = {}) {
  const result = tools.get(name).handler(input);
  assert.equal(result.content.length, 1);
  return { text: result.content[0].text, data: result.structuredContent };
}

const info = structured('get_contact_info');
assert.deepEqual(Object.keys(info.data), ['business', 'established', 'phone', 'whatsapp', 'whatsapp_link', 'website', 'email', 'address', 'service_area', 'specialization']);
assert.deepEqual(JSON.parse(info.text), info.data);
assert.equal(info.data.business, identity.name);
assert.equal(info.data.established, identity.establishedYear);
assert.equal(info.data.website, identity.website);
assert.equal(info.data.whatsapp_link, identity.whatsapp);
assert.equal(info.data.address, [identity.streetAddress, identity.city, identity.country].join(', '));
assert.equal(info.data.phone, identity.phone);
assert.equal(info.data.email, identity.email);

const services = structured('list_services');
const selected = structured('list_services', { category: 'mercedes', search: '  BrAkE ' });
const brands = structured('list_brands');
assert.deepEqual(Object.keys(services.data), ['count', 'note', 'services']);
assert.deepEqual(Object.keys(brands.data), ['count', 'note', 'brands']);
assert.deepEqual(JSON.parse(services.text), services.data.services);
assert.deepEqual(JSON.parse(brands.text), brands.data.brands);
assert.equal(services.data.count, 31);
assert.equal(brands.data.count, 13);
assert.equal(selected.data.count, 1);
assert.equal(selected.data.services[0].slug, 'mercedes-brake-repair-dubai');
assert.equal(structured('list_services', { category: 'general' }).data.count, 16);
assert.equal(structured('list_services', { search: 'Toyota' }).data.count, 0);

const knownRoutes = new Map(inventory.routes.map(route => [route.path, route]));
const ownerPaths = new Set([
  ...inventory.brands.map(brand => brand.canonicalPath),
  ...inventory.services.map(service => service.canonicalPath),
]);
for (const row of [...services.data.services, ...brands.data.brands]) {
  const url = new URL(row.url);
  assert.equal(url.origin, identity.website);
  assert.equal(url.search + url.hash, '');
  assert.ok(knownRoutes.get(url.pathname)?.indexable, `Unpublished assistant route ${url.pathname}`);
  assert.ok(ownerPaths.has(url.pathname), `Assistant link does not point to an L2 canonical owner ${url.pathname}`);
  assert.ok(!registry.unsupportedBrandIds.some(id => url.pathname.includes(`/${id}-service-`)));
}

const draft = (vehicle, service, notes) => {
  const result = structured('build_booking_link', { vehicle, service, notes });
  assert.deepEqual(Object.keys(result.data), ['whatsapp_url', 'message']);
  const url = new URL(result.data.whatsapp_url);
  assert.equal(url.origin + url.pathname, identity.whatsapp);
  assert.deepEqual([...url.searchParams.keys()], ['text']);
  assert.equal(url.searchParams.get('text'), result.data.message);
  assert.equal(result.text, result.data.whatsapp_url);
  return result.data.message;
};
const fallback = draft('Unknown vehicle', 'Service');
const legitimate = draft('Mercedes C63 AMG 2020', 'AIRMATIC suspension fault', 'customer@example.test; call +971 55 123 4567');
assert.match(legitimate, /Mercedes-Benz AMG C63 2020/);
assert.match(legitimate, /Suspension assessment/);
assert.doesNotMatch(legitimate, /example\.test|123 4567/);

for (const [vehicle, service] of [
  ['Toyota Prius', 'Brake repair'],
  ['تسلا Model 3', 'تغيير زيت المحرك'],
  ['Tesla Model 3', 'Engine oil change'],
  ['Porsche Taycan', 'PDK repair'],
  ['BYD ATTO 3', 'Fuel system'],
  ['Cadillac Lyriq', 'Oil change'],
  ['Hummer EV Pickup', 'Oil change'],
  ['Porsche Macan Electric', 'Oil change'],
  ['Mercedes EQS', 'Torque converter'],
  ['Volvo EX30', 'Fuel pump'],
  ['ROX 01', 'Transmission repair'],
  ['Ferrari 296', 'High-voltage battery repair'],
  ['BMW X5', 'ECU programming'],
]) {
  assert.equal(draft(vehicle, service), fallback, `Expected contact-only draft for ${vehicle} / ${service}`);
}
assert.match(draft('ROX 01', 'Engine oil change'), /Confirm|confirm/);
assert.match(draft('Tesla Model 3', '12V battery check'), /Low-voltage battery assessment/);
assert.match(draft('BMW X5', 'Tyre repair for someone@example.test'), /Vehicle: BMW X5/);
assert.doesNotMatch(draft('BMW private-id@example.test VIN SAMPLE1234', 'Brake assessment', 'Private case notes'), /example\.test|SAMPLE|Private/);
assert.doesNotMatch(JSON.stringify([services.data, brands.data, info.data]), /search console|research-intents|eligibleForNewClaims|workshopDecision|diagnosticActions|service_role/i);

console.log('Assistant tool checks passed for all 4 tools, 44 published links, public contact parity, approved vehicle projections and privacy-safe local enquiry drafts.');

// Run the tracked Vite-generated edge artifact with the same local npm dependencies.
// Deno.serve receives the handler in production. Export it directly for in-process testing.
const edgePath = resolve('supabase/functions/mcp/index.ts');
const edge = await readFile(edgePath, 'utf8');
assert.match(edge, /Deno\.serve\(createSupabaseHandler/);
const nodeEdge = edge.replace(/"npm:(@lovable\.dev\/mcp-js|zod)@[^/"]+/g, '"$1')
  .replace('Deno.serve(', 'export default (');
const { default: handler } = await bundle('edge', nodeEdge);
const endpoint = 'http://localhost/functions/v1/mcp';
const listed = await handler(new Request(`${endpoint}/.mcp/list-tools`));
assert.equal(listed.status, 200);
assert.deepEqual((await listed.json()).tools.map(tool => tool.name), expectedNames);
const invoke = await handler(new Request(`${endpoint}/.mcp/invoke-tool/build_booking_link`, {
  method: 'POST', headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ vehicle: 'Porsche Taycan', service: 'PDK repair', notes: 'synthetic@example.test' }),
}));
assert.equal(invoke.status, 200);
assert.equal((await invoke.json()).structuredContent.message, fallback);
for (const name of expectedNames.slice(0, 3)) {
  const response = await handler(new Request(`${endpoint}/.mcp/invoke-tool/${name}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}',
  }));
  assert.equal(response.status, 200, name);
  assert.deepEqual((await response.json()).structuredContent, structured(name).data, name);
}
const rpc = await handler(new Request(endpoint, {
  method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' },
  body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list', params: {} }),
}));
assert.equal(rpc.status, 200);
const result = await rpc.text();
const payload = result.startsWith('{') ? result : result.split('\n').find(line => line.startsWith('data: '))?.slice(6);
assert.deepEqual(JSON.parse(payload).result.tools.map(tool => tool.name), expectedNames);
console.log('Existing local Supabase handler passed list/invoke and MCP JSON-RPC checks.');
