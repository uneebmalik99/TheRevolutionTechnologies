import catalogueJson from './catalogue.json';
/* Industry photos are from Unsplash (free for commercial use, no credit needed: unsplash.com/license). */
import ecommerce from '../assets/industries/ecommerce.jpg';
import logistics from '../assets/industries/logistics.jpg';
import healthcare from '../assets/industries/healthcare.jpg';
import hospitality from '../assets/industries/hospitality.jpg';
import fintech from '../assets/industries/fintech.jpg';
import software from '../assets/industries/software.jpg';

export interface Item { name: string; desc: string }
export interface Sub { title: string; items: Item[] }
export interface Category { title: string; subs: Sub[] }
export const catalogue = catalogueJson as Category[];

const slugify = (s: string) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
export const anchor = slugify;

export const totalServices = catalogue.reduce((n, c) => n + c.subs.reduce((m, s) => m + s.items.length, 0), 0);

const sub = (cat: string, title: string): Sub => {
  const s = catalogue.find((c) => c.title === cat)?.subs.find((x) => x.title === title);
  if (!s) throw new Error(`Missing sub-category "${title}" in "${cat}" (catalogue.json out of sync)`);
  return s;
};
const cat = (title: string): Sub[] => {
  const c = catalogue.find((x) => x.title === title);
  if (!c) throw new Error(`Missing category "${title}"`);
  return c.subs;
};
const pick = (cat_: string, subTitle: string, names: string[]): Item[] => {
  const s = sub(cat_, subTitle);
  return names.map((n) => {
    const it = s.items.find((i) => i.name === n);
    if (!it) throw new Error(`Missing service "${n}"`);
    return it;
  });
};

export interface Pillar {
  slug: string; title: string; icon: string; headline: string; intro: string; groups: Sub[];
}

/**
 * Headline service pillars. Every pillar is assembled from the services catalogue
 * (catalogue.json, from the company's category tree), so nothing is written twice.
 */
export const pillars: Pillar[] = [
  { slug: 'lms-campus-crm', title: 'LMS, Campus & CRM', icon: 'graduation',
    headline: 'Systems for colleges, universities and growing teams',
    intro: 'Learning management systems for courses and exams, campus management for colleges and universities, and CRMs that keep every enquiry and follow-up in one place.',
    groups: cat('LMS, Campus & CRM Systems') },
  { slug: 'development', title: 'Development', icon: 'code',
    headline: 'Web, mobile, AI and SaaS products',
    intro: 'Full-stack web applications, mobile apps, CMS websites, AI features and SaaS products, from MVP to full product.',
    groups: [...cat('Website Development'), ...cat('App Development'), sub('AI & Automation', 'AI Agents & Industry Systems')] },
  { slug: 'customer-support', title: 'Customer Support', icon: 'headset',
    headline: 'Support teams and call handling, in your name',
    intro: 'Dedicated support agents, phone answering, cold calling, dispatch and live-chat teams that follow your scripts, tools and hours.',
    groups: cat('Customer Support & Cold Calling') },
  { slug: 'social-media-marketing', title: 'Social Media & SEO', icon: 'share',
    headline: 'Social media marketing, from start to SEO',
    intro: 'Brand and design, social media and video content, then search visibility, local SEO, AI search and reviews, so you are found and chosen.',
    groups: [...cat('Digital Marketing & Creative'), ...cat('SEO & Search Visibility')] },
  { slug: 'automation', title: 'Automation & AI', icon: 'cpu',
    headline: 'Automation for every part of the business',
    intro: 'AI receptionists, chatbots and voice agents, n8n workflows, CRM, inbox and document automation, plus audits that tell you what to automate first.',
    groups: cat('AI & Automation') },
  { slug: 'ecommerce', title: 'E-commerce', icon: 'bag',
    headline: 'Stores, operations, support and growth',
    intro: 'Build the store, run the operations, answer customers and recover lost carts, across Shopify, Amazon, TikTok Shop, Shopee and Lazada.',
    groups: [
      { title: 'Store & website', items: pick('Website Development', 'Business Websites', ['E-commerce Websites']) },
      { title: 'Operations & automation', items: [...pick('Back Office & Specialist Services', 'E-commerce Operations', ['E-commerce Store Operations', 'Cart Recovery Campaigns']), ...pick('AI & Automation', 'Business Automation', ['E-commerce Automation'])] },
      { title: 'Customer service & chat', items: [...pick('Customer Support & Cold Calling', 'Customer Support', ['E-commerce Customer Service']), ...pick('Customer Support & Cold Calling', 'Live Chat Support', ['TikTok Shop Live Chat Support', 'Shopee & Lazada Chat Support'])] },
    ] },
  { slug: 'lead-generation', title: 'Leads & Outreach', icon: 'target',
    headline: 'Qualified leads and booked meetings',
    intro: 'Verified lead lists, data hygiene, cold email, LinkedIn, WhatsApp and appointment setting that turn prospects into conversations.',
    groups: [...cat('Lead Generation'), ...cat('Outreach & Appointment Setting')] },
  { slug: 'back-office', title: 'Back Office & Specialist', icon: 'briefcase',
    headline: 'Admin, finance and specialist support',
    intro: 'Bookkeeping, virtual assistants, data entry, estimation and vertical support for real estate, healthcare admin, legal, education and more.',
    groups: cat('Back Office & Specialist Services') },
];

export const featuredPillars = pillars.slice(0, 6);
export const countItems = (p: Pillar) => p.groups.reduce((n, g) => n + g.items.length, 0);

export const process = [
  { step: '01', title: 'Discovery', text: 'We understand your goals, audience and requirements.' },
  { step: '02', title: 'Strategy', text: 'We create a detailed roadmap and technical architecture.' },
  { step: '03', title: 'Delivery', text: 'We build and run your solution in short, transparent sprints.' },
  { step: '04', title: 'Launch & support', text: 'We deploy and provide ongoing maintenance.' },
];

export const industries = [
  { icon: 'bag', image: ecommerce, alt: 'Clothes hanging on racks in a shop', title: 'E-commerce & retail', text: 'Storefronts, inventory, chat support and abandoned-cart recovery.' },
  { icon: 'truck', image: logistics, alt: 'Stacked shipping containers and cranes at a port', title: 'Logistics & shipping', text: 'Dispatch, fleet tracking, route planning and customer portals.' },
  { icon: 'heart', image: healthcare, alt: 'Hands typing on a laptop next to a stethoscope', title: 'Healthcare', text: 'Patient portals, scheduling, reactivation and admin support.' },
  { icon: 'building', image: hospitality, alt: 'Hotel reception under a gold chandelier', title: 'Hospitality & travel', text: 'Booking systems, guest messaging and front-desk cover.' },
  { icon: 'wallet', image: fintech, alt: 'A phone held to a card terminal to pay', title: 'Fintech', text: 'Payments, onboarding and dashboards engineered for trust.' },
  { icon: 'settings', image: software, alt: 'People working at computers in an office in the evening', title: 'Software offices', text: 'Outbound and delivery capacity under your own brand.' },
];

