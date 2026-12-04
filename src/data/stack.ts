// Technology stack, taken from "Technology Stack — All Services (4 Dec 2026)". Only technologies named in that document.
export type StackRow = { label: string; items: string[] };
export type StackSection = { id: string; title: string; rows: StackRow[] };

export const stack: StackSection[] = [
  {
    "id": "web",
    "title": "Web Development",
    "rows": [
      {
        "label": "Frontend",
        "items": [
          "React",
          "Next.js",
          "Vue.js",
          "Angular",
          "TypeScript",
          "JavaScript",
          "HTML5",
          "CSS3",
          "Tailwind CSS",
          "Bootstrap"
        ]
      },
      {
        "label": "Backend",
        "items": [
          "Node.js (Express, NestJS)",
          "Python (Django, FastAPI, Flask)",
          "PHP (Laravel)",
          "Ruby on Rails"
        ]
      },
      {
        "label": "Databases",
        "items": [
          "PostgreSQL",
          "MySQL",
          "MongoDB",
          "Supabase",
          "Firebase",
          "Redis"
        ]
      },
      {
        "label": "CMS & E-commerce",
        "items": [
          "WordPress",
          "WooCommerce",
          "Shopify",
          "Webflow"
        ]
      },
      {
        "label": "APIs & Integration",
        "items": [
          "REST APIs",
          "GraphQL",
          "Webhooks",
          "OAuth"
        ]
      },
      {
        "label": "Hosting & DevOps",
        "items": [
          "Vercel",
          "AWS",
          "Google Cloud",
          "Microsoft Azure",
          "Docker",
          "Nginx",
          "Cloudflare"
        ]
      }
    ]
  },
  {
    "id": "mobile",
    "title": "Mobile App Development",
    "rows": [
      {
        "label": "Cross-Platform",
        "items": [
          "Flutter (Dart)",
          "React Native",
          ".NET MAUI"
        ]
      },
      {
        "label": "iOS (Native)",
        "items": [
          "Swift",
          "SwiftUI",
          "Objective-C",
          "Xcode"
        ]
      },
      {
        "label": "Android (Native)",
        "items": [
          "Kotlin",
          "Java",
          "Jetpack Compose",
          "Android Studio"
        ]
      },
      {
        "label": "App Backend",
        "items": [
          "Firebase",
          "Supabase",
          "Node.js",
          "GraphQL",
          "REST APIs"
        ]
      },
      {
        "label": "App Services",
        "items": [
          "Push Notifications (FCM, APNs)",
          "In-App Purchases",
          "Stripe Payments",
          "Google Maps",
          "Mapbox"
        ]
      },
      {
        "label": "Publishing",
        "items": [
          "Apple App Store",
          "Google Play Store"
        ]
      }
    ]
  },
  {
    "id": "desktop",
    "title": "Desktop, Windows, Mac & Tablet",
    "rows": [
      {
        "label": "Windows",
        "items": [
          "C#",
          ".NET",
          "WPF",
          "WinUI",
          "UWP"
        ]
      },
      {
        "label": "macOS",
        "items": [
          "Swift",
          "SwiftUI",
          "Objective-C"
        ]
      },
      {
        "label": "Cross-Platform Desktop",
        "items": [
          "Electron",
          "Tauri",
          "Qt (C++ / Python)"
        ]
      },
      {
        "label": "Tablet",
        "items": [
          "Responsive Web Apps",
          "Flutter",
          "React Native (tablet-optimised builds)"
        ]
      }
    ]
  },
  {
    "id": "ai-automation",
    "title": "AI & Automation",
    "rows": [
      {
        "label": "AI Models (LLMs)",
        "items": [
          "OpenAI (GPT)",
          "Anthropic Claude",
          "Google Gemini",
          "Meta Llama",
          "Mistral"
        ]
      },
      {
        "label": "AI Agent Frameworks",
        "items": [
          "LangChain",
          "LangGraph",
          "CrewAI",
          "AutoGen",
          "OpenAI Agents SDK"
        ]
      },
      {
        "label": "Workflow Automation",
        "items": [
          "n8n",
          "Make",
          "Zapier",
          "Pabbly Connect"
        ]
      },
      {
        "label": "Voice AI",
        "items": [
          "ElevenLabs",
          "Vapi",
          "Retell AI",
          "Twilio Voice",
          "Deepgram",
          "OpenAI Whisper"
        ]
      },
      {
        "label": "Chatbots & Messaging",
        "items": [
          "WhatsApp Business API",
          "Meta Messenger API",
          "Telegram API",
          "Intercom"
        ]
      },
      {
        "label": "AI Media Generation",
        "items": [
          "Grok",
          "Runway",
          "fal.ai",
          "Shotstack",
          "Creatomate"
        ]
      },
      {
        "label": "AI Data Layer",
        "items": [
          "Pinecone",
          "pgvector",
          "Embeddings",
          "RAG Pipelines"
        ]
      },
      {
        "label": "Automation Tooling",
        "items": [
          "Apify",
          "Playwright",
          "Puppeteer"
        ]
      }
    ]
  },
  {
    "id": "lead-generation",
    "title": "Lead Generation & Outreach",
    "rows": [
      {
        "label": "Data & Enrichment",
        "items": [
          "Apollo.io",
          "Clay",
          "FullEnrich",
          "LinkedIn Sales Navigator",
          "ZoomInfo",
          "RocketReach",
          "Clearbit"
        ]
      },
      {
        "label": "Email Outreach",
        "items": [
          "Instantly",
          "Smartlead",
          "Google Workspace (Gmail)",
          "Microsoft 365 (Outlook)"
        ]
      },
      {
        "label": "Email Verification",
        "items": [
          "NeverBounce",
          "MillionVerifier",
          "Custom SMTP Validation"
        ]
      },
      {
        "label": "Lead Scraping",
        "items": [
          "Google Maps Scrapers",
          "Apify",
          "PhantomBuster",
          "Evaboot"
        ]
      },
      {
        "label": "CRM",
        "items": [
          "HubSpot",
          "Salesforce",
          "GoHighLevel",
          "Pipedrive",
          "Zoho CRM",
          "Close",
          "EGD CRM (in-house: Next.js + Supabase)"
        ]
      },
      {
        "label": "Multichannel Outreach",
        "items": [
          "WhatsApp (WATI, Interakt)",
          "LinkedIn (Expandi, Waalaxy)",
          "SMS (Twilio)"
        ]
      }
    ]
  },
  {
    "id": "support-dispatch",
    "title": "Customer Support, Cold Calling & Dispatch",
    "rows": [
      {
        "label": "Helpdesk",
        "items": [
          "Zendesk",
          "Freshdesk",
          "Intercom",
          "HubSpot Service Hub",
          "Zoho Desk"
        ]
      },
      {
        "label": "Telephony & VoIP",
        "items": [
          "Twilio",
          "RingCentral",
          "Aircall",
          "3CX",
          "Vonage"
        ]
      },
      {
        "label": "Dispatch & Field Service",
        "items": [
          "ServiceTitan",
          "Housecall Pro",
          "Jobber",
          "Samsara",
          "Geotab",
          "Fleetio",
          "Onfleet"
        ]
      },
      {
        "label": "Taxi Dispatch",
        "items": [
          "iCabbi",
          "Autocab",
          "Cordic"
        ]
      },
      {
        "label": "Team Communication",
        "items": [
          "Slack",
          "Microsoft Teams",
          "WhatsApp Business",
          "LiveChat",
          "Crisp"
        ]
      },
      {
        "label": "Training & SOPs",
        "items": [
          "Notion",
          "Trainual",
          "Loom"
        ]
      }
    ]
  },
  {
    "id": "seo-marketing",
    "title": "SEO & Digital Marketing",
    "rows": [
      {
        "label": "SEO Tools",
        "items": [
          "Ahrefs",
          "Semrush",
          "Google Search Console",
          "Google Analytics (GA4)",
          "Screaming Frog",
          "Surfer SEO"
        ]
      },
      {
        "label": "Advertising",
        "items": [
          "Google Ads",
          "Meta Ads Manager",
          "LinkedIn Ads",
          "TikTok Ads"
        ]
      },
      {
        "label": "Social Media Management",
        "items": [
          "Buffer",
          "Hootsuite",
          "Metricool"
        ]
      },
      {
        "label": "Design & Video",
        "items": [
          "Figma",
          "Adobe Photoshop",
          "Illustrator",
          "Premiere Pro",
          "After Effects",
          "Canva",
          "CapCut",
          "DaVinci Resolve"
        ]
      },
      {
        "label": "Email Marketing",
        "items": [
          "Mailchimp",
          "Klaviyo",
          "Brevo",
          "ConvertKit"
        ]
      }
    ]
  },
  {
    "id": "back-office",
    "title": "Back Office & Specialist Services",
    "rows": [
      {
        "label": "Bookkeeping & Accounting",
        "items": [
          "QuickBooks",
          "Zoho Books",
          "SAP",
          "Microsoft Excel",
          "Google Sheets"
        ]
      },
      {
        "label": "Real Estate & Property",
        "items": [
          "AppFolio",
          "Buildium",
          "Follow Up Boss",
          "kvCORE",
          "DocuSign",
          "Dotloop"
        ]
      },
      {
        "label": "Dental & Clinics",
        "items": [
          "Dentrix",
          "Open Dental",
          "NexHealth"
        ]
      },
      {
        "label": "Law Firms",
        "items": [
          "Clio",
          "PracticePanther"
        ]
      },
      {
        "label": "QS & Construction (MIA Estimators)",
        "items": [
          "PlanSwift",
          "Bluebeam",
          "CostX",
          "AutoCAD",
          "Procore",
          "Microsoft Excel"
        ]
      },
      {
        "label": "E-commerce Operations",
        "items": [
          "Shopify",
          "Amazon Seller Central",
          "WooCommerce",
          "TikTok Shop",
          "Shopee Seller Centre",
          "Helium 10"
        ]
      },
      {
        "label": "General Admin",
        "items": [
          "Microsoft 365",
          "Google Workspace",
          "Notion",
          "Asana",
          "Trello",
          "Monday.com",
          "Airtable",
          "PandaDoc"
        ]
      }
    ]
  },
  {
    "id": "infrastructure",
    "title": "Infrastructure, payments & analytics",
    "rows": [
      {
        "label": "Cloud",
        "items": [
          "AWS",
          "Google Cloud Platform",
          "Microsoft Azure",
          "DigitalOcean",
          "Hetzner"
        ]
      },
      {
        "label": "Containers & CI/CD",
        "items": [
          "Docker",
          "Kubernetes",
          "GitHub",
          "GitHub Actions",
          "GitLab"
        ]
      },
      {
        "label": "Monitoring & Analytics",
        "items": [
          "Sentry",
          "PostHog",
          "Mixpanel",
          "Hotjar"
        ]
      },
      {
        "label": "Payments",
        "items": [
          "Stripe",
          "PayPal",
          "Wise"
        ]
      },
      {
        "label": "Version Control",
        "items": [
          "Git",
          "GitHub",
          "Bitbucket"
        ]
      }
    ]
  }
];

