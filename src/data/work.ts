import type { ImageMetadata } from 'astro';
import americanShipping from '../assets/work/american-shipping.webp';
import olfat from '../assets/work/olfat-shipping.webp';
import envoyLuxury from '../assets/work/envoy-luxury.webp';
import gigaaa from '../assets/work/gigaaa.webp';
import playdateA from '../assets/work/playdate-a.webp';
import strongWomen from '../assets/work/strong-women.webp';
import mesob from '../assets/partners/mesob.jpg';
import afg from '../assets/partners/afg.webp';
import line3 from '../assets/partners/3line.webp';
import workflow from '../assets/work/automation-workflow.webp';

/** Source: the company's portfolio document and media folder (4 Dec 2026). Admin/login portals are intentionally not linked. */
export const platforms = ['Web', 'iOS', 'Android'] as const;
export type Platform = (typeof platforms)[number];

export interface Video { src: string; poster: string }
export interface Project {
  slug: string; title: string; platforms: Platform[];
  links: { label: string; href: string }[];
  description?: string; image?: ImageMetadata; imageAlt?: string; logo?: boolean; video?: Video;
  /** 'contain' shows the whole picture (diagrams, portrait artwork) instead of filling and cropping the card frame. */
  fit?: 'contain';
  /** Extra portfolio categories. Web and mobile come from `platforms` (Web → web apps, iOS or Android → mobile apps). */
  also?: Category[];
  /** Tools or labels shown as chips beside the platforms, for example 'n8n'. */
  tags?: string[];
  /** Path of a drawing in public/ shown when there is no real picture yet. */
  preview?: string;
  /** Placeholder entry: its card is labelled "Sample preview" and it is left out of the project count. */
  sample?: boolean;
}

/** Portfolio categories in display order. Each gets its own slider; empty ones are hidden. To add one, add it here, add its id to `Category`, and tag projects with `also`. */
export type Category = 'web' | 'mobile' | 'systems' | 'automation';
export const categories: { id: Category; title: string; text: string; icon: string }[] = [
  { id: 'web', title: 'Web apps', text: 'Booking, finance, shipping and e-commerce platforms, portals and business websites.', icon: 'code' },
  { id: 'mobile', title: 'Mobile apps', text: 'iOS and Android apps on the App Store and Google Play, from logistics and commerce to AI assistants and communities.', icon: 'phone' },
  { id: 'systems', title: 'CMS, LMS & CRM', text: 'Systems to run your website content, online courses and customer relationships.', icon: 'layers' },
  { id: 'automation', title: 'Automation & AI', text: 'Workflows that connect business tools, and products with AI at their core.', icon: 'zap' },
];

const web = (href: string, label = 'Visit website') => ({ label, href });
const ios = (href: string) => ({ label: 'App Store', href });
const droid = (href: string) => ({ label: 'Google Play', href });
const vid = (n: string): Video => ({ src: `/media/${n}.mp4`, poster: `/media/${n}.jpg` });

