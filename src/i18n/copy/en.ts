/**
 * English homepage copy — the base locale.
 *
 * Module strings are DERIVED from data/extensions.ts rather than restated here.
 * That file remains the single source of truth for English (the extension
 * detail pages read it directly), so this module cannot drift from it. Only the prose that lived
 * inline in pages/index.astro — and had no other home — is written out below.
 *
 * The rules that shaped every string here, because they erode one edit at a
 * time (full versions in data/extensions.ts and the vision doc):
 *
 *  - Sell the scene, never the feature. If a line would fit on a competitor's
 *    feature grid, it is wrong.
 *  - Every section must produce relief, recognition or trust. A section that
 *    only produces comprehension — "now I understand the feature" — has failed.
 *  - `plain` leads, `name` follows. Codenames stay out of anything a person reads.
 *  - Never bare "Sneat" as a noun: "Sneat App". As a modifier it's fine —
 *    "your Sneat space", "the Sneat ecosystem".
 */
import { SITE } from '../../config';
import { PRICING, YEARLY_SAVING_PCT, changedOnText } from '../../data/pricing';
import { STATUS_LABEL, counts, numberWord } from '../../data/extensions';
import type { Copy } from './types';
import { modulesEn } from './modules.en';

/** "twelve" → "Twelve". English-only concern; see extIndex.title in ./types.ts. */
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export const en: Copy = {
  site: {
    headline: SITE.headline,
    tagline: SITE.tagline,
    description: SITE.description,
    metaDescription: SITE.metaDescription,
    navCta: SITE.navCta,
    navCtaShort: 'Open',
    cta: SITE.cta,
    ctaNote: SITE.ctaNote,
    picturesNote:
      'The people in these pictures are made up. The Tuesdays aren’t.',
    lifetimeNote: `Or €${PRICING.lifetime} once, for good: first ${PRICING.lifetimeCap} families only`,
  },

  nav: [
    { label: "What's inside", href: '/en/extensions/' },
    { label: 'How it fits together', href: '/#together' },
    { label: "What's real today", href: '/#status' },
    // Privacy earns a nav slot, not just a footer link: this app asks for the
    // details of someone's whole life, so "can I trust you with it" is a
    // primary question, not fine print.
    { label: 'Privacy', href: '/en/privacy/' },
    { label: 'Pricing', href: '/en/pricing/' },
  ],

  statusLabel: STATUS_LABEL,

  modules: modulesEn,

  scenes: { todayLabel: 'Today', withLabel: 'With Sneat App' },
  spine: { badge: 'The spine' },

  home: {
    hero: {
      time: 'Tuesday, 11:20am',
      title: 'You’re not disorganised. Your life is just full.',
      lede: 'Sneat App keeps track of the people, plans, money and things you juggle every day, so the small stuff stops needing you.',
      secondary: 'See what’s inside',
      listTitle: 'Still in your head today',
      list: [
        'Anna’s birthday is Thursday',
        'Car insurance renews in three weeks',
        'Is the washing machine still under warranty?',
        'Sam owes you for the gig tickets',
        'Milk, unless someone’s already got it',
      ],
      listFoot: 'Sneat App gives all of it one place to live.',
    },
    phone: {
      title: 'On your phone, not on your mind',
      lead: 'Two things it can hold for you today. Screens are simplified for the pictures.',
      screenLabel: 'Example Sneat App screen, simplified',
      birthday: {
        title: 'The birthday you nearly missed',
        text: 'Your sister’s birthday is Thursday. You have known this for thirty-one years. This time you saw it on Sunday, while you could still do something about it.',
      },
      machine: {
        title: 'The washing machine',
        text: 'It dies on a Sunday. It was always going to be a Sunday. The receipt has been saved with the machine since the day it arrived, so ten seconds later you know if it’s covered.',
      },
    },
    ways: {
      title: 'Have it your way',
      lead: 'An app when you want to see everything. A chat when you’re on the go. The same lists and the same calendar either way.',
      app: {
        title: 'The app, with everything in its place',
        text: 'Lists, calendar, contacts and the rest each have their own screen. Open it when you want to look, plan or tidy up.',
      },
      chat: {
        title: 'A chat with your own AI assistant',
        text: 'Ask what’s on this week, or say you’re out of milk. No screens to find your way around.',
      },
      assistants: [
        {
          name: 'Telegram',
          text: 'Message @SneatBot from anywhere. Open now.',
          href: 'https://t.me/SneatBot',
        },
        {
          name: 'ChatGPT',
          text: 'You choose what it may see and change. A preview for Business, Enterprise and Edu.',
          href: '/en/chatgpt/',
        },
        {
          name: 'Claude',
          text: 'Claude Desktop and Claude Code, on your computer. In beta.',
          href: 'https://github.com/sneat-co/sneat-cli#connect-an-ai-assistant',
        },
      ],
      more: 'More about Sneat AI',
    },
    start: {
      title: 'Start with one thing',
      steps: [
        {
          title: 'Pick one annoyance',
          text: 'A list, a debt, a drawer full of receipts.',
        },
        {
          title: 'Put it in and share it',
          text: 'You choose who sees it. Nobody else does.',
        },
        {
          title: 'Add the next when you’re ready',
          text: 'Each piece is worth it by itself.',
        },
      ],
    },
    together: {
      title: 'It all comes back to people and dates',
      lead: 'A debt is a person and a date. A gathering is people and a date. So these two sit underneath everything else.',
    },
    inside: {
      title: 'What goes in it',
      lead: `${cap(counts.liveWord)} of the ${counts.totalWord} pieces are open today. They mostly don’t talk to each other yet. That’s the part we’re building now.`,
      live: 'In Sneat App today',
      soon: 'Not open yet',
      all: 'See what each one does',
    },
    privacy: {
      title: 'You pay for it, so you’re the customer',
      paras: [
        'We sell the app, not your data. There are no ads and there’s no feed.',
        'You choose who sees what. You can export it, delete it and walk away.',
      ],
      link: 'The whole deal, in plain English',
    },
    end: {
      title: 'Let the small stuff go',
      text: 'Pick the one bit of your life that annoys you most and start there.',
    },
  },

  screens: {
    week: {
      bar: 'This week',
      items: [
        { when: 'Thu', what: 'Anna’s birthday', who: 'Your sister' },
        { when: 'Fri 19:00', what: 'Dinner at Sam’s', who: 'You and Jo' },
        { when: 'Sat 10:00', what: 'Swimming', who: 'You' },
      ],
    },
    assets: {
      bar: 'Assets',
      items: [
        { name: 'Washing machine', kind: 'Appliance' },
        { name: 'Car', kind: 'Vehicle' },
        { name: 'Boiler', kind: 'Appliance' },
      ],
    },
  },

  cliInstall: {
    eyebrow: 'CLI for geeks & developers',
    title: 'Install Sneat CLI — directly or with your agent.',
    lead: 'No Go toolchain required. The direct installers select the right release and verify its SHA-256 checksum before replacing the CLI.',
    agentTitle: 'Give this to your AI agent',
    agentLead:
      'It will inspect what is already installed, ask which installation method you authorize, then install or update and verify the result.',
    unixTitle: 'macOS or Linux',
    windowsTitle: 'Windows PowerShell (amd64)',
    homebrewTitle: 'Homebrew (macOS)',
    homebrewLead:
      'For macOS when you prefer package-manager ownership and future upgrades through Homebrew.',
    details: 'See every installation option →',
    agentInstructions: 'Read the agent instructions →',
    copy: 'Copy',
    copied: 'Copied',
    trustBefore: 'These shortcuts run the installer served by ',
    trustScripts: 'sneat.app',
    trustBetween:
      '. You can inspect both scripts first. Release archives are checked against the official ',
    trustReleases: 'GitHub release checksums',
    trustAfter: '.',
  },

  ctaBand: {
    heading: 'Start with one thing.',
    text: 'Pick the one bit of your life that annoys you most and let it go first. It gets better the more of your life it touches — but it has to be worth it on day one, or none of the rest matters.',
  },

  footer: {
    main: {
      title: 'Sneat App',
      links: [
        { label: 'ChatGPT', href: '/en/chatgpt/' },
        { label: "What's inside", href: '/en/extensions/' },
        { label: 'How it fits together', href: '/#together' },
        { label: "What's real today", href: '/#status' },
        { label: 'Privacy', href: '/en/privacy/' },
        { label: 'Pricing', href: '/en/pricing/' },
        { label: 'Terms', href: '/en/terms/' },
      ],
    },
    // Human names, not product names — a footer is for finding, not branding.
    piecesTitle: 'The pieces',
    about: {
      title: 'About',
      links: [
        { label: 'The origin story', href: SITE.originStoryUrl },
        { label: 'Install the CLI', href: '/en/install/' },
        { label: 'Tech stack', href: '/en/about/tech-stack/' },
        { label: 'Sneat Co.', href: SITE.companyUrl },
      ],
    },
    copyright: 'Sneat Co.',
    ecosystem: { before: 'Part of the ', link: 'Sneat ecosystem', after: '.' },
  },

  breadcrumbHome: SITE.name,

  extIndex: {
    seoTitle: "What's inside Sneat App — the pieces, and how they fit",
    seoDescription:
      'The pieces of everyday life: the people who matter, when things happen, where the money goes, who owes who, and the rest. Each useful alone. Better together.',
    heroAlt:
      'Overhead view of friends gathered around a wooden table covered with shared food',
    breadcrumb: "What's inside",
    title: (total) => `${cap(numberWord(total))} pieces of an ordinary life.`,
    lede: "Each one fixes something small and annoying on its own. Put two together and they start covering for each other — that's the bit that compounds.",
    spine: {
      eyebrow: 'Start here',
      title: 'Two of them hold up all the others.',
      leadHtml:
        '<strong>The people in your life</strong> and <strong>when things happen</strong>. Almost everything you actually want is one of those two wearing a different hat — a debt is a person and a date; a gathering is people and a date; a warranty is a thing and a date.',
    },
    rest: {
      eyebrow: 'And then',
      title: (n) => `${n} things that hang off them.`,
      lead: 'Pick the one that annoys you most today. The rest will still be here when you want them.',
    },
    honest: (live, total) =>
      `${live} of the ${total} are open and usable today. The rest are designed and specified, with no code behind them yet — we label them that way on purpose.`,
    honestLink: "What's real today →",
  },

  extDetail: {
    breadcrumbInside: "What's inside",
    spineFlag: '· part of the spine',
    whyEyebrow: 'Why this exists',
    howEyebrow: 'How it actually goes',
    howTitle: "You've had this exact afternoon.",
    connections: {
      eyebrow: 'Better next to',
      title: (ownerPlain) => `What ${ownerPlain.toLowerCase()} connects to`,
      lead: 'Useful on its own. Quietly better beside these — not because they share a database, but because of what stops being your job.',
      note: "🚧 Honestly: most of this wiring is the part we're still building. The pieces are real and usable today — them talking to each other is what we're working on now.",
      noteLink: "What's real today →",
    },
    saves: {
      eyebrow: 'What stops happening',
      title: 'The bit you get back.',
      note: "No figures, because we'd be inventing them. Just the leaks that close.",
    },
    rest: { eyebrow: 'The rest of it', title: 'Everything else in Sneat App' },
    cta: {
      heading: (plain, status) =>
        status === 'live'
          ? `${plain} is ready when you are.`
          : `${plain} isn't built yet — but the rest is.`,
      text: (status, live, total) =>
        status === 'live'
          ? 'Start with this one thing. Add the rest of your life to it whenever you feel like it.'
          : `This one is still a design, and we won't pretend otherwise. ${cap(numberWord(live))} of the ${numberWord(total)} pieces are open today — start with one of those, and this will be waiting when it's real.`,
    },
  },

  privacyPage: {
    seoTitle: 'Privacy — Sneat App',
    seoDescription:
      "You're handing an app the details of your life. The deal, in plain English: what you commit to, and what Sneat App will never do.",
    heroAlt:
      'At her front door, a woman hands her spare key to an older neighbour she trusts, a cat watching from the doormat',
    breadcrumb: 'Privacy',
    title: "You're handing us the details of your life. Here's the deal.",
    lede: "Not small print. What you're actually committing to, what we'll never do, and honest answers to the things people really ask — including the awkward ones.",
    short: {
      eyebrow: 'The short version',
      title: 'Four promises, in plain English.',
      lead: 'If you read nothing else on this page, read these. Everything below is just us showing our working.',
    },
    promises: [
      {
        emoji: '🔒',
        title: "It's your space, not a feed",
        text: 'Nothing you put in is published, suggested to anyone, or shown to another human because an algorithm thought it might do numbers. There is no feed. There is nobody to perform for.',
      },
      {
        emoji: '🚫',
        title: "We don't sell it. Ever.",
        text: 'Your life is not inventory. We do not sell your data, we do not hand it to advertisers, and there are no advertising signals anywhere on this site or in the app.',
      },
      {
        emoji: '🎚️',
        title: 'You choose who sees what',
        text: "Sharing is off until you turn it on, and it's per person and per thing. Living with someone doesn't mean they see everything — that's a decision, and it stays yours.",
      },
      {
        emoji: '📦',
        title: 'You can take it and leave',
        text: "Export it, delete it, walk away. A life's worth of small facts is exactly the sort of thing you should never be locked out of, or into.",
      },
    ],
    exchange: {
      eyebrow: 'The exchange',
      title: 'What you give, and what you get for it.',
      lead: "Every app that helps you wants something. Most of them are vague about it. Here it is as a trade, because that's what it is.",
      giveHeading: '🫴 You give',
      give: [
        'The people in your life, and how you know them.',
        'The things you own, and what they cost.',
        'Money owed between you and people you trust.',
        "What's happening, and when.",
      ],
      giveNote:
        "That's a lot. It's more than most apps ask for, and it's the only way any of the useful parts work.",
      getHeading: '🎁 You get',
      get: [
        'The small stuff stops needing you to remember it.',
        'Things you were doing anyway start paying you back.',
        'Nobody has to be the one who nags.',
        'Fewer quiet leaks of money and time.',
      ],
      getNote:
        "And you pay for it with money, at a price you see up front — not later with something you didn't read.",
      neverLabel: 'What we never do:',
      never:
        "sell it · show it to anyone you didn't choose · post on your behalf · advertise at you · lock you in · change your records without asking",
    },
    answers: {
      eyebrow: 'Straight answers',
      title: "The questions you're actually asking.",
      lead: 'Including the ones a privacy page usually answers by not mentioning them.',
    },
    questions: [
      {
        q: 'So you can see all my stuff?',
        a: "In principle, the way your bank can see your transactions: it's on our servers, and a small number of people could technically reach it. We don't read it, we don't mine it, and it isn't sold or shared. We're not going to tell you it's mathematically impossible for us to look — that would be a nicer sentence than it is a true one.",
      },
      {
        q: 'Can my partner see everything if we share a space?',
        a: 'Only what you put in that shared space. A shared space is a room you both walk into — not a window into your whole account. You can keep a private space alongside it, and most people do.',
      },
      {
        q: 'Does the AI read my documents?',
        a: "It reads what you hand it — a receipt you're adding, a document you're filing — to save you typing. It works on your own data, it suggests rather than acts, and it never changes a record without you saying yes. It isn't used to train a model that other people benefit from.",
      },
      {
        q: 'What happens if I stop using it?',
        a: 'Your data stays yours and you can export or delete it whenever. We are not going to hold your own address book hostage to get you back.',
      },
      {
        q: 'What if you go under?',
        a: "Fair question, and we're too small to pretend it's unthinkable. That's a large part of why export exists and why we're saying so on this page rather than in a clause. The thing that would make this app worth using is the thing that would make losing it awful — we know that, and we'd rather you knew we knew.",
      },
      {
        q: 'Are you tracking me on this website?',
        a: "We count page views to learn which pages are useful. In the EU, EEA and UK nothing is measured until you accept the banner — analytics is switched off by default there. Google Signals and ad personalisation are off everywhere, so it can't be used to advertise at you.",
      },
    ],
    account: {
      title: 'Your account, and the rest of the ecosystem',
      bodyHtml: `Your account comes from Sneat Co. — the same identity used across the Sneat ecosystem, so there's no separate password here to lose. Sneat App also connects to sibling products across the wider <a href="${SITE.productsUrl}">Sneat platform</a>. Data moves between them only inside your own spaces, and only when you ask.`,
    },
    contact: {
      title: 'Asking us things',
      bodyHtml: `Sneat App is operated by Sneat Co. For privacy questions, or to have your data removed, get in touch via <a href="${SITE.companyUrl}">sneat.co</a>.`,
    },
    fineprint:
      "This is the plain-English version, and it's written to be read rather than to be defensible. It describes how Sneat App actually works today — where something is a promise rather than a finished mechanism, we've said so on this page rather than let you assume. If you need the formal detail, ask us and we'll give you a straight answer.",
  },

  pricingPage: {
    vatNote: 'All prices include VAT.',
    seoTitle: `Pricing — €${PRICING.monthly} a month or €${PRICING.yearly} a year per family | Sneat App`,
    seoDescription: `${PRICING.trialDays} days free, then €${PRICING.monthly} a month or €${PRICING.yearly} a year per family. Or €${PRICING.lifetime} once with the early adopter lifetime deal. Prices include VAT.`,
    heroAlt:
      'Two flatmates at a kitchen table sorting out the household together, one with a laptop, one with a pen and a paper list, both laughing',
    breadcrumb: 'Pricing',
    title: 'One price for the whole family.',
    lede: `Try everything free for ${PRICING.trialDays} days. Then pay monthly or yearly — one plan covers everyone in your family space, whether that's just you or ten people.`,
    plansHeading: 'Choose how to pay',
    plans: [
      {
        name: 'Monthly',
        price: `€${PRICING.monthly}`,
        per: 'a month per family',
        note: `Pay month by month. Free for the first ${PRICING.trialDays} days.`,
        cta: 'Start your free trial',
      },
      {
        featured: true,
        name: 'Yearly',
        price: `€${PRICING.yearly}`,
        per: 'a year per family',
        note: `${YEARLY_SAVING_PCT}% less than paying monthly. Free for the first ${PRICING.trialDays} days.`,
        cta: 'Start your free trial',
      },
    ],
    lifetime: {
      name: 'Early adopter lifetime deal',
      price: `€${PRICING.lifetime}`,
      per: 'once per family',
      note: `Pay about two years, keep it for life. One payment instead of a monthly or yearly plan, for the first ${PRICING.lifetimeCap} early adopters only.`,
      cta: 'Get the lifetime deal',
    },
    includedHeading: "What's included",
    included: [
      'Every module marked live today, and early-access ones as they are',
      'Everyone in your family space, with sharing set person by person',
      'Your data, exportable and deletable whenever you want out',
    ],
    questionsHeading: 'Questions about price',
    questions: [
      {
        q: 'Is the price per person?',
        a: 'No. One plan covers your whole family space: you, your partner, children, grandparents and the people who help.',
      },
      {
        q: 'Is there a free plan?',
        a: `No. There is one plan, paid monthly, yearly or once with the lifetime deal, and a ${PRICING.trialDays}-day free trial so you can see whether it works for you first.`,
      },
      {
        q: 'How does the lifetime deal work?',
        a: `You pay €${PRICING.lifetime} once and keep the plan for as long as the app runs, with no monthly or yearly payments. It's open to the first ${PRICING.lifetimeCap} early adopters. It covers everything in the plan; a separately priced add-on in future would not be included.`,
      },
      {
        q: 'I signed up when it was free. What happens to me?',
        a: `The same price applies to everyone, including people who joined while we said the standard version would stay free. That promise has been replaced; the terms page says what changed and when.`,
      },
      {
        q: 'What about modules marked "Coming soon"?',
        a: "They aren't in the app yet, so you aren't paying for them.",
      },
    ],
  },

  termsPage: {
    seoTitle: 'Terms — Sneat App',
    seoDescription:
      'Letting an app this far into your life is an agreement. In plain English: what you sign up to, and what Sneat App owes you back.',
    heroAlt:
      'A man in an armchair by a sunny window, coffee in hand, calmly reading a single short page',
    breadcrumb: 'Terms',
    title: "You're agreeing to something. Here's what.",
    lede: "Not clauses to be defended in court. What you're actually signing up to by using Sneat App, what we owe you back, and straight answers to the awkward ones.",
    short: {
      eyebrow: 'The short version',
      title: 'Four things worth knowing before the rest.',
      lead: 'If you read nothing else on this page, read these. Everything below is just us showing our working.',
    },
    promises: [
      {
        emoji: '📒',
        title: "It remembers. It doesn't move money.",
        text: "Sneat App keeps the record — who owes who, what's due, what you own. It never moves money, holds it, or pays anyone. Settling up happens between you and the other person, however you already do it.",
      },
      {
        emoji: '🏷️',
        title: 'One plain price, shown before you pay.',
        text: `${PRICING.trialDays} days free, then €${PRICING.monthly} a month or €${PRICING.yearly} a year per family — or €${PRICING.lifetime} once with the early adopter lifetime deal, for the first ${PRICING.lifetimeCap}. Prices include VAT. You see the price before you're charged. Until ${changedOnText('en')} this page promised a free standard version; that promise has been replaced, for everyone.`,
      },
      {
        emoji: '🤝',
        title: 'The people in it are real people.',
        text: "Much of what you record is about other people. Treat their details with the care you'd want for your own — never use Sneat App to harass, pressure or track anyone. A reminder is a nudge between people who know each other, not a debt-collection tool.",
      },
      {
        emoji: '⚠️',
        title: 'It can be wrong.',
        text: "It's software, and software is sometimes down or mistaken. Keep your own record of anything that would genuinely hurt to lose, and don't lean on Sneat App as the only proof of something that matters.",
      },
    ],
    exchange: {
      eyebrow: 'The exchange',
      title: 'What we ask of you, and what we owe you.',
      lead: 'Terms are usually written for one side. Here are both.',
      giveHeading: '🫴 We ask that you',
      give: [
        "Keep your account yours — you're responsible for what happens under it.",
        'Record honestly, and only about people you have a reason to.',
        'Use it within the law, and leave the service standing for everyone else.',
        'Settle what you owe with the person you owe it to — not with us.',
      ],
      giveNote:
        "That's the whole of your side. None of it is unusual for an app you'd trust with this.",
      getHeading: '🎁 We owe you',
      get: [
        'Your data, exportable and deletable, whenever you want out.',
        'A plain price you see before you pay, with no hidden extras.',
        'A straight answer instead of a clause when you ask how something works.',
        "Fair notice — we'll flag a material change here, not swap the page quietly.",
      ],
      getNote:
        "And we'll say so on this page when something is still a promise rather than a finished mechanism.",
      neverLabel: 'What we never do:',
      never:
        'move or hold your money · act as a bank, lender or payment service · take a side in a debt between you and someone else · change your records without asking',
    },
    answers: {
      eyebrow: 'Straight answers',
      title: "The questions you'd actually ask.",
      lead: 'Including the ones a terms page usually answers by staying quiet.',
    },
    questions: [
      {
        q: 'Can I delete my account and take my stuff?',
        a: 'Yes, whenever. Export it, delete it, walk away — the same as the privacy page says. We are not going to hold your own records hostage to keep you.',
      },
      {
        q: 'Can you change these terms whenever you like?',
        a: "We can change them as Sneat App changes — but a material change gets flagged here, not slipped in. If you don't like where it goes, everything above about leaving with your data still holds.",
      },
      {
        q: 'What does it cost, and what happened to "free forever"?',
        a: `${PRICING.trialDays} days free, then €${PRICING.monthly} a month or €${PRICING.yearly} a year per family, or €${PRICING.lifetime} once for the first ${PRICING.lifetimeCap} early adopters, VAT included. Until ${changedOnText('en')} we promised the standard version would stay free forever. We've replaced that promise, and we're saying so here rather than changing the page quietly: the same price now applies to everyone, including people who joined before.`,
      },
      {
        q: 'Sneat App tracks money — are you a bank?',
        a: 'No. It records money — debts, balances, what you own — but never moves a penny of it. Not a bank, not a payment service, not a lender, and never a party to a debt between you and someone else. If that ever changes, this page changes before it does.',
      },
      {
        q: 'If the app gets something wrong, whose fault is it?',
        a: "The record reflects what you and the people in your spaces put in — we don't verify it, and it isn't proof of anything on its own. We work hard to keep it accurate, but it's provided as-is, so for anything that really matters, keep your own copy too.",
      },
      {
        q: 'What if you go under?',
        a: "Fair question, and we're too small to pretend it's unthinkable — the privacy page says the same. It's a large part of why export exists and why we're telling you here rather than burying it. The thing that makes Sneat App worth using is the thing that would make losing it hurt; we know that, and we'd rather you knew we knew.",
      },
    ],
    account: {
      title: 'Your account, and the rest of the ecosystem',
      bodyHtml: `Your account comes from Sneat Co. — the same identity used across the Sneat ecosystem, so the same terms of good behaviour apply wherever it takes you. Sneat App connects to sibling products across the wider <a href="${SITE.productsUrl}">Sneat platform</a>, and your data only moves between them inside your own spaces, when you ask.`,
    },
    contact: {
      title: 'Asking us things',
      bodyHtml: `Sneat App is operated by Sneat Co. Questions about these terms, or anything you're agreeing to, go to <a href="${SITE.companyUrl}">sneat.co</a> — a person will answer.`,
    },
    fineprint:
      "This is the plain-English version, written to be read rather than to be defensible. It describes Sneat App as it works today, and it deliberately carries no jurisdiction, governing-law or liability-cap clauses — those need a real lawyer, not a landing page, and we'd rather say so than dress up boilerplate as protection. Need the formal detail? Ask, and we'll give you a straight answer.",
  },

  notFound: {
    seoTitle: 'Not found — Sneat App',
    seoDescription: "That page isn't here.",
    eyebrow: '404',
    title: 'That one we genuinely lost.',
    body: "Which is a bit embarrassing for a site about not losing things. The page you asked for isn't here — it may have moved, or it may never have existed.",
    backHome: 'Back to the start',
    seeInside: "See what's inside",
    or: 'Or head straight for one of these:',
  },

  langLabel: 'Language',

  a11y: {
    skipToContent: 'Skip to content',
    primaryNav: 'Primary',
    brandHome: `${SITE.name} home`,
    theme: {
      auto: 'Theme: auto, follows your device. Switch to light.',
      light: 'Theme: light. Switch to dark.',
      dark: 'Theme: dark. Switch to auto.',
    },
  },

  photos: {
    hero: 'An ordinary Tuesday evening: a woman sits down at a small kitchen table with a mug of tea, the day’s post and her keys, a laundry basket on the chair behind her',
    chaos:
      'A young man on the phone at a cluttered desk: a laptop full of windows, sticky notes on the wall, a pile of opened letters and a toolbox on the floor',
    spineCalendar:
      'A couple in their hallway check the week on the wall planner before heading out, car keys and a birthday card in hand',
    spineContacts:
      'A backyard afternoon: a neighbour hands a jar of jam over the fence, friends laugh by the grill and a teenager waves',
    dogWalk:
      'A man walks his scruffy dog along a canal on a soft morning, smiling as he talks into his phone',
  },
};