/** Which stack rows each service page shows. `rows` omitted = every row of the section. */
export const pillarStack: Record<string, { section: string; rows?: string[] }[]> = {
  development: [{ section: 'web' }, { section: 'mobile' }, { section: 'desktop' }, { section: 'infrastructure', rows: ['Cloud', 'Containers & CI/CD', 'Version Control'] }],
  'customer-support': [{ section: 'support-dispatch' }],
  'social-media-marketing': [{ section: 'seo-marketing' }],
  automation: [{ section: 'ai-automation' }],
  ecommerce: [{ section: 'web', rows: ['CMS & E-commerce'] }, { section: 'back-office', rows: ['E-commerce Operations'] }, { section: 'infrastructure', rows: ['Payments'] }],
  'lead-generation': [{ section: 'lead-generation' }],
  'back-office': [{ section: 'back-office' }],
};

export function stackFor(slug: string): StackSection[] {
  return (pillarStack[slug] ?? []).map((m) => {
    const s = stack.find((x) => x.id === m.section)!;
    return { ...s, rows: m.rows ? s.rows.filter((r) => m.rows!.includes(r.label)) : s.rows };
  });
}

export const stackTotal = new Set(stack.flatMap((s) => s.rows.flatMap((r) => r.items))).size;
export const homeTicker = ['React', 'Next.js', 'Node.js', 'TypeScript', 'Python', 'Flutter', 'React Native', 'Swift', 'Kotlin', 'AWS', 'Docker', 'PostgreSQL', 'MongoDB', 'GraphQL', 'n8n', 'OpenAI (GPT)', 'Anthropic Claude', 'Shopify'];
