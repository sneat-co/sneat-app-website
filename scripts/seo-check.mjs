// Checks the built landing (dist/) for the
// public-page SEO contract: unique 120–160 character meta descriptions,
// self canonicals, noindex on 404s, robots.txt, llms.txt, and JSON-LD.
//
// Usage: node scripts/seo-check.mjs
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../dist/', import.meta.url));
const failures = [];
const fail = (msg) => failures.push(msg);

function filePath(...parts) {
  return join(root, ...parts);
}

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) out.push(...walk(path));
    else out.push(path);
  }
  return out;
}

function read(path) {
  return readFileSync(path, 'utf8');
}

function attr(html, name) {
  const match = html.match(
    new RegExp(`<meta\\s+name="${name}"\\s+content="([^"]*)"`, 'i'),
  );
  return match ? match[1] : null;
}

function canonicalHref(html) {
  const match = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  return match ? match[1] : null;
}

function isNoindex(html) {
  return /<meta\s+name="robots"\s+content="[^"]*\bnoindex\b/i.test(html);
}

/** Public URL path for a built HTML file. landing.html is the English home. */
function publicPath(rel) {
  if (rel === 'index.html' || rel === 'landing.html') return '/';
  if (rel.endsWith('/index.html')) return `/${rel.slice(0, -'index.html'.length)}`;
  if (rel.endsWith('.html')) return `/${rel.slice(0, -'.html'.length)}`;
  return null;
}

const htmlFiles = walk(root).filter((path) => path.endsWith('.html'));
if (!htmlFiles.length) {
  console.error('No HTML in dist/. Run `pnpm build` first.');
  process.exit(1);
}

const descriptions = new Map();
for (const path of htmlFiles) {
  const rel = relative(root, path);
  const html = read(path);
  const noindex = isNoindex(html);
  const canonical = canonicalHref(html);
  const description = attr(html, 'description');
  const where = rel;

  if (!canonical) {
    fail(`${where} has no canonical`);
    continue;
  }
  let canonicalUrl;
  try {
    canonicalUrl = new URL(canonical);
  } catch {
    fail(`${where} canonical is not a URL: ${canonical}`);
    continue;
  }
  if (canonicalUrl.origin !== 'https://sneat.app') {
    fail(`${where} canonical origin is ${canonicalUrl.origin}`);
  }

  // 404s are noindex error documents.
  if (noindex) {
    if (!/404\.html$/.test(rel) && !/404\/index\.html$/.test(rel)) {
      fail(`${where} is noindex but is not a 404 page`);
    }
    continue;
  }

  if (description == null) {
    fail(`${where} has no meta description`);
    continue;
  }
  const length = [...description].length;
  if (length < 120 || length > 160) {
    fail(`${where} meta description is ${length} chars (want 120-160): ${description}`);
  }
  const previous = descriptions.get(description);
  if (previous) fail(`${where} reuses the description of ${previous}`);
  else descriptions.set(description, where);

  const expected = publicPath(rel);
  if (canonicalUrl.pathname !== expected) {
    fail(
      `${where} canonical path ${canonicalUrl.pathname} is not its own URL ${expected}`,
    );
  }
  const og = html.match(/<meta\s+property="og:url"\s+content="([^"]+)"/i);
  if (!og || og[1] !== canonical) {
    fail(`${where} og:url should match its canonical`);
  }
}

const homeRel = htmlFiles.some((path) => relative(root, path) === 'landing.html')
  ? 'landing.html'
  : 'index.html';
const home = read(filePath(homeRel));
if (!home.includes('application/ld+json')) {
  fail('homepage is missing JSON-LD');
}
if (!home.includes('Start with one thing')) {
  fail('homepage JSON-LD description was shortened or removed');
}
if (!home.includes('"@type":"SoftwareApplication"') && !home.includes('"@type": "SoftwareApplication"')) {
  fail('homepage JSON-LD should stay a SoftwareApplication');
}

const ruHome = htmlFiles
  .map((path) => relative(root, path))
  .find((rel) => rel === 'ru/index.html');
if (!ruHome) fail('missing Russian homepage');
else {
  const ru = read(filePath(ruHome));
  if (!ru.includes('Начните с чего-то одного')) {
    fail('Russian homepage JSON-LD description was shortened or removed');
  }
}

const extensionPage = htmlFiles
  .map((path) => relative(root, path))
  .find((rel) => rel.startsWith('en/extensions/') && rel.endsWith('/index.html') && !rel.endsWith('extensions/index.html'));
if (!extensionPage) fail('missing an extension detail page');
else if (!read(filePath(extensionPage)).includes('BreadcrumbList')) {
  fail(`${extensionPage} should keep its BreadcrumbList JSON-LD`);
}

const robots = read(filePath('robots.txt'));
if (/^Disallow:/m.test(robots)) fail('robots.txt must not Disallow any path');
if (!/^User-agent: \*$/m.test(robots)) fail('robots.txt missing User-agent: *');
if (!/^Allow: \/$/m.test(robots)) fail('robots.txt missing Allow: /');
if (!/^Sitemap: https:\/\/sneat\.app\/sitemap-index\.xml$/m.test(robots)) {
  fail('robots.txt missing the sitemap');
}
for (const bot of ['GPTBot', 'ClaudeBot', 'Google-Extended', 'PerplexityBot']) {
  if (!new RegExp(`^User-agent: ${bot}$`, 'm').test(robots)) {
    fail(`robots.txt does not name ${bot}`);
  }
}

const llms = read(filePath('llms.txt'));
const llmsSource = readFileSync(new URL('../public/llms.txt', import.meta.url), 'utf8');
if (llms !== llmsSource) fail('dist/llms.txt drifted from public/llms.txt');
if (!llms.includes('https://sneat.app/sitemap-index.xml')) {
  fail('llms.txt should declare the sitemap');
}

const sitemapFiles = walk(root).filter((path) => path.endsWith('.xml'));
if (!sitemapFiles.some((path) => path.endsWith('sitemap-index.xml'))) {
  fail('missing sitemap-index.xml');
}
for (const path of sitemapFiles) {
  const xml = read(path);
  if (/404/.test(xml)) fail(`${relative(root, path)} lists a 404 URL`);
}
for (const locale of ['en', 'ru']) {
  const route = `${locale}/about/tech-stack/index.html`;
  const html = read(filePath(route));
  if (!html.includes('<h1') || !html.includes('Sneat App</h1>')) {
    fail(`${route} is missing its own H1`);
  }
  if (!html.includes('AboutPage') || !html.includes('BreadcrumbList')) {
    fail(`${route} is missing AboutPage or BreadcrumbList JSON-LD`);
  }
  if (!sitemapFiles.some((path) => read(path).includes(`https://sneat.app/${locale}/about/tech-stack/`))) {
    fail(`${route} is missing from the sitemap`);
  }
}

if (failures.length) {
  console.error(`SEO check failed (${failures.length}):`);
  for (const message of failures) console.error(`  - ${message}`);
  process.exit(1);
}
console.log(
  `SEO check passed (${descriptions.size} indexable pages, descriptions 120-160, self canonicals).`,
);
