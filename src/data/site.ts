/** Nav and footer structure. Kept as data so pages never hard-code links. */
import { SITE } from '../config';
import { extensions } from './extensions';

export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

export const primaryNav: NavLink[] = [
  { label: "What's inside", href: '/en/extensions/' },
  { label: 'How it fits together', href: '/#together' },
  { label: "What's real today", href: '/#status' },
  // Privacy earns a nav slot, not just a footer link: this app asks for the
  // details of someone's whole life, so "can I trust you with it" is a primary
  // question, not fine print.
  { label: 'Privacy', href: '/en/privacy/' },
];

export interface FooterGroup {
  title: string;
  links: NavLink[];
}

export const footerGroups: FooterGroup[] = [
  {
    title: 'Sneat App',
    links: [
      { label: "What's inside", href: '/en/extensions/' },
      { label: 'How it fits together', href: '/#together' },
      { label: "What's real today", href: '/#status' },
      { label: 'Privacy', href: '/en/privacy/' },
    ],
  },
  {
    // Human names, not product names — a footer is for finding, not branding.
    title: 'The pieces',
    links: extensions.map((e) => ({
      label: `${e.emoji} ${e.plain}`,
      href: `/en/extensions/${e.slug}/`,
    })),
  },
  {
    title: 'About',
    links: [
      { label: 'The origin story', href: SITE.originStoryUrl, external: true },
      { label: 'Sneat Co.', href: SITE.companyUrl, external: true },
    ],
  },
];
