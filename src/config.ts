import { PRICING } from './data/pricing';
/**
 * Canonical site constants for sneat.app.
 *
 * BRAND: never bare "Sneat" as a standalone noun. The product is "Sneat App",
 * two words ("Sneat App remembers who has what"); lowercase "sneat.app" names
 * only the address. "Sneat" as a *modifier* is fine: "your Sneat space", "the
 * Sneat platform".
 */
export const SITE = {
  name: 'Sneat App',
  /** Header/footer wordmark, followed by a rose ".app": the address, lowercase like sneat.family's. */
  brand: 'sneat',
  domain: 'sneat.app',
  url: 'https://sneat.app',

  /** Hero. Relief and recognition — not capability. */
  headline:
    'The little things, remembered — so you can get on with the big ones.',

  /** Tagline. */
  tagline: 'One app. Your whole life. Neat.',

  description:
    'Sneat App quietly keeps track of the people, plans, money and things you juggle every day — so the small stuff stops needing you. Start with one thing. It gets better the more of your life it touches.',

  /**
   * Homepage `<meta name="description">` only. The visible lede and the
   * JSON-LD `description` keep the longer `description` above. Search
   * snippets want 120–160 characters.
   */
  metaDescription:
    'Sneat App quietly keeps track of the people, plans, money and things you juggle every day, so the small stuff stops needing you.',

  /** The app lives at the root; /login is a real, live route. */
  appUrl: '/login',

  /**
   * Header CTA. "Open" rather than "Sign in": many visitors here are already
   * signed in.
   */
  navCta: 'Open the app',
  cta: 'Start now',
  /**
   * Rendered beside every primary CTA: the price, in full, before anyone signs
   * up. Figures come from data/pricing.ts.
   */
  ctaNote: `${PRICING.trialDays} days free, then €${PRICING.monthly} a month or €${PRICING.yearly} a year per family, VAT included.`,

  originStoryUrl: 'https://sneat.co/about/origin-story/',
  companyUrl: 'https://sneat.co/',
  /** The ecosystem itself — the other products, not the company page. */
  productsUrl: 'https://sneat.co/products/',
  gaId: 'G-RTDZXGH29W',
} as const;
