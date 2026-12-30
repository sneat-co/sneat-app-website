/**
 * Single source of truth for the locales this landing supports.
 *
 * Consumed by LangSwitcher (the header dropdown), BaseLayout (html lang,
 * og:locale, hreflang alternates) and every page that needs to build a
 * cross-locale URL. Add a locale here once and those surfaces follow.
 *
 * Routing is static (no Worker script): a locale's pages are served as plain
 * assets because a path with a file is always served as itself; only paths
 * without a file fall back to the Angular app shell (not_found_handling
 * "single-page-application"). So a new locale needs no router edit — but a miss
 * under /{code}/* gets the app shell, not a localized 404.
 * scripts/post-deploy-smoke.mjs checks every locale here after deploy.
 *
 * Why labels and not flag emoji
 * -----------------------------
 * Flags were considered and rejected across the ecosystem — the same call
 * specscore.org made (see its tools/landing/DESIGN-PRINCIPLES.md § 1). Don't
 * reintroduce them without rereading this:
 *
 *  1. Flags mark countries, not languages. Russian is spoken well beyond
 *     Russia, and a Russian flag erases every one of those speakers — a
 *     Russian-flag-above-Ukrainian-flag pairing especially so, in this decade.
 *     English: US, UK, Canada, Australia? None is neutral.
 *  2. Windows does not render flag emoji at all — those visitors see the bare
 *     regional-indicator letters in a box. It cannot be fixed from CSS.
 *  3. Screen readers announce flag emoji unpredictably across NVDA/JAWS/
 *     VoiceOver. The language name reads cleanly.
 *
 * Native-language labels ("Русский", "Українська") do the whole job with none
 * of that.
 */

export type LangCode = 'en' | 'ru';

export interface Lang {
  code: LangCode;
  /** The language's name in its own language. Never a flag, never a code. */
  label: string;
  /**
   * 2-letter badge for the switcher trigger on narrow screens, where the full
   * native label doesn't fit. The trigger must never collapse to a bare globe:
   * that tells a reader neither which language they're in nor that there is
   * another one.
   *
   * Written out per locale rather than derived from `code`, because the
   * derivation is wrong exactly where it matters — 'pt-br' is "PT", 'zh-cn' is
   * "ZH". Latin letters on purpose («РУ» would be unreadable to the very
   * non-Russian speaker most likely to be hunting for this control).
   */
  short: string;
  /** BCP 47 tag, for lang=/hreflang= attributes and og:locale. */
  tag: string;
  /** og:locale wants the underscored territory form. */
  ogLocale: string;
  /**
   * Which script this locale's prose is set in. Drives ONE thing: whether
   * BaseLayout emits the Lora @font-face, since the display font (Newsreader)
   * has no Cyrillic and Lora is only there to fill that gap.
   *
   * It has to be per-locale rather than page-wide, because every page carries
   * the word «Русский» in the language switcher. That label alone was enough to
   * make Chrome pull Lora's 21KB Cyrillic font onto the English homepage — it
   * fetches a family once the family is used anywhere on the page and matching
   * text exists anywhere on the page, even though the two are different
   * elements (the switcher label renders in Nunito Sans, which has its own
   * Cyrillic). Gating the @font-face on the page's own script is what actually
   * keeps English at zero cost.
   */
  script: 'latin' | 'cyrillic';
}

/**
 * English is the default and owns the bare root. Order: default first, then
 * alphabetical by code.
 */
export const DEFAULT_LOCALE: LangCode = 'en';

export const langs: Lang[] = [
  {
    code: 'en',
    label: 'English',
    short: 'EN',
    tag: 'en',
    ogLocale: 'en_GB',
    script: 'latin',
  },
  {
    code: 'ru',
    label: 'Русский',
    short: 'RU',
    tag: 'ru',
    ogLocale: 'ru_RU',
    script: 'cyrillic',
  },
];

export const langByCode = (code: LangCode): Lang =>
  langs.find((l) => l.code === code)!;

/** Matches a leading locale segment, and only a whole segment. */
const LOCALE_PREFIX = new RegExp(
  `^/(${langs.map((l) => l.code).join('|')})(?=/|$)`,
);

/**
 * Detect the locale from a pathname: "/ru/privacy/" → "ru", "/" → "en".
 *
 * Only an exact locale segment counts. This matters more than it looks: `/my`
 * is the app's personal dashboard and is also two letters, so anything that
 * treats "any short first segment" as a locale would swallow application
 * routes.
 */
export function localeFromPath(path: string): LangCode {
  return (path.match(LOCALE_PREFIX)?.[1] as LangCode) ?? DEFAULT_LOCALE;
}

/**
 * Strip the locale prefix to get the locale-independent route.
 * "/en/privacy/" → "/privacy/", "/ru/" → "/", "/" → "/".
 */
export function routeFromPath(path: string): string {
  return path.replace(LOCALE_PREFIX, '') || '/';
}

/**
 * Build the URL for a route in a given locale.
 *
 * The one asymmetry: the English *home* is the bare root `/`, not `/en/` —
 * that's the canonical front door of sneat.app and `/en/` 301s to it (see
 * public/_redirects). Every other page, English included, carries its locale prefix:
 * `/en/privacy/`, `/ru/privacy/`.
 *
 * That English prefix is load-bearing rather than cosmetic. This landing
 * shares one origin with the root-mounted Angular app, and the `/{locale}/*`
 * subtree is exactly what separates landing space from application space —
 * an unprefixed `/privacy` would collide with the app's route namespace.
 */
export function localeHref(code: LangCode, route = '/'): string {
  const r = route.startsWith('/') ? route : `/${route}`;
  if (code === DEFAULT_LOCALE && r === '/') return '/';
  return `/${code}${r === '/' ? '/' : r}`;
}
