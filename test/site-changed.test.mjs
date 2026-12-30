import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('../scripts/site-changed.sh', import.meta.url));

/** What CI decides after a commit that changes these files. */
function decide(files, base = 'HEAD~1') {
  const cwd = mkdtempSync(join(tmpdir(), 'site-changed-'));
  try {
    return decideIn(cwd, files, base);
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
}

function decideIn(cwd, files, base) {
  const git = (...args) =>
    execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@example.com', '-c', 'core.hooksPath=/dev/null', '-c', 'commit.gpgsign=false', ...args], { cwd });
  const put = (path, text) => {
    mkdirSync(dirname(join(cwd, path)), { recursive: true });
    writeFileSync(join(cwd, path), text);
  };
  git('init', '-q');
  put('old.astro', 'x');
  put('README.md', 'x');
  git('add', '.');
  git('commit', '-qm', 'one');
  for (const [path, text] of Object.entries(files)) {
    if (text === null) rmSync(join(cwd, path));
    else put(path, text);
  }
  git('add', '-A');
  git('commit', '-qm', 'two', '--allow-empty');
  return execFileSync('bash', [script, base], { cwd, encoding: 'utf8' }).trim();
}

test('notes alone do not build or deploy the site', () => {
  assert.equal(decide({ 'README.md': 'y' }), 'false');
  assert.equal(decide({ 'README.md': 'y', 'docs/a/b.md': 'y' }), 'false');
});

test('anything the site is made of does', () => {
  assert.equal(decide({ 'src/pages/en/agent-instructions/install.md': 'y' }), 'true');
  assert.equal(decide({ 'public/a.md': 'y' }), 'true');
  assert.equal(decide({ 'README.md': 'y', 'package.json': '{}' }), 'true');
  assert.equal(decide({ 'old.astro': null }), 'true');
  assert.equal(decide({ '.github/workflows/ci.yml': 'y' }), 'true');
});

test('an unknown base counts as a site change', () => {
  assert.equal(decide({ 'README.md': 'y' }, '0'.repeat(40)), 'true');
  assert.equal(decide({ 'README.md': 'y' }, ''), 'true');
});
