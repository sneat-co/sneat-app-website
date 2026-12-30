/**
 * Pre-render Open Graph cards into public/og/.
 *
 * Run manually after changing extensions.ts, its photos, or this script:
 *   node scripts/make-og.mjs
 * Then commit the output. They are static files on purpose — generating them at
 * build time would make share images depend on CI having the right fonts
 * installed, which is a silly thing to be able to break. (Same approach as
 * togethered.app.)
 *
 * Source of truth is src/data/extensions.ts, parsed below rather than
 * duplicated. The parse fails loudly: a silent desync would ship share cards
 * for modules that no longer exist, and nobody would notice for months.
 */
import sharp from 'sharp';
import { readFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { inflateSync } from 'node:zlib';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = resolve(root, 'public/og');
const W = 1200;
const H = 630;

// Light-theme values from src/styles/tokens.css.
const INK = '#1f2333';
const FAINT = '#5d6377';
const ROSE = '#a8314a';
const FONT = resolve(root, 'node_modules/@fontsource/young-serif/files/young-serif-latin-400-normal.woff');
const MARK = resolve(root, 'public/img/sneat-mark.svg');
const TLD = '.app';
/** ".app" is taller than its baseline: the p's descend. */
const TLD_BASE = (height) => Math.round(height * 0.72);

const src = readFileSync(resolve(root, 'src/data/extensions.ts'), 'utf8');

// varName -> photo path, from the import statements.
const photos = Object.fromEntries(
  [...src.matchAll(/import\s+(\w+)\s+from\s+'(\.\.\/assets\/photos\/[^']+)'/g)].map(
    (m) => [m[1], resolve(root, 'src', m[2].replace('../', ''))],
  ),
);

// One entry per extension object. `plain` may be single- OR double-quoted —
// prettier flips to double quotes when the string contains an apostrophe
// ("Who's actually doing it"), which a single-quote-only regex silently skips.
const entries = [
  ...src.matchAll(
    /\n {4}slug: '([^']+)',\n {4}name: '([^']+)',\n {4}plain: (?:'([^']+)'|"([^"]+)"),/g,
  ),
];

// Guard against a PARTIAL parse, not just a total one. Counting only the
// zero case is useless: the failure that actually happened here was 7-of-8,
// which would have shipped a module with no share card and no error.
const declared = [...src.matchAll(/\n {4}id: '[^']+',\n {4}slug: '/g)].length;
if (entries.length !== declared || declared === 0) {
  throw new Error(
    `make-og: parsed ${entries.length} extensions but extensions.ts declares ${declared}. ` +
      'Fix this parser rather than shipping incomplete OG cards.',
  );
}