export const projects: Project[] = [
  { slug: 'field', title: 'FIELD', platforms: ['Web'], tags: ['Mobile app', 'Machine app'], links: [], description: 'Our main product: a web portal, a mobile app and a machine app.' },
  { slug: 'envoy-hotel', title: 'Envoy Hotel', platforms: ['Web'], links: [web('https://envoyhotel.com/')],
    description: 'A hotel booking and management platform.', image: envoyLuxury, imageAlt: 'Envoy Hotel dashboard shown on a laptop and phone', video: vid('envoy-hotel') },
  { slug: 'meksova', title: 'Meksova', platforms: ['Web'], links: [web('https://meksova.com/')], description: 'A finance business platform with a customer portal.', video: vid('meksova') },
  { slug: 'mesob-store', title: 'Mesob Store', platforms: ['Web', 'iOS'], links: [web('https://mesobstore.com/'), ios('https://apps.apple.com/us/app/mesob-store/id1617565954')],
    description: 'An e-commerce platform with a companion iOS app.', image: mesob, imageAlt: 'Mesob Store logo', logo: true, video: vid('mesob-store') },
  { slug: 'gigaaa', title: 'GIGAAA AI Personal Assistant', platforms: ['iOS'], also: ['automation'], links: [ios('https://apps.apple.com/us/app/gigaaa-ai-personal-assistant/id1166854619')],
    description: 'An AI personal assistant app.', image: gigaaa, imageAlt: 'GIGAAA AI assistant workspace on a laptop and phone', video: vid('gigaaa-ai') },
  { slug: 'playdate', title: 'Playdate: Single Parent Dating', platforms: ['iOS', 'Android'], links: [ios('https://apps.apple.com/gb/app/playdate-single-parent-dating/id1543519091'), droid('https://play.google.com/store/apps/details?id=com.playdatedatingapp')],
    image: playdateA, imageAlt: 'Playdate app screens on phones' },
  { slug: 'strong-women-project', title: 'The Strong Women Project', platforms: ['iOS'], links: [ios('https://apps.apple.com/us/app/the-strong-women-project/id6781627275')],
    image: strongWomen, imageAlt: 'The Strong Women Project app screens', fit: 'contain' },
  { slug: 'nxt-flight', title: 'NXT Flight', platforms: ['Web'], links: [web('https://nxtflight.com/')], description: 'A travel and flight services platform.' },
  { slug: 'afg-shipping', title: 'AFG Shipping', platforms: ['Web', 'iOS'], links: [web('http://afgshipping.com/'), ios('https://apps.apple.com/in/app/afg-shipping/id6748060033')],
    description: 'A shipping and logistics solution on web and iOS.', image: afg, imageAlt: 'AFG Global Shipping logo', logo: true },
  { slug: '3-line-shipping', title: '3 Line Shipping', platforms: ['Web'], links: [web('https://www.3lineshipping.net/', 'Website'), web('https://threelineshipping.com/', 'Second site')],
    description: 'A shipping management platform.', image: line3, imageAlt: '3Line Shipping logo', logo: true },
  { slug: 'smile-union', title: 'Smile Union', platforms: ['Web'], links: [web('https://www.smileunion.eu/')], description: 'A business website.' },
  { slug: 'nrz-pakistan', title: 'NRZ Pakistan', platforms: ['Web'], links: [web('https://nrzpk.com/')] },
  { slug: 'mayfair-uk-immigration', title: 'Mayfair UK Immigration', platforms: ['Web'], links: [web('https://mayfairukimmigration.co.uk/')], description: 'An immigration and consultancy website.' },
  { slug: 'kreenex', title: 'Kreenex', platforms: ['iOS'], links: [ios('https://apps.apple.com/us/app/kreenex/id1528197105')] },
  { slug: 'culture-forward', title: 'Culture Forward', platforms: ['iOS'], links: [ios('https://apps.apple.com/us/app/culture-forward/id6478055792')] },
  { slug: 'itp', title: 'ITP', platforms: ['iOS'], links: [ios('https://apps.apple.com/us/app/itp/id1378157057')] },
  { slug: 'olfat-export', title: 'Olfat Export', platforms: ['iOS'], links: [ios('https://apps.apple.com/us/app/olfat-export/id6738284927')],
    description: 'Shipping management app with integrated payment processing and route optimization.', image: olfat, imageAlt: 'Olfat mobile app screens' },
  { slug: 'nextup-sports-ai', title: 'NextUp Sports AI', platforms: ['iOS'], also: ['automation'], links: [ios('https://apps.apple.com/us/app/nextup-sports-ai/id6612027434')] },
  { slug: 'galaxy-shipping', title: 'Galaxy Shipping', platforms: ['Android'], links: [droid('https://play.google.com/store/apps/details?id=com.galaxyshipping.app')] },
  { slug: 'american-shipping-and-towing', title: 'American Shipping & Towing', platforms: ['Android'], links: [droid('https://play.google.com/store/apps/details?id=com.americanshippingandtowing')],
    description: 'Mobile solution for logistics management with real-time tracking and automated workflows.', image: americanShipping, imageAlt: 'American Shipping and Towing mobile app screens' },
  { slug: 'a42-app', title: 'A42 App', platforms: ['Android'], links: [droid('https://play.google.com/store/apps/details?id=com.a42appen')] },
  { slug: 'hotel-guest-journey-automation', title: 'Hotel guest-journey automation', platforms: [], also: ['automation'], tags: ['n8n', 'Example workflow'], links: [],
    description: 'An n8n workflow that moves bookings, guest messages and reminders between hotel systems without manual copying.', image: workflow, imageAlt: 'n8n workflow diagram for a hotel guest journey', fit: 'contain' },
  // Samples until the real projects arrive. To swap one: put in the real title, description, links and image (or video), then remove `preview` and `sample`.
  { slug: 'sample-cms', title: 'Content Management System', platforms: [], also: ['systems'], tags: ['CMS', 'Web'], links: [], sample: true, preview: '/media/systems/cms.svg',
    description: 'Edit pages, blog posts and media, then publish without a developer.', imageAlt: 'Sample CMS screen with a list of pages and their publishing status' },
  { slug: 'sample-lms', title: 'Learning Management System', platforms: [], also: ['systems'], tags: ['LMS', 'Web'], links: [], sample: true, preview: '/media/systems/lms.svg',
    description: 'Courses and quizzes, with every learner’s progress in view.', imageAlt: 'Sample LMS screen with a video lesson and course progress' },
  { slug: 'sample-crm', title: 'Customer Relationship Management', platforms: [], also: ['systems'], tags: ['CRM', 'Web'], links: [], sample: true, preview: '/media/systems/crm.svg',
    description: 'Leads, deals and follow-ups in one shared pipeline.', imageAlt: 'Sample CRM screen with deals in pipeline columns' },
];
/** Real projects only; use this for any figure shown on the site. */
export const projectCount = projects.filter((p) => !p.sample).length;

/** The categories a project is listed under, in display order. */
export const categoriesOf = (p: Project): Category[] => {
  const set = new Set<Category>(p.also ?? []);
  if (p.platforms.includes('Web')) set.add('web');
  if (p.platforms.some((x) => x === 'iOS' || x === 'Android')) set.add('mobile');
  return categories.map((c) => c.id).filter((id) => set.has(id));
};
const hasPicture = (p: Project) => Boolean(p.video || p.image || p.preview);
/** Projects with a picture or video first, otherwise in the order above. */
export const showcaseOrder = (list: Project[]) => [...list].sort((a, b) => Number(hasPicture(b)) - Number(hasPicture(a)));
export const inCategory = (id: Category) => showcaseOrder(projects.filter((p) => categoriesOf(p).includes(id)));

// FIELD is the featured product. The preview is a placeholder: when the real video and screenshots arrive, set
// `video` to vid('field') (files in public/media) and replace `preview`, `images` and `href`.
export const featured: {
  slug: string; badge: string; title: string; description: string; highlights: string[];
  href?: string; video?: Video; preview: string; images: { src: string; alt: string }[];
} = {
  slug: 'field', badge: 'Featured product', title: 'FIELD',
  description: 'FIELD is our main product, built as a web portal, a mobile app and a machine app that belong together.',
  highlights: ['FIELD web portal', 'FIELD mobile app', 'FIELD machine app'],
  preview: '/media/field-demo.svg',
  images: [],
};

export const upwork = 'https://www.upwork.com/freelancers/~014512981757da15ed?viewMode=1';
