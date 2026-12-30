export interface PillarContent {
  art: 'education' | 'dev' | 'support' | 'marketing' | 'automation' | 'ecommerce' | 'leads' | 'backoffice';
  lead: string;
  forWho: string[];
  benefits: { title: string; text: string; icon: string }[];
  steps: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
}

/** Written service copy. It describes how we work; it makes no unverifiable performance claims. */
export const pillarContent: Record<string, PillarContent> = {
  'lms-campus-crm': {
    art: 'education',
    lead: 'We build the systems a college, university or training business runs on. Teaching happens in the learning management system, admissions, timetables, fees and results live in the campus management system, and the CRM follows every enquiry. Take one of them, or connect all three so information is entered once.',
    forWho: ['Colleges and universities replacing paper files and spreadsheets', 'Schools, academies and training companies that teach online or in class', 'Businesses that need a CRM shaped around their own sales and follow-up process'],
    benefits: [
      { icon: 'book', title: 'Teaching in one place', text: 'Courses, lessons, assignments, quizzes and progress for every class, on a computer or a phone.' },
      { icon: 'building', title: 'The whole campus connected', text: 'Admissions, enrolment, timetables, attendance, fees and results share the same student record.' },
      { icon: 'users', title: 'The right view for each person', text: 'Students, teachers, office staff and management each sign in to what they need, and nothing more.' },
      { icon: 'target', title: 'No enquiry forgotten', text: 'The CRM shows who asked, who is following up and what happens next, for students or customers.' },
    ],
    steps: [
      { title: 'Map how you work', text: 'We go through your departments, roles, forms and reports, and agree what the first release must cover.' },
      { title: 'Design the screens', text: 'You review clickable screens for students, teachers and staff before we build.' },
      { title: 'Build and move data', text: 'We build module by module, and bring over existing student or customer records.' },
      { title: 'Train and support', text: 'We train your team, go live in stages and keep improving the system with you.' },
    ],
    faqs: [
      { q: 'What is the difference between an LMS and a campus management system?', a: 'An LMS is for teaching: courses, lessons, assignments, quizzes and progress. A campus management system runs the institution around it: admissions, enrolment, timetables, attendance, fees and results. They can be separate or work as one.' },
      { q: 'Can we start with one part and add more later?', a: 'Yes. Begin with the part that costs you the most time, such as admissions or online courses. We plan the data so that other modules can be added later.' },
      { q: 'Can you move our existing records?', a: 'Yes. We can import records from spreadsheets or from an older system that allows an export, and check them with your team before going live.' },
      { q: 'Do you build a CRM for businesses outside education?', a: 'Yes. We build CRMs for leads, deals and follow-ups in any business, and connect them to your website forms, email and other tools.' },
    ],
  },
  development: {
    art: 'dev',
    lead: 'We design and build the software your business runs on: customer-facing websites, internal web apps, SaaS products and mobile apps for iOS and Android. One team owns the product from first sketch to store listing, so decisions about design, data and infrastructure stay consistent.',
    forWho: ['Founders turning an idea into a first release (MVP)', 'Businesses replacing spreadsheets and manual tools with a real system', 'Teams that need extra engineering capacity or a modern rebuild of an old site'],
    benefits: [
      { icon: 'code', title: 'Full-stack ownership', text: 'Front end, back end, database, hosting and integrations built together, with clean handover of code and accounts.' },
      { icon: 'phone', title: 'Web and mobile together', text: 'Share logic and design between your website, web app and native or cross-platform apps instead of paying for it twice.' },
      { icon: 'cpu', title: 'AI where it helps', text: 'Assistants, search, recommendations and machine-learning features added to products where they save real effort.' },
      { icon: 'zap', title: 'Fast, measurable sites', text: 'Modern frameworks, optimised images and code-splitting keep pages quick and search-friendly.' },
    ],
    steps: [
      { title: 'Scope the release', text: 'We turn goals and users into a short written scope, a priority list and a fixed first-phase price.' },
      { title: 'Design and prototype', text: 'Clickable prototypes and a design system let you approve the experience before engineering starts.' },
      { title: 'Build in sprints', text: 'Working increments every sprint, with demos, a shared board and a staging site you can test.' },
      { title: 'Launch and improve', text: 'We deploy, monitor, fix and keep shipping improvements under a support plan.' },
    ],
    faqs: [
      { q: 'Can you build a SaaS product from scratch?', a: 'Yes. We plan accounts, roles, billing, dashboards and APIs together, release a focused first version, then grow it with real user feedback.' },
      { q: 'Do you build CMS, LMS and CRM systems?', a: 'Yes. We build content management systems for websites, learning management systems for courses and training, and CRMs for leads and customers. Each is shaped around how your team works and can connect to the tools you already use.' },
      { q: 'Do you build native or cross-platform mobile apps?', a: 'Both. We use Swift and Kotlin for native work and Flutter or React Native when one codebase for iOS and Android makes more sense.' },
      { q: 'Can you redesign and speed up our current website?', a: 'Yes. We rebuild old sites into fast, mobile-first ones and keep your content, URLs and search rankings in mind during the move.' },
    ],
  },
  'customer-support': {
    art: 'support',
    lead: 'Give customers fast, friendly answers without hiring and managing a team yourself. Our agents work in your brand name, follow your scripts and tools, and cover the hours you need: phone, chat, email, marketplaces and dispatch.',
    forWho: ['E-commerce sellers on Amazon, Shopify, TikTok Shop, Shopee and Lazada', 'Service businesses that miss calls after hours', 'Taxi, trucking, towing and home-service companies that need dispatch cover'],
    benefits: [
      { icon: 'headset', title: 'Your brand, your scripts', text: 'Agents answer as your team, using your tone, tools and escalation rules.' },
      { icon: 'clock', title: 'Coverage when you need it', text: 'Daytime, after-hours or shift-based cover so no call or chat goes unanswered.' },
      { icon: 'users', title: 'Dedicated team lead', text: 'A named lead handles training, quality checks and reporting back to you.' },
      { icon: 'shield', title: 'Fits your systems', text: 'Agents work inside your helpdesk, CRM, marketplace inbox or booking tool.' },
    ],
    steps: [
      { title: 'Onboarding call', text: 'We learn your products, policies, tone and the questions customers ask most.' },
      { title: 'Training and scripts', text: 'We write playbooks and train agents before they touch a live customer.' },
      { title: 'Go live', text: 'A supervised start, then regular quality reviews and feedback loops.' },
      { title: 'Report and refine', text: 'You get ticket and call summaries, trends and suggested fixes to cut repeat questions.' },
    ],
    faqs: [
      { q: 'Can your agents work on our own helpdesk tools?', a: 'Yes. We work inside the systems you already use and follow your access and security rules.' },
      { q: 'Do you offer after-hours or overnight cover?', a: 'Yes. We schedule shift-based teams so your customers reach someone outside your office hours.' },
      { q: 'Can you handle dispatch for trucking or taxi firms?', a: 'Yes. We provide dispatch services for taxi, trucking and towing companies, including driver communication and job intake.' },
    ],
  },
  'social-media-marketing': {
    art: 'marketing',
    lead: 'From brand identity to search results, we build the presence that gets you found and chosen. We design the brand, produce the content, run your social channels and improve how you appear in Google, maps and AI answers.',
    forWho: ['New businesses that need a logo, brand kit and a first content engine', 'Local businesses that want more calls from Google Maps and reviews', 'Companies that want steady social content without building a creative team'],
    benefits: [
      { icon: 'pen', title: 'Brand and design', text: 'Logo, brand kit, pitch documents and clean UI design that look established from day one.' },
      { icon: 'share', title: 'Content on a schedule', text: 'Posts, carousels, short-form video, UGC-style ads and YouTube production, planned and published for you.' },
      { icon: 'target', title: 'Search visibility', text: 'Local SEO, content that ranks, and visibility in AI search tools such as ChatGPT and Gemini.' },
      { icon: 'award', title: 'Reputation', text: 'Ask for reviews, monitor them and reply to every one to build trust.' },
    ],
    steps: [
      { title: 'Audit and goals', text: 'We review your brand, channels, search presence and competitors, then agree on goals.' },
      { title: 'Brand and plan', text: 'We set the look, the voice and a content and keyword plan.' },
      { title: 'Produce and publish', text: 'We create, schedule and post content and manage engagement every day.' },
      { title: 'Review and improve', text: 'Monthly reporting on what worked, with changes to the plan.' },
    ],
    faqs: [
      { q: 'Do you handle both social media and SEO?', a: 'Yes. Content from social channels, your website and reviews all feed one visibility plan, from first brand work through to search results.' },
      { q: 'Can you produce video content?', a: 'Yes. We edit short-form video, produce full YouTube videos, repurpose long videos into clips and make creator-style ads.' },
      { q: 'What is GEO or AI search visibility?', a: 'It is structuring your content and reputation so AI assistants are more likely to mention and cite your business in their answers.' },
    ],
  },
  automation: {
    art: 'automation',
    lead: 'Stop doing the same task twice. We connect your tools, automate the repeat work and add AI front-desk assistants that answer, qualify and book around the clock. Every project starts with an audit so we automate what pays off first.',
    forWho: ['Teams buried in manual data entry, inbox triage and reporting', 'Businesses that lose leads because follow-up is slow', 'Companies that want an AI receptionist, chatbot or voice agent'],
    benefits: [
      { icon: 'cpu', title: 'AI front desk', text: 'Receptionists, chatbots and voice agents that answer, qualify enquiries and book appointments.' },
      { icon: 'zap', title: 'Workflows that connect', text: 'n8n workflows link your CRM, inbox, forms, WhatsApp and documents into one flow.' },
      { icon: 'layers', title: 'Business automation', text: 'Reports, dashboards, order flows and content pipelines that run themselves.' },
      { icon: 'target', title: 'Audit first', text: 'A workflow review gives you a ranked, costed roadmap before we build anything.' },
    ],
    steps: [
      { title: 'Automation audit', text: 'We map how work flows today and find the tasks worth automating.' },
      { title: 'Design the flow', text: 'We agree triggers, rules, hand-offs to people and what happens when something fails.' },
      { title: 'Build and test', text: 'We build with logging and error alerts, then test with real examples.' },
      { title: 'Monitor', text: 'We watch the flows, fix breakages and extend them as your needs grow.' },
    ],
    faqs: [
      { q: 'What can an AI receptionist do?', a: 'It answers questions about your business, qualifies the caller or visitor, and books into your calendar. Anything it cannot handle goes to a person.' },
      { q: 'Which tools can you connect?', a: 'Most CRMs, email and inbox tools, forms, spreadsheets, WhatsApp and web apps that offer an API or integration. We confirm this in the audit.' },
      { q: 'Will automation replace my team?', a: 'No. It removes repeat tasks so your team spends time on customers and decisions, and it hands over to a person when judgement is needed.' },
    ],
  },
  ecommerce: {
    art: 'ecommerce',
    lead: 'Everything an online store needs behind the scenes: build the shop, run daily operations, answer customers on every channel and win back abandoned carts. Work with one team across Shopify, Amazon, TikTok Shop, Shopee and Lazada.',
    forWho: ['New stores that need a fast, conversion-focused website', 'Sellers overwhelmed by orders, listings and customer messages', 'Stores with abandoned carts and unanswered marketplace chats'],
    benefits: [
      { icon: 'bag', title: 'Stores that convert', text: 'Fast, mobile-first stores connected to payments, shipping and inventory.' },
      { icon: 'settings', title: 'Daily operations', text: 'Product uploads, order handling and customer operations done for you.' },
      { icon: 'headset', title: 'Chat that protects your rating', text: 'Quick replies on TikTok Shop, Shopee, Lazada, Amazon and Shopify messages.' },
      { icon: 'trending', title: 'Recovered sales', text: 'Cart recovery campaigns across email, SMS and WhatsApp bring shoppers back.' },
    ],
    steps: [
      { title: 'Review the store', text: 'We check your catalogue, funnel, support and operations for gaps.' },
      { title: 'Set up the systems', text: 'We connect store, payments, inventory and automation flows.' },
      { title: 'Run daily work', text: 'Agents handle orders, messages and listings to your standards.' },
      { title: 'Report and grow', text: 'Regular summaries of orders, response times and recovered carts.' },
    ],
    faqs: [
      { q: 'Can you build a store and also run it?', a: 'Yes. We build the website and can handle store operations, customer service and automation afterwards.' },
      { q: 'Which marketplaces do you support?', a: 'We handle customer messages and operations for Amazon, Shopify, TikTok Shop, Shopee and Lazada stores.' },
      { q: 'How does cart recovery work?', a: 'We follow up with shoppers who left items behind by email, SMS and WhatsApp, with messages written in your brand voice.' },
    ],
  },
  'lead-generation': {
    art: 'leads',
    lead: 'We find the right buyers, start the conversation and book the meeting. Lead research, clean data, cold email, LinkedIn, WhatsApp and appointment setting work together so your sales team talks to people who are ready to listen.',
    forWho: ['B2B companies that need a steady flow of qualified conversations', 'Agencies and software houses selling under their own brand', 'Exporters looking for new buyers in specific markets'],
    benefits: [
      { icon: 'target', title: 'Researched lead lists', text: 'Named decision-makers, enriched and verified, built to your niche, city and company size.' },
      { icon: 'mail', title: 'Multi-channel outreach', text: 'Cold email, LinkedIn, Instagram, Facebook, WhatsApp and contact forms in one coordinated plan.' },
      { icon: 'clock', title: 'Instant response', text: 'Every enquiry answered within minutes so warm leads do not go cold.' },
      { icon: 'check-circle', title: 'Clean data', text: 'CRM cleanup and list validation keep bounce rates and wasted effort down.' },
    ],
    steps: [
      { title: 'Define the buyer', text: 'We agree your ideal customer, offer and message.' },
      { title: 'Build the list', text: 'We research, enrich and verify contacts that match.' },
      { title: 'Run outreach', text: 'We send, follow up and handle replies across the channels that suit your market.' },
      { title: 'Book meetings', text: 'Interested prospects are qualified and booked straight into your calendar.' },
    ],
    faqs: [
      { q: 'How do you build lead lists?', a: 'We research public business sources and live buying signals, then enrich and verify each contact before it reaches you.' },
      { q: 'Do you set up cold email infrastructure?', a: 'Yes. We can set up domains, mailboxes, warm-up and deliverability, or run campaigns on infrastructure you already have.' },
      { q: 'Can you work under our brand name?', a: 'Yes. For software houses and agencies we run outreach under your brand.' },
    ],
  },
  'back-office': {
    art: 'backoffice',
    lead: 'Reliable remote people for the work that keeps a business running: bookkeeping, admin, data entry, estimation and specialist support for real estate, healthcare, legal, education and construction teams.',
    forWho: ['Small firms that need trusted help with finance and admin', 'Accountancy, real estate, legal and healthcare practices that need overflow capacity', 'Contractors who need quantity takeoffs, BOQs and cost estimates'],
    benefits: [
      { icon: 'wallet', title: 'Finance admin', text: 'Bookkeeping in QuickBooks, Zoho, SAP and Excel, plus overflow support for accountancy practices.' },
      { icon: 'users', title: 'Virtual assistants', text: 'Dependable assistants for daily admin, data entry and team SOPs.' },
      { icon: 'building', title: 'Vertical support', text: 'Transaction coordination, property management support, patient recall, legal intake and admissions enquiries.' },
      { icon: 'briefcase', title: 'Construction estimating', text: 'Cost estimation, bills of quantities and takeoffs prepared from your drawings.' },
    ],
    steps: [
      { title: 'Scope the work', text: 'We agree tasks, tools, hours and quality standards.' },
      { title: 'Set up access', text: 'We use your systems with the permissions you grant.' },
      { title: 'Deliver on schedule', text: 'Regular output with checks against agreed standards.' },
      { title: 'Review', text: 'Periodic review so the service adapts as your work changes.' },
    ],
    faqs: [
      { q: 'Which regions do you support?', a: 'We support clients in the US, UK, Ireland, Canada, Australia and the Gulf. Tell us your market and we confirm what we cover.' },
      { q: 'How is confidential information handled?', a: 'We work through access you control, follow your policies and can sign an NDA before starting.' },
      { q: 'Can I start with a small scope?', a: 'Yes. Many clients begin with one task or a few hours and expand once they see the quality.' },
    ],
  },
};
