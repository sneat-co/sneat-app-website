// Checks the deployed website, and that app addresses still reach the app.
//
// Usage: node scripts/post-deploy-smoke.mjs [origin] [--website-only]
//   origin defaults to https://sneat.app. --website-only skips the app
//   addresses, for an origin that has no app behind it.

const args = process.argv.slice(2);
const websiteOnly = args.includes('--website-only');
const base = (args.find((a) => !a.startsWith('--')) || 'https://sneat.app').replace(/\/$/, '');

const failures = [];
const check = (cond, msg) => {
  if (!cond) failures.push(msg);
};

async function get(path, redirect = 'follow') {
  const res = await fetch(base + path, { redirect });
  const body = await res.text();
  return { url: res.url, status: res.status, body, res };
}

// Section anchors, not prose: they are the same in every language.
const isLanding = (b) => /id="together"/.test(b) && /id="status"/.test(b);
const isAppShell = (b) => /<sneat-app-root>/.test(b);

// Keep in sync with src/i18n/languages.ts.
const LOCALES = [
  {
    code: 'en',
    home: '/',
    prefix: '/en',
    probe: 'Your life is just full',
    lost: 'That one we genuinely lost',
    privacy: 'Privacy',
    terms: 'Terms',
    inside: 'pieces of an ordinary life',
  },
  {
    code: 'ru',
    home: '/ru/',
    prefix: '/ru',
    probe: 'Как вам удобнее',
    lost: 'Вот эту мы правда потеряли',
    privacy: 'Приватность',
    terms: 'Условия',
    inside: 'кусочков обычной жизни',
  },
];

console.log(`Smoke: ${base}`);

// --- Landing home, per locale ---
for (const { code, home: path, probe } of LOCALES) {
  const r = await get(path);
  check(r.status === 200, `GET ${path} → ${r.status}, want 200`);
  // The load-bearing one: assert WHICH half answered, landing or app shell.
  check(
    isLanding(r.body),
    `${path} should serve the landing, not the app shell`,
  );
  check(!isAppShell(r.body), `${path} must NOT serve the Angular app shell`);
  check(
    new RegExp(`<html lang="${code}"`).test(r.body),
    `${path} should declare <html lang="${code}">`,
  );
  check(
    r.body.includes(probe),
    `${path} should render ${code} copy (${probe})`,
  );
  // Every page in an hreflang cluster must list the whole cluster, itself included.
  for (const l of LOCALES) {
    check(
      new RegExp(`hreflang="${l.code}"`).test(r.body),
      `${path} missing hreflang="${l.code}" alternate`,
    );
  }
}

// A query string must not lose the home page.
{
  const r = await get('/?utm_source=smoke');
  check(r.status === 200, `GET /?utm_source=smoke → ${r.status}, want 200`);
  check(isLanding(r.body), '/?utm_source=smoke should serve the landing');
  const l = await get('/landing', 'manual');
  check(
    l.res.status === 301 &&
      new URL(l.res.headers.get('location') || '', base).pathname === '/',
    `GET /landing → ${l.res.status}, want 301 to /`,
  );
}

// English is the default locale and its home is the bare root; /en/ is a
// duplicate front door and 301s to it. (It used to 404.)
for (const p of ['/en', '/en/']) {
  const r = await get(p, 'manual');
  check(r.res.status === 301, `GET ${p} → ${r.res.status}, want 301`);
  const loc = r.res.headers.get('location');
  check(
    loc && new URL(loc, base).pathname === '/',
    `${p} should 301 to /, got ${loc}`,
  );
}

// ...but only the locale INDEX folds away: prefixed pages are canonical in every
// locale, English included.
for (const { code, prefix, lost, privacy, terms, inside } of LOCALES) {
  const pr = await get(`${prefix}/privacy/`);
  check(pr.status === 200, `GET ${prefix}/privacy/ → ${pr.status}, want 200`);
  check(pr.body.includes(privacy), `${prefix}/privacy/ should be in ${code}`);
  check(
    new RegExp(`<html lang="${code}"`).test(pr.body),
    `${prefix}/privacy/ wrong lang`,
  );

  const tm = await get(`${prefix}/terms/`);
  check(tm.status === 200, `GET ${prefix}/terms/ → ${tm.status}, want 200`);
  check(tm.body.includes(terms), `${prefix}/terms/ should be in ${code}`);
  check(
    new RegExp(`<html lang="${code}"`).test(tm.body),
    `${prefix}/terms/ wrong lang`,
  );

  const ix = await get(`${prefix}/extensions/`);
  check(
    ix.status === 200,
    `GET ${prefix}/extensions/ → ${ix.status}, want 200`,
  );
  check(ix.body.includes(inside), `${prefix}/extensions/ should be in ${code}`);

  // One module detail page per locale — the biggest translated surface.
  const one = await get(`${prefix}/extensions/calendar/`);
  check(
    one.status === 200,
    `GET ${prefix}/extensions/calendar/ → ${one.status}, want 200`,
  );
  check(
    new RegExp(`<html lang="${code}"`).test(one.body),
    `${prefix}/extensions/calendar/ wrong lang`,
  );

  // A miss inside a locale is a real 404 (nearest 404.html), not the app shell.
  const miss = await get(`${prefix}/definitely-not-a-page`);
  check(
    miss.res.status === 404,
    `GET ${prefix}/definitely-not-a-page → ${miss.res.status}, want 404`,
  );
  check(
    !isAppShell(miss.body),
    `${prefix}/definitely-not-a-page must NOT serve the Angular app shell`,
  );
  check(
    miss.body.includes(lost) && miss.body.includes(`<html lang="${code}"`),
    `${prefix}/definitely-not-a-page should be the 404 page in ${code}`,
  );
  check(
    /<meta\s+name="robots"\s+content="noindex"/.test(miss.body),
    `${prefix}/definitely-not-a-page should be noindex`,
  );
}

