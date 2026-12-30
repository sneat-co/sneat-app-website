/**
 * The contract every locale must satisfy to render the homepage.
 *
 * Why a copy layer at all, when specscore.org uses per-locale component
 * variants (HeroRu.astro, HeroEs.astro…)? Because that convention works there
 * and would not work here. specscore's sections are small components, so
 * forking one costs ~40 lines. sneat.app's homepage is a single 600-line page
 * whose prose is threaded through its markup — forking it per locale means
 * maintaining 9 copies of the layout to change 9 copies of the words, and
 * every structural fix has to land 9 times. So: one template, N copy modules.
 *
 * The English module DERIVES its strings from config.ts / extensions.ts /
 * day.ts / origin.ts rather than restating them. Those files stay the single
 * source of truth for English (the extension detail pages still read them
 * directly), and this layer cannot drift from them.
 *
 * Adding a locale: write src/i18n/copy/<code>.ts against this interface, add
 * it to ./index.ts, add the locale to ../languages.ts, then add src/pages/<code>/index.astro. The type-checker
 * will tell you exactly which strings you still owe — that's the main reason
 * this contract is explicit rather than a loose Record<string, string>.
 */
import type { ExtensionStatus } from '../../data/extensions';

/**
 * A "deal, not a disclosure" legal page. Both /privacy and /terms use this
 * shape and render through the same component, differing only in their words:
 * four promises up top, the exchange stated as give/get, the awkward questions
 * answered straight, then operator + contact + an honest fineprint.
 */
export interface DealPageCopy {
  seoTitle: string;
  seoDescription: string;
  heroAlt: string;
  breadcrumb: string;
  title: string;
  lede: string;
  short: { eyebrow: string; title: string; lead: string };
  promises: { emoji: string; title: string; text: string }[];
  exchange: {
    eyebrow: string;
    title: string;
    lead: string;
    giveHeading: string;
    give: string[];
    giveNote: string;
    getHeading: string;
    get: string[];
    getNote: string;
    neverLabel: string;
    never: string;
  };
  answers: { eyebrow: string; title: string; lead: string };
  questions: { q: string; a: string }[];
  account: { title: string; bodyHtml: string };
  contact: { title: string; bodyHtml: string };
  fineprint: string;
}

/** An everyday scene. Never a feature. Emoji stays in data/extensions.ts. */
export interface StoryCopy {
  title: string;
  /** The situation, as it actually happens. */
  scene: string;
  /** Life today. */
  without: string;
  /** Life with it — quieter, not louder. */
  with: string;
}

/** One module's copy — homepage scene + its own detail page. Keyed by Extension.id. */
export interface ModuleCopy {
  /** The human, emotional name. Leads everywhere a person reads. */
  plain: string;
  /**
   * The product name as the app's space menu shows it ("Sneat Calendar").
   *
   * Translating this is a trap: it's a wayfinding label, not prose. If the
   * app's menu says "Sneat Calendar" in English to a Russian-speaking user —
   * and today it does, the app isn't localised yet — then a Russian landing
   * promising "Календарь Sneat" sends them hunting for a menu item that does
   * not exist. Keep these in the language the app actually renders until the
   * app itself is localised.
   */
  name: string;
  /** One-line emotional promise. */
  lead: string;
  /** The everyday pain, in the reader's own words. Detail page only. */
  problem: string;
  /**
   * Every scene this module tells, in the same order as `stories` in
   * data/extensions.ts — the detail page renders all of them, the homepage
   * renders [0]. Emoji are not repeated here; they come from the data.
   */
  stories: StoryCopy[];
  /**
   * Why this module is better beside another, keyed by the OTHER module's id.
   * Written as a person would feel it — never "X depends on Y". An engineering
   * dependency is not a connection.
   */
  connections: Record<string, string>;
  /** What stops happening. Never an invented figure. */
  saves: { time: string; money?: string };
  seoTitle: string;
  seoDescription: string;
  /** Alt for the module's OWN photo — module strip, spine card, detail page. */
  photoAlt: string;
  /**
   * Alt for the homepage scene photo, which for most modules is a DIFFERENT
   * photograph from `photoAlt` (e.g. calendar's scene is a birthday cake; its
   * own photo is a kitchen whiteboard). The homepage used to pass photoAlt for
   * both, so two scene images were announced as pictures they are not. Only
   * the three modules with a homepage scene need this.
   */
  sceneAlt?: string;
}