const cards = entries.map((m) => {
  const slug = m[1];
  const name = m[2];
  const plain = m[3] ?? m[4]; // single- or double-quoted capture group
  // Find this extension's photo var: the `photo: { src: X }` after its slug.
  const after = src.slice(src.indexOf(`slug: '${slug}'`));
  const photoVar = after.match(/photo:\s*\{\s*\n?\s*src:\s*(\w+),/)?.[1];
  const file = photos[photoVar];
  if (!file) {
    throw new Error(`make-og: no photo resolved for "${slug}" (var ${photoVar}).`);
  }
  return { slug, name, plain, file };
});

const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** WOFF is a zipped TTF; the bundled FreeType reads only the plain one. */
function woffToTtf(woff) {
  const count = woff.readUInt16BE(12);
  const head = Buffer.alloc(12 + count * 16);
  woff.copy(head, 0, 4, 8);
  head.writeUInt16BE(count, 4);
  const power = 2 ** Math.floor(Math.log2(count));
  head.writeUInt16BE(power * 16, 6);
  head.writeUInt16BE(Math.log2(power), 8);
  head.writeUInt16BE((count - power) * 16, 10);
  const parts = [head];
  let at = head.length;
  for (let i = 0; i < count; i++) {
    const e = 44 + i * 20;
    const [offset, packed, length] = [4, 8, 12].map((o) => woff.readUInt32BE(e + o));
    const raw = woff.subarray(offset, offset + packed);
    const table = packed < length ? inflateSync(raw) : raw;
    const r = 12 + i * 16;
    woff.copy(head, r, e, e + 4);
    woff.copy(head, r + 4, e + 16, e + 20);
    head.writeUInt32BE(at, r + 8);
    head.writeUInt32BE(length, r + 12);
    const padded = Buffer.alloc(Math.ceil(length / 4) * 4);
    table.copy(padded);
    parts.push(padded);
    at += padded.length;
  }
  return Buffer.concat(parts);
}

// Pango must see the site's own font and nothing else: on macOS it otherwise
// draws through CoreText and quietly falls back to Helvetica.
const fontDir = mkdtempSync(resolve(tmpdir(), 'og-'));
process.on('exit', () => rmSync(fontDir, { recursive: true, force: true }));
writeFileSync(resolve(fontDir, 'young-serif.ttf'), woffToTtf(readFileSync(FONT)));
writeFileSync(resolve(fontDir, 'fonts.conf'), `<?xml version="1.0"?><fontconfig><dir>${fontDir}</dir><cachedir>${fontDir}/cache</cachedir></fontconfig>`);
process.env.PANGOCAIRO_BACKEND = 'fontconfig';
process.env.FONTCONFIG_FILE = resolve(fontDir, 'fonts.conf');

/** One block of Young Serif, wrapped to `width`. The font file ships with the site, so no installed font matters. */
async function text(value, { size, width, color }) {
  const markup = `<span foreground="${color}">${esc(value)}</span>`;
  const { data, info } = await sharp({
    text: { text: markup, font: `Young Serif ${size}`, width, dpi: 72, rgba: true, spacing: -Math.round(size * 0.2) },
  }).png().toBuffer({ resolveWithObject: true });
  return { input: data, height: info.height, width: info.width };
}

/** The home page's hero as a card: a full picture with a white page over its lower left. */
async function card({ file, title, sub, out, position = 'attention' }) {
  const PAD = 34;
  const INNER = 540;
  const [mark, word, tld, head, foot] = await Promise.all([
    sharp(MARK, { density: 300 }).resize(40, 40).png().toBuffer(),
    text('sneat', { size: 34, width: 300, color: INK }),
    text(TLD, { size: 34, width: 200, color: FAINT }),
    // One sentence per line reads better than an even wrap.
    text(title.replace(/\. (?=[A-Z])/g, '.\n'), { size: title.length > 34 ? 44 : 54, width: INNER, color: INK }),
    text(sub, { size: 24, width: INNER, color: ROSE }),
  ]);
  const w = INNER + PAD * 2;
  const h = PAD + 40 + 22 + head.height + 26 + foot.height + PAD;
  const x = 56;
  const y = H - h - 40;
  const page = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <defs><filter id="s" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="18" stdDeviation="22" flood-color="${INK}" flood-opacity="0.35"/></filter></defs>
    <path filter="url(#s)" fill="#ffffff" d="M${x + 4} ${y}h${w - 8}a4 4 0 0 1 4 4v${h - 28}a24 24 0 0 1-24 24h-${w - 28}a4 4 0 0 1-4-4v-${h - 8}a4 4 0 0 1 4-4z"/>
  </svg>`;
  const top = y + PAD;
  // Words sit on one baseline: "sneat" has no descender, ".app" does.
  const wordTop = top + 8;
  await sharp(file)
    .resize(W, H, { fit: 'cover', position })
    .composite([
      { input: Buffer.from(page), top: 0, left: 0 },
      { input: mark, top, left: x + PAD },
      { input: word.input, top: wordTop, left: x + PAD + 52 },
      { input: tld.input, top: wordTop + word.height - TLD_BASE(tld.height), left: x + PAD + 52 + word.width + 3 },
      { input: head.input, top: top + 62, left: x + PAD },
      { input: foot.input, top: top + 62 + head.height + 26, left: x + PAD },
    ])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(resolve(OUT, out));
  console.log('  ✓', out);
}

mkdirSync(OUT, { recursive: true });
console.log(`make-og: ${cards.length} extensions parsed from extensions.ts`);

// Default / homepage card.
await card({
  file: resolve(root, 'src/assets/illustrations/app-chaos.webp'),
  position: 'top',
  title: 'You’re not disorganised. Your life is just full.',
  sub: 'One app. Your whole life. Neat.',
  out: 'default.jpg',
});

// Extensions index. The count is derived so this card can't quietly disagree
// with the page it represents.
const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven',
  'eight', 'nine', 'ten', 'eleven', 'twelve'];
const totalWord = WORDS[cards.length] ?? String(cards.length);
await card({
  file: resolve(root, 'src/assets/photos/ext-index.jpg'),
  title: `${totalWord[0].toUpperCase()}${totalWord.slice(1)} pieces of an ordinary life.`,
  sub: 'Each useful alone. Better together.',
  out: 'extensions.jpg',
});

// One per extension.
for (const c of cards) {
  await card({
    file: c.file,
      title: c.plain,
    sub: c.name,
    out: `${c.slug}.jpg`,
  });
}

console.log('make-og: done →', OUT);