for (const path of [
  '/sitemap-index.xml',
  '/robots.txt',
  '/llms.txt',
  '/favicon.svg',
]) {
  const r = await get(path);
  check(r.status === 200, `GET ${path} → ${r.status}, want 200`);
}

{
  const robots = await get('/robots.txt');
  check(!/^Disallow:/m.test(robots.body), 'robots.txt must not Disallow');
  check(/^Allow: \/$/m.test(robots.body), 'robots.txt should Allow: /');
  check(
    /^Sitemap: https:\/\/sneat\.app\/sitemap-index\.xml$/m.test(robots.body),
    'robots.txt should declare the sitemap',
  );
  check(/^User-agent: GPTBot$/m.test(robots.body), 'robots.txt should allow GPTBot');
  check(
    /^User-agent: ClaudeBot$/m.test(robots.body),
    'robots.txt should allow ClaudeBot',
  );
  const home = await get('/');
  const desc = home.body.match(
    /<meta\s+name="description"\s+content="([^"]*)"/,
  );
  const len = desc ? [...desc[1]].length : 0;
  check(
    len >= 120 && len <= 160,
    `homepage meta description length ${len}, want 120-160`,
  );
  check(
    /<link\s+rel="canonical"\s+href="https:\/\/sneat\.app\/"/.test(home.body),
    'homepage canonical should be https://sneat.app/',
  );
  check(
    home.body.includes('application/ld+json'),
    'homepage JSON-LD should stay',
  );
  const llms = await get('/llms.txt');
  check(
    llms.body.includes('https://sneat.app/sitemap-index.xml'),
    'llms.txt should stay',
  );
}

for (const [path, probe] of [
  ['/llms.txt', '/agent-instructions/install/'],
]) {
  const r = await get(path);
  check(r.body.includes(probe), `${path} should contain ${probe}`);
}

for (const [path, probe] of [
  ['/en/install/', 'Install Sneat CLI'],
  ['/ru/install/', 'Установите Sneat CLI'],
  ['/en/agent-instructions/install/', 'Safety and authorization'],
]) {
  const r = await get(path);
  check(r.status === 200, `GET ${path} → ${r.status}, want 200`);
  check(r.body.includes(probe), `${path} should contain ${probe}`);
  check(!isAppShell(r.body), `${path} must NOT serve the Angular app shell`);
}

// --- The app, on the same domain ---
if (!websiteOnly) {
  for (const path of ['/login', '/login?to=x', '/my', '/spaces', '/space/family/x/contacts']) {
    const r = await get(path);
    check(r.status === 200, `GET ${path} → ${r.status}, want 200`);
    check(isAppShell(r.body), `${path} should serve the app, not the website`);
  }
  const pwa = await get('/pwa/my');
  check(new URL(pwa.url).pathname === '/my' && isAppShell(pwa.body), '/pwa/my should open /my in the app');
}

// Installers live on sneat.ai. Check the redirect itself, not the other site.
for (const [path, target] of [
  ['/install.sh', 'get-cli'],
  ['/install/get-cli', 'get-cli'],
  ['/install.ps1', 'get-cli.ps1'],
  ['/install/get-cli.ps1', 'get-cli.ps1'],
]) {
  const { res } = await get(path, 'manual');
  const to = res.headers.get('location');
  check(res.status === 301 && to === `https://sneat.ai/install/${target}`, `GET ${path} → ${res.status} ${to}`);
}

// Old app addresses open the app, and never another site.
const sameSite = (url) => ['sneat.app', new URL(base).hostname].includes(url.hostname);
for (const path of [
  '/pwa//example.com',
  '/pwa///example.com/x',
  '/pwa/%2Fexample.com',
  '/pwa/%5Cexample.com',
  '/pwa/:splat//example.com',
  "/pwa/$'/example.com",
  '/pwa/my//example.com',
  '/pwa/my/:splat//example.com',
]) {
  const { res } = await get(path, 'manual');
  const to = new URL(res.headers.get('location') ?? '/', base + path);
  check(sameSite(to), `${path} leaves the site for ${to}`);
}
for (const [path, target] of [['/pwa', '/'], ['/pwa/', '/'], ['/pwa/my', '/my'], ['/pwa/space/family/x', '/space/family/x'], ['/pwa/start-split', '/start-split']]) {
  const { res } = await get(path, 'manual');
  const location = res.headers.get('location');
  const to = new URL(location ?? '/', base);
  check(res.status === 301 && location && sameSite(to) && to.pathname === target, `${path} → ${res.status} ${location}, want ${target}`);
}

// The app owns /chat*; this page must not be swallowed by it.
for (const path of ['/chatgpt', '/chatgpt?x=1']) {
  const r = await get(path);
  check(
    r.status === 200 && new URL(r.url).pathname === '/en/chatgpt/' && r.body.includes('mcp.sneat.app'),
    `${path} should open the ChatGPT guide, got ${r.status} ${r.url}`,
  );
}

// Unknown addresses are real 404s.
for (const path of ['/smoke-no-such-page', '/_astro/does-not-exist.js']) {
  const r = await get(path);
  check(r.status === 404, `GET ${path} → ${r.status}, want 404`);
  check(!isAppShell(r.body), `${path} must NOT serve the Angular app shell`);
  check(
    r.body.includes('That one we genuinely lost'),
    `${path} should be the helpful 404 page`,
  );
}

if (failures.length) {
  console.error(`\n❌ SMOKE FAILED (${failures.length}):`);
  failures.forEach((f) => console.error('   - ' + f));
  process.exit(1);
}
console.log('✅ SMOKE PASSED: the website serves as expected.');