export interface Copy {
  /** Hero + shared CTA furniture (English source: config.ts). */
  site: {
    headline: string;
    tagline: string;
    /** Visible lede and JSON-LD. May be longer than a search snippet. */
    description: string;
    /** `<meta name="description">`. 120–160 characters. */
    metaDescription: string;
    /** Header button. */
    navCta: string;
    /**
     * Header button on narrow screens (≤430px). Required, not optional.
     *
     * English's "Open the app" is unusually short; «Открыть приложение» is half
     * again as long and overflowed the header at 320 and 360px — 360 being a
     * very common phone. Every locale after this one (de, es, pt-br…) will also
     * be longer than the English, so the header can't be tuned per language: it
     * asks each locale for a short form and swaps at the breakpoint.
     *
     * Keep the verb, drop the object: "Open" / «Открыть».
     */
    navCtaShort: string;
    /** Primary in-page CTA. */
    cta: string;
    /** The price line under the CTA: trial, then the plans. Keep it exact. */
    ctaNote: string;
    /** Under the hero: the people in the illustrations are invented (vision §3.7). */
    picturesNote: string;
    /** Hero nudge for the lifetime deal, linked to it on the pricing page. No live count: nothing tracks it. */
    lifetimeNote: string;
  };

  nav: { label: string; href: string }[];

  /** Trust device. Must always tell the truth — see STATUS_NOTE. */
  statusLabel: Record<ExtensionStatus, string>;

  modules: Record<string, ModuleCopy>;

  /** The before/after labels on the module pages. */
  scenes: { todayLabel: string; withLabel: string };
  /** Badge on the two pieces everything else hangs off. */
  spine: { badge: string };

  /**
   * The homepage, in sneat.family's layout: a full-width
   * picture with the headline page over it, then large scenes with plain words
   * beside them. No eyebrows, emoji or cards. Every claim here must be true of
   * a live module; the connections between modules are still being built.
   */
  home: {
    hero: {
      time: string;
      title: string;
      lede: string;
      secondary: string;
      listTitle: string;
      list: string[];
      listFoot: string;
    };
    phone: {
      title: string;
      lead: string;
      /** aria-label on a drawn phone screen. */
      screenLabel: string;
      birthday: { title: string; text: string };
      machine: { title: string; text: string };
    };
    /** The app, or a chat with an AI assistant. Claims must match sneat.ai. */
    ways: {
      title: string;
      lead: string;
      app: { title: string; text: string };
      chat: { title: string; text: string };
      assistants: { name: string; text: string; href: string }[];
      more: string;
    };
    start: { title: string; steps: { title: string; text: string }[] };
    together: { title: string; lead: string };
    inside: {
      title: string;
      lead: string;
      live: string;
      soon: string;
      all: string;
    };
    privacy: { title: string; paras: string[]; link: string };
    end: { title: string; text: string };
  };

  /**
   * Words on the simplified phone screens laid over the homepage scenes. Only
   * what a live module really does may appear here (statuses in data/extensions.ts).
   */
  screens: {
    week: { bar: string; items: { when: string; what: string; who: string }[] };
    assets: { bar: string; items: { name: string; kind: string }[] };
  };

  cliInstall: {
    eyebrow: string;
    title: string;
    lead: string;
    agentTitle: string;
    agentLead: string;
    unixTitle: string;
    windowsTitle: string;
    homebrewTitle: string;
    homebrewLead: string;
    details: string;
    agentInstructions: string;
    copy: string;
    copied: string;
    trustBefore: string;
    trustScripts: string;
    trustBetween: string;
    trustReleases: string;
    trustAfter: string;
  };

  ctaBand: { heading: string; text: string };

  footer: {
    main: { title: string; links: { label: string; href: string }[] };
    /**
     * Title for the module column. Its links are generated from the module
     * data + `modules` above, so a new module never has to be added to a
     * footer list in N languages by hand.
     */
    piecesTitle: string;
    about: { title: string; links: { label: string; href: string }[] };
    copyright: string;
    /** Split so "Sneat ecosystem" can be a link without HTML in the copy. */
    ecosystem: { before: string; link: string; after: string };
  };

  /** Shared breadcrumb root — the wordmark, linking home. */
  breadcrumbHome: string;

