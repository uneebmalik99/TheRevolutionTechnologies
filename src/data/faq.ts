export interface Faq { q: string; a: string }
export const generalFaqs: Faq[] = [
  { q: 'What services does The Revolution Technologies offer?', a: 'We design and build web applications, native and cross-platform mobile apps, AI and automation solutions, custom enterprise software, UI/UX design, and social media marketing. Most engagements combine a few of these into one delivery team.' },
  { q: 'How do you scope and price a project?', a: 'Every project starts with a free discovery call to understand your goals, users and constraints. From there we prepare a written proposal with a fixed scope, timeline and price for the first phase, so there are no surprises once work begins.' },
  { q: 'How long does a typical project take?', a: 'A focused first release usually lands in a few weeks to a couple of months depending on scope; larger multi-platform products run longer. We work in short sprints with regular demos so you see progress continuously.' },
  { q: 'How do we get started?', a: 'Send us a message through the contact form with a short description of what you have in mind. We reply within one business day and set up a discovery call to map out next steps.' },
];
export const engagementFaqs: Faq[] = [
  { q: 'Who owns the code and design files?', a: 'You do. All source code, design files and project accounts are delivered to you at handover — the work is yours to keep, extend or move elsewhere.' },
  { q: 'Do you provide support after launch?', a: 'Yes. We offer ongoing support and maintenance plans covering monitoring, updates, fixes and iterative improvements once your product is live.' },
  { q: 'Can you work with our existing team or codebase?', a: 'We regularly join existing teams, pick up in-progress codebases and modernise legacy systems. We start with a short audit so we can contribute safely from the first sprint.' },
  { q: 'How do you keep us informed during the project?', a: 'You get a dedicated point of contact, access to the project board and a working demo at the end of each sprint. Priorities are reviewed together so the roadmap stays aligned with your business.' },
];
export const techFaqs: Faq[] = [
  { q: 'What technologies do you work with?', a: 'On the web we use React, Next.js, Node.js, Python and PHP (Laravel); for mobile we use Flutter and React Native as well as native iOS and Android. We deploy to cloud platforms such as AWS, Google Cloud and Azure, and for AI and automation we work with OpenAI, Anthropic Claude, Google Gemini, n8n and more. The full list is on our Technology page, and we choose the right tool for each project rather than forcing one stack.' },
  { q: 'Can you add AI features to a product we already have?', a: 'Yes. We integrate assistants, chat, document search, recommendations and automation into existing web and mobile products, with attention to cost control and reliability.' },
];
export const hiringFaqs: Faq[] = [
  { q: 'What is your hiring process like?', a: 'After you apply, we review your portfolio and set up an introductory conversation, followed by a technical discussion or short exercise relevant to the role. We aim to keep the whole process quick and transparent.' },
  { q: 'Do you hire remotely?', a: 'Our team is based in Rawalpindi and most roles are on-site or hybrid. If you are a strong fit and not local, get in touch anyway and we will talk.' },
  { q: "I don't see a role that fits — can I still apply?", a: 'Absolutely. Send your resume through the contact page and tell us what you do best. We keep strong applications on file and reach out when something opens up.' },
];
export const homeFaqs: Faq[] = [...generalFaqs.slice(0, 3), ...engagementFaqs.slice(0, 2), techFaqs[0]];
