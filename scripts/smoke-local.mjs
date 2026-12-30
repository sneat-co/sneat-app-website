// Serves dist/ with Cloudflare's own local runtime and runs the smoke test on
// it, so redirects and 404s are checked before a deploy. Run after the build.
import { spawn, spawnSync } from 'node:child_process';

const PORT = '8799';
const server = spawn('pnpm', ['exec', 'wrangler', 'dev', '--port', PORT, '--show-interactive-dev-session=false'], {
  stdio: 'ignore',
  detached: true,
});
const stop = () => {
  try {
    process.kill(-server.pid);
  } catch {
    // Already gone.
  }
};
process.on('exit', stop);

const origin = `http://localhost:${PORT}`;
const up = () => fetch(origin).then(() => true, () => false);
for (let i = 0; !(await up()); i++) {
  if (i === 60) throw new Error('wrangler dev did not start within 60 seconds');
  await new Promise((r) => setTimeout(r, 1000));
}
const run = spawnSync('node', ['scripts/post-deploy-smoke.mjs', origin, '--website-only'], { stdio: 'inherit' });
process.exit(run.status ?? 1);