  /** /{locale}/extensions/ — the graph, navigable. */
  extIndex: {
    seoTitle: string;
    seoDescription: string;
    heroAlt: string;
    breadcrumb: string;
    /**
     * A function, not a template string: English needs "Twelve pieces…"
     * (capitalised word), Russian needs «Двенадцать кусочков…» declined to
     * agree with its noun. Neither survives interpolating a shared helper —
     * data/extensions.ts's numberWord is English-only by construction.
     */
    title: (total: number) => string;
    lede: string;
    spine: { eyebrow: string; title: string; leadHtml: string };
    rest: { eyebrow: string; title: (n: number) => string; lead: string };
    /** Carries the live/total counts and must agree with them grammatically. */
    honest: (live: number, total: number) => string;
    honestLink: string;
  };

  /** /{locale}/extensions/<slug>/ — the per-module page. */
  extDetail: {
    breadcrumbInside: string;
    spineFlag: string;
    whyEyebrow: string;
    howEyebrow: string;
    howTitle: string;
    connections: {
      eyebrow: string;
      /**
       * English lowercases the module name mid-sentence ("What borrow & lend
       * connects to"). Russian can't — it needs the name set off in quotes,
       * unchanged. Hence a function per locale rather than a shared template.
       */
      title: (ownerPlain: string) => string;
      lead: string;
      /** Load-bearing: most of this wiring is designed, not shipped. */
      note: string;
      noteLink: string;
    };
    saves: { eyebrow: string; title: string; note: string };
    rest: { eyebrow: string; title: string };
    cta: {
      heading: (plain: string, status: ExtensionStatus) => string;
      text: (status: ExtensionStatus, live: number, total: number) => string;
    };
  };

  /**
   * /{locale}/privacy/ — the deal, not a disclosure.
   *
   * Named `privacyPage` because `privacy` above is already the homepage's
   * privacy SECTION. They are different copy for different surfaces; when both
   * were called `privacy` the later key silently won at runtime and the
   * homepage lost its section.
   */
  privacyPage: DealPageCopy;

  /**
   * /{locale}/terms/ — the same DealPageCopy shape, read in the other
   * direction: not "here's what we do with your data" but "here's what you're
   * agreeing to, and what we owe you back". Reusing the shape lets Terms.astro
   * and Privacy.astro be the same component with a different data key.
   *
   * CLAIMS DISCIPLINE applies here too, in EVERY language: state only what is
   * true of Sneat App today. The load-bearing lines — that we record money but
   * never move it (not a bank, not a payment service, not a party to a debt),
   * and the price (data/pricing.ts) — must read identically true in en
   * and ru. Keep legal statements to the approved copy.
   */
  termsPage: DealPageCopy;

  /** /{locale}/pricing/. Figures come from data/pricing.ts, never typed here. */
  pricingPage: {
    /** Under the plans heading: prices are VAT-inclusive. */
    vatNote: string;
    seoTitle: string;
    seoDescription: string;
    heroAlt: string;
    breadcrumb: string;
    title: string;
    lede: string;
    plansHeading: string;
    plans: {
      name: string;
      price: string;
      per: string;
      note: string;
      cta: string;
      /** Highlighted card and primary button. */
      featured?: boolean;
    }[];
    lifetime: {
      name: string;
      price: string;
      per: string;
      note: string;
      cta: string;
    };
    includedHeading: string;
    included: string[];
    questionsHeading: string;
    questions: { q: string; a: string }[];
  };

  /** The reserved-path 404. */
  notFound: {
    seoTitle: string;
    seoDescription: string;
    eyebrow: string;
    title: string;
    body: string;
    backHome: string;
    seeInside: string;
    or: string;
  };

  /** Language switcher a11y label. */
  langLabel: string;

  /**
   * Strings only assistive tech ever reads. They translate too: a Russian
   * screen-reader user hitting "Skip to content" and "Scroll left" is being
   * served an English page they can't see.
   */
  a11y: {
    skipToContent: string;
    /** aria-label on the header <nav>. */
    primaryNav: string;
    /** aria-label on the wordmark. */
    brandHome: string;
    /** Theme button label in each state; each names the next state. */
    theme: { auto: string; light: string; dark: string };
  };

  /** Alt text for the pictures the homepage owns (rather than a module). */
  photos: {
    hero: string;
    chaos: string;
    spineCalendar: string;
    spineContacts: string;
    dogWalk: string;
  };
}
