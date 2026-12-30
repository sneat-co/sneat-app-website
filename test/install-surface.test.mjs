import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (...parts) => readFileSync(join(root, ...parts), 'utf8');

test('the footer and install page expose the canonical agent and direct-install paths', () => {
  const component = read('src', 'components', 'CliInstall.astro');
  const installPage = read('src', 'pages', 'en', 'install.astro');
  const ruInstallPage = read('src', 'pages', 'ru', 'install.astro');

  // The homepage sells everyday life; the CLI is one link in every page's footer.
  for (const lang of ['en', 'ru']) {
    assert.ok(read('src', 'i18n', 'copy', `${lang}.ts`).includes(`href: '/${lang}/install/'`), lang);
  }
  assert.match(installPage, /<CliInstall locale="en"/);
  assert.match(ruInstallPage, /<CliInstall locale="ru"/);
  assert.match(
    component,
    /https:\/\/sneat\.app\/en\/agent-instructions\/install\//,
  );
  assert.match(component, /https:\/\/sneat\.ai\/install\/get-cli/);
  assert.match(component, /https:\/\/sneat\.ai\/install\/get-cli\.ps1/);
  assert.doesNotMatch(component, /\bgo install\b/);
});

test('localized install pages do not advertise missing alternates', () => {
  const component = read('src', 'components', 'CliInstall.astro');
  const agentLayout = read('src', 'layouts', 'AgentInstructionsLayout.astro');

  assert.match(component, /localeHref\(locale, '\/install\/'\)/);
  assert.match(agentLayout, /localized=\{false\}/);
});

test('AI instructions require authorization, support reinstall and verify the binary', () => {
  const instructions = read(
    'src',
    'pages',
    'en',
    'agent-instructions',
    'install.md',
  );

  assert.match(instructions, /Ask the user to authorize/);
  assert.match(instructions, /install, update, or reinstall/);
  assert.match(instructions, /Homebrew/);
  assert.match(instructions, /Homebrew.*macOS only/);
  assert.doesNotMatch(instructions, /signed GitHub release/);
  assert.match(
    instructions,
    /bootstrap scripts themselves are trusted from `sneat\.app`/,
  );
  assert.match(instructions, /Direct official installer/);
  assert.match(instructions, /Abort/);
  assert.match(instructions, /Do not require or install Go/);
  assert.match(instructions, /sneat --version/);
  assert.match(instructions, /sneat --help/);
});

test('human-facing copy states Homebrew and Windows platform limits', () => {
  const english = read('src', 'i18n', 'copy', 'en.ts');
  const russian = read('src', 'i18n', 'copy', 'ru.ts');

  assert.match(english, /Homebrew \(macOS\)/);
  assert.match(english, /Windows PowerShell \(amd64\)/);
  assert.match(russian, /Homebrew \(macOS\)/);
  assert.match(russian, /Windows PowerShell \(amd64\)/);
});

test('edge discovery exposes installers and agent guidance', () => {
  const redirects = read('public', '_redirects');
  const llms = read('public', 'llms.txt');
  const robots = read('public', 'robots.txt');

  for (const [path, target] of [
    ['/install.sh', 'https://sneat.ai/install/get-cli'],
    ['/install/get-cli', 'https://sneat.ai/install/get-cli'],
    ['/install.ps1', 'https://sneat.ai/install/get-cli.ps1'],
    ['/install/get-cli.ps1', 'https://sneat.ai/install/get-cli.ps1'],
  ]) {
    const rule = redirects
      .split('\n')
      .map((line) => line.trim().split(/\s+/))
      .find(([from]) => from === path);
    assert.deepEqual(rule, [path, target, '301'], path);
  }
  assert.match(llms, /agent-instructions\/install/);
  assert.match(llms, /install\/get-cli/);
  assert.match(llms, /install\.sh/);
  assert.match(llms, /install\.ps1/);
  assert.match(robots, /sitemap-index\.xml/);
});
