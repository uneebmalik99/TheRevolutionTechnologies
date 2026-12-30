export const SITE = {
  name: 'The Revolution Technologies',
  short: 'TRT',
  tagline: 'Technology that moves your business forward',
  description:
    'The Revolution Technologies designs and builds web platforms, mobile apps, AI solutions and custom software for businesses. Delivering digital solutions since 2015 from Rawalpindi, Pakistan.',
  email: 'aden@therevolutiontechnologies.tech',
  /** Addresses listed in the footer; `email` stays the main one. */
  footerEmails: ['aden@therevolutiontechnologies.tech', 'uneeb@therevolutiontechnologies.tech'],
  phones: [
    { label: '0349-076-4229', href: 'tel:+923490764229' },
  ],
  whatsapp: 'https://wa.me/923490764229',
  address: 'Office no 12, Aries Tower, Maryam Business Center, Murree Rd, Shamsabad, Rawalpindi, Pakistan',
  founded: 2015,
  social: [
    { label: 'Facebook', href: 'https://www.facebook.com/TheRevolutionTechnologies', icon: 'facebook' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/therevolutiontechnologies/', icon: 'linkedin' },
    { label: 'WhatsApp', href: 'https://wa.me/923490764229', icon: 'whatsapp' },
  ],
} as const;

/** One source of truth for every figure shown on the site. Figures are company claims carried over from the previous site; confirm before publishing. */
export const STATS = [
  { value: '150+', label: 'Projects delivered' },
  { value: '20+', label: 'Countries served' },
  { value: `${new Date().getFullYear() - SITE.founded}+`, label: 'Years in business' },
] as const;

export const NAV = [
  { href: '/portfolio/', label: 'Portfolio' },
  { href: '/company/', label: 'Company' },
  { href: '/team/', label: 'Team' },
  { href: '/careers/', label: 'Careers' },
  { href: '/faq/', label: 'FAQ' },
] as const;

