import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (...parts) => readFileSync(join(root, ...parts), 'utf8');

// public/_redirects as [from, to, status] rows, comments and blanks dropped.
const rules = () =>
  read('public', '_redirects')
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'))
    .map((line) => line.split(/\s+/));

const wrangler = () =>
  JSON.parse(
    read('wrangler.jsonc')
      .replace(/^\s*\/\/.*$/gm, '')
      .replace(/,\s*([}\]])/g, '$1'),
  );

test('sneat.app is assets-only and unknown paths are a real 404', () => {
  const cfg = wrangler();
  assert.equal(cfg.main, undefined, 'no Worker script: every request is free');
  assert.equal(cfg.assets.binding, undefined);
  assert.equal(cfg.assets.run_worker_first, undefined);
  assert.equal(cfg.assets.not_found_handling, '404-page');
  assert.deepEqual(
    cfg.routes.map((route) => route.pattern),
    ['sneat.app', 'www.sneat.app', 'sneat.app/chatgpt*'],
  );
});

test('_redirects folds duplicate home addresses into / and never catches everything', () => {
  const rows = rules();
  for (const p of ['/landing', '/en', '/en/']) {
    assert.deepEqual(rows.find(([from]) => from === p), [p, '/', '301']);
  }
  assert.ok(rows.every(([, , status]) => status === '301'));
  // Cloudflare does not try patterns in file order: fixed addresses come first,
  // and no pattern may cover another rule.
  const patterns = rows.map(([from]) => from).filter((from) => from.includes('*'));
  assert.deepEqual(rows.slice(-patterns.length).map(([from]) => from), patterns);
  for (const pattern of patterns) {
    const covered = rows.filter(([from]) => from !== pattern && from.startsWith(pattern.slice(0, -1)));
    assert.deepEqual(covered, [], pattern);
  }
  assert.ok(rows.filter(([from]) => from.includes('*')).every(([from]) => from.startsWith('/pwa/')));
  // Fixed text up to the second slash, or the target can become //other.example.
  for (const [from, to] of rows) {
    assert.match(to, /^(https:\/\/sneat\.ai\/|\/$|\/[a-z][a-z-]*(\/|$))/, from);
  }
});

test('robots.txt allows every crawler', () => {
  const robots = read('public', 'robots.txt');
  assert.match(robots, /^User-agent: \*$/m);
  assert.match(robots, /^Allow: \/$/m);
  assert.doesNotMatch(robots, /^Disallow:/m);
  assert.match(robots, /^Sitemap: https:\/\/sneat\.app\/sitemap-index\.xml$/m);
  for (const bot of [
    'GPTBot',
    'ChatGPT-User',
    'ClaudeBot',
    'Google-Extended',
    'PerplexityBot',
    'Applebot-Extended',
    'Amazonbot',
    'Bytespider',
    'CCBot',
  ]) {
    assert.match(robots, new RegExp(`^User-agent: ${bot}$`, 'm'), bot);
  }
});

test('ChatGPT has a short English URL and a guide for each locale', () => {
  for (const path of ['/chatgpt', '/chatgpt/']) {
    assert.deepEqual(
      rules().find(([from]) => from === path),
      [path, '/en/chatgpt/', '301'],
    );
  }
  for (const lang of ['en', 'ru']) {
    const page = read('src', 'pages', lang, 'chatgpt.astro');
    assert.ok(page.includes(`<ChatGPTGuide locale="${lang}"`));
    assert.ok(
      read('src', 'i18n', 'copy', lang + '.ts').includes(`/${lang}/chatgpt/`),
    );
  }
  const guide = read('src', 'components', 'ChatGPTGuide.astro');
  for (const url of [
    'https://mcp.sneat.app/mcp',
    'https://chatgpt.com/plugins',
    'https://auth.sneat.co/mcp/connections',
  ]) {
    assert.ok(guide.includes(url), url);
  }
});
