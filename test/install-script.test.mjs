import assert from 'node:assert/strict';
import {
  chmodSync,
  existsSync,
  mkdtempSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const installer = join(root, 'public', 'install.sh');
const windowsInstaller = join(root, 'public', 'install.ps1');

function executable(path, source) {
  writeFileSync(path, source);
  chmodSync(path, 0o755);
}

function fakeRelease(t, actualChecksum) {
  const testRoot = mkdtempSync(join(tmpdir(), 'sneat-installer-test.'));
  const tools = join(testRoot, 'tools');
  const fixture = join(testRoot, 'fixture');
  const home = join(testRoot, 'home');
  const bin = join(testRoot, 'installed');
  mkdirSync(tools);
  mkdirSync(fixture);
  mkdirSync(home);
  t.after(() => spawnSync('rm', ['-rf', testRoot]));

  const expected = 'a'.repeat(64);
  writeFileSync(
    join(fixture, 'checksums.txt'),
    `${expected}  sneat_1.2.3_darwin_arm64.tar.gz\n`,
  );
  writeFileSync(join(fixture, 'archive'), 'fixture archive');
  executable(join(fixture, 'sneat'), "#!/bin/sh\nprintf 'sneat fixture\\n'\n");

  executable(
    join(tools, 'uname'),
    `#!/bin/sh
if [ "$1" = "-s" ]; then printf 'Darwin\\n'; else printf 'arm64\\n'; fi
`,
  );
  executable(
    join(tools, 'curl'),
    `#!/bin/sh
out=
url=
previous=
for value in "$@"; do
  if [ "$previous" = "output" ]; then out=$value; previous=; continue; fi
  case "$value" in
    -o|-fsSLo) previous=output ;;
    http*) url=$value ;;
  esac
done
case "$url" in
  */releases/latest) printf 'https://github.com/sneat-co/sneat-cli/releases/tag/v1.2.3' ;;
  */checksums.txt) cp "$FIXTURE/checksums.txt" "$out" ;;
  *.tar.gz) cp "$FIXTURE/archive" "$out" ;;
  *) exit 2 ;;
esac
`,
  );
  executable(
    join(tools, 'shasum'),
    `#!/bin/sh
printf '%s  %s\\n' "$ACTUAL_CHECKSUM" "${4}"
`,
  );
  executable(
    join(tools, 'tar'),
    `#!/bin/sh
destination=
previous=
for value in "$@"; do
  if [ "$previous" = "destination" ]; then destination=$value; previous=; continue; fi
  [ "$value" = "-C" ] && previous=destination
done
cp "$FIXTURE/sneat" "$destination/sneat"
`,
  );

  const result = spawnSync('sh', [installer], {
    encoding: 'utf8',
    env: {
      ...process.env,
      ACTUAL_CHECKSUM: actualChecksum,
      FIXTURE: fixture,
      HOME: home,
      SNEAT_INSTALL_DIR: bin,
      PATH: `${tools}:/usr/bin:/bin`,
    },
  });
  return { bin, expected, result };
}

test('direct installer has valid shell syntax and verifies releases', (t) => {
  const syntax = spawnSync('sh', ['-n', installer], { encoding: 'utf8' });
  assert.equal(syntax.status, 0, syntax.stderr);

  const source = readFileSync(installer, 'utf8');
  assert.match(source, /checksums\.txt/);
  assert.match(source, /SHA-256 checksum verification failed/);
  assert.match(source, /SNEAT_INSTALL_DIR/);
  assert.doesNotMatch(source, /\bgo install\b/);

  const expected = 'a'.repeat(64);
  const success = fakeRelease(t, expected);
  assert.equal(success.result.status, 0, success.result.stderr);
  assert.ok(existsSync(join(success.bin, 'sneat')));
  assert.match(success.result.stdout, /Installed sneat v1\.2\.3/);
});

test('direct installer refuses a checksum mismatch', (t) => {
  const failed = fakeRelease(t, 'b'.repeat(64));
  assert.notEqual(failed.result.status, 0);
  assert.match(failed.result.stderr, /checksum verification failed/);
  assert.equal(existsSync(join(failed.bin, 'sneat')), false);
});

test('Windows direct installer verifies the canonical release before installing', () => {
  const source = readFileSync(windowsInstaller, 'utf8');
  assert.match(source, /releases\/latest/);
  assert.match(source, /sneat_\$\{AssetVersion\}_windows_amd64\.zip/);
  assert.match(source, /checksums\.txt/);
  assert.match(source, /Get-FileHash -Algorithm SHA256/);
  assert.match(source, /SHA-256 checksum verification failed/);
  assert.match(source, /SNEAT_INSTALL_DIR/);
  assert.match(source, /SNEAT_VERSION/);
  assert.match(source, /Sneat\\bin/);
  assert.match(source, /PROCESSOR_ARCHITEW6432/);
  assert.doesNotMatch(source, /\bgo install\b/);
});
