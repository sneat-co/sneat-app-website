/**
 * Sneat App price: one plan per family, monthly or yearly after a free trial,
 * no free plan, and an early adopter lifetime deal. sneat.family shows the same
 * figures; change both together.
 */
export const PRICING = {
  currency: 'EUR',
  monthly: 11,
  yearly: 99,
  trialDays: 30,
  lifetime: 242,
  lifetimeCap: 500,
  /** The day the free-forever promise was replaced, for the terms page notice. */
  changedOn: '2026-12-10',
} as const;

/** Yearly saving against twelve monthly payments, in whole percent (25). */
export const YEARLY_SAVING_PCT = Math.round(
  (1 - PRICING.yearly / (PRICING.monthly * 12)) * 100,
);

/** The date the free-forever promise ended, written out for a locale. */
export const changedOnText = (locale: 'en' | 'ru') =>
  new Intl.DateTimeFormat(locale === 'ru' ? 'ru-RU' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
    .format(new Date(PRICING.changedOn))
    // ru-RU appends an abbreviated "г." — wrong register inside a sentence.
    .replace(/\s?г\.$/, '\u00a0года');

/** schema.org Offer list for the homepage JSON-LD, with the page's own plan names. */
export const offersLd = (
  url: string,
  names: [monthly: string, yearly: string, lifetime: string],
) =>
  [PRICING.monthly, PRICING.yearly, PRICING.lifetime].map((price, i) => ({
    '@type': 'Offer',
    name: names[i],
    price: String(price),
    priceCurrency: PRICING.currency,
    // Prices are VAT-inclusive.
    priceSpecification: {
      '@type': 'PriceSpecification',
      price: String(price),
      priceCurrency: PRICING.currency,
      valueAddedTaxIncluded: true,
    },
    url,
  }));
