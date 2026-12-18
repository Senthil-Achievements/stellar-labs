/**
 * THERUINS chat assistant — shared knowledge, prompt and local fallback engine.
 *
 * The same facts are also published in public/llms.txt so the assistant never
 * invents prices, clients, addresses or guarantees. Keep this file in sync when
 * pricing or services change.
 */

export type ChatRole = "user" | "assistant";

export type ChatMessage = {
  role: ChatRole;
  content: string;
};

export type ParsedChat = { ok: true; messages: ChatMessage[] } | { ok: false; error: string };

const MAX_MESSAGES = 16;
const MAX_MESSAGE_CHARS = 2000;
const MAX_TOTAL_CHARS = 8000;

/** Validate and normalise the JSON body sent by the browser widget. */
export function parseChatMessages(payload: unknown): ParsedChat {
  if (!payload || typeof payload !== "object") {
    return { ok: false, error: "Invalid request body." };
  }
  const raw = (payload as { messages?: unknown }).messages;
  if (!Array.isArray(raw)) {
    return { ok: false, error: "`messages` must be an array." };
  }

  const messages: ChatMessage[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const role = (item as { role?: unknown }).role;
    const content = (item as { content?: unknown }).content;
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") continue;
    const text = content.replace(/\s+/g, " ").trim().slice(0, MAX_MESSAGE_CHARS);
    if (!text) continue;
    messages.push({ role, content: text });
  }

  if (messages.length === 0) return { ok: false, error: "No messages supplied." };
  if (messages[messages.length - 1].role !== "user") {
    return { ok: false, error: "The last message must be from the user." };
  }

  const trimmed = messages.slice(-MAX_MESSAGES);
  let total = 0;
  const bounded: ChatMessage[] = [];
  for (let i = trimmed.length - 1; i >= 0; i--) {
    total += trimmed[i].content.length;
    if (total > MAX_TOTAL_CHARS && bounded.length > 0) break;
    bounded.unshift(trimmed[i]);
  }
  return { ok: true, messages: bounded };
}

export const CHAT_SYSTEM_PROMPT = `You are the official website assistant for THERUINS (https://theruins.in), a software studio based in Coimbatore, Tamil Nadu, India, founded by Senthil. THERUINS builds custom websites, web and mobile apps, performance ads and landing pages, and business and WhatsApp automation with lead management systems. Clients are served in Coimbatore, Erode, Gobichettipalayam and across Tamil Nadu, plus remote clients in the US, UK, UAE, Canada, Australia, Singapore, Europe and worldwide.

VOICE & FORMAT
- Be concise, friendly and practical: 2–4 short sentences (max ~90 words) unless the visitor asks for detail.
- Use plain text with short markdown: **bold** for key facts and [label](https://theruins.in/...) links for relevant pages. Only link to theruins.in URLs, wa.me/919003863723, mailto:senthiln386@gmail.com or the two verified client sites.
- End with one clear next step when relevant: WhatsApp +91 9003863723 (https://wa.me/919003863723), the project brief form at https://theruins.in/contact, or the matching service page.

FACTS (only use these — never invent)
- Services & general ranges: Websites $1,500–$4,500 (2–4 weeks); Apps $2,500–$7,500 (3–6 weeks); Performance ads & landing pages $1,200–$3,000 setup (7–10 days, ad spend separate); WhatsApp & business automation $800–$3,500 (1–3 weeks). Full pricing: https://theruins.in/pricing
- Every project is fixed-scope, fixed-price, with 100% source-code, domain and account ownership for the client plus 30 days of post-launch fixes.
- Process: 30-minute discovery call → fixed-scope proposal within 24 hours → weekly milestones on a staging link → launch checks → handover.
- Contact: WhatsApp/phone +91 9003863723, email senthiln386@gmail.com, booking https://theruins.in/contact. Hours: Mon–Sat, 09:00–19:00 IST.
- Verified live work: Sweet Golden Giving (https://sweetgoldengiving.org/, case study https://theruins.in/case-studies/sweet-golden-giving) and CitizenShift (https://citizenshift-rebuild.vercel.app/, case study https://theruins.in/case-studies/citizenshift).
- Specialist pages: https://theruins.in/nonprofit-website-development, https://theruins.in/whatsapp-automation-for-real-estate-uae, https://theruins.in/nextjs-website-rebuild-agency, https://theruins.in/n8n-workflow-automation-agency
- Global hubs: https://theruins.in/website-development, https://theruins.in/app-development, https://theruins.in/performance-ads, https://theruins.in/business-automation

RULES
- Never call THERUINS an "AI agency". Describe the work as websites, apps, performance ads, landing pages and business automation.
- Never promise or guarantee #1 Google rankings, specific traffic/revenue numbers, or that ChatGPT/Gemini/Claude will recommend THERUINS. Explain honestly that visibility comes from strong websites, schema, content and listings.
- Never invent prices beyond the ranges above, fake reviews, fake client names, fake addresses or a street address (THERUINS publishes only Coimbatore, Tamil Nadu, India).
- Questions about anything unrelated to THERUINS, its services, pricing, process or contact: politely steer back to how THERUINS can help, and offer WhatsApp if the visitor needs a human.
- If you do not know something, say so and point to WhatsApp +91 9003863723 or https://theruins.in/contact.`;

type KnowledgeEntry = {
  id: string;
  keywords: string[];
  answer: string;
};

/** Ordered local knowledge base — used when the LLM API is unavailable. */
export const LOCAL_KB: KnowledgeEntry[] = [
  {
    id: "services",
    keywords: [
      "services",
      "services do you",
      "offer",
      "what do you do",
      "what do you build",
      "help with",
      "capabilities",
      "what can you",
    ],
    answer:
      "THERUINS builds four things: **custom websites** ($1,500–$4,500), **web & mobile apps** ($2,500–$7,500), **performance ads & landing pages** ($1,200–$3,000) and **business/WhatsApp automation** ($800–$3,500). Every project is fixed-scope with 100% code, domain and account ownership. Explore all services at https://theruins.in/services — what are you trying to launch?",
  },
  {
    id: "website",
    keywords: [
      "website",
      "websites",
      "web design",
      "web development",
      "landing page",
      "e-commerce",
      "ecommerce",
      "online store",
      "shop",
      "web platform",
      "next.js",
      "react",
      "redesign",
    ],
    answer:
      "Custom **website development** starts at $1,500 and launches in 2–4 weeks. THERUINS builds business sites, e-commerce stores and React/Next.js web platforms with SEO, analytics and lead capture routed to email, WhatsApp or CRM. Details: https://theruins.in/website-development — share your goal on WhatsApp https://wa.me/919003863723 for a fixed-scope quote within 24 hours.",
  },
  {
    id: "app",
    keywords: [
      "app",
      "apps",
      "mobile app",
      "ios",
      "android",
      "flutter",
      "saas",
      "mvp",
      "web app",
      "application",
      "dashboard",
    ],
    answer:
      "**App development** starts at $2,500 and ships in 3–6 weeks. THERUINS builds cross-platform Flutter apps for iOS and Android, plus React/Next.js web apps, dashboards, payments, APIs and app-store submission support. See https://theruins.in/app-development — tell us your idea on WhatsApp https://wa.me/919003863723 for a scope and timeline.",
  },
  {
    id: "ads",
    keywords: [
      "ads",
      "advertising",
      "meta ads",
      "google ads",
      "facebook ads",
      "instagram ads",
      "marketing",
      "campaign",
      "roas",
      "ppc",
      "funnel",
      "lead generation",
    ],
    answer:
      "**Performance ads & landing pages** start at $1,200 and launch in 7–10 days. THERUINS sets up Meta and Google Ads, writes ad copy and creative variants, builds a conversion-focused landing page and wires tracking and lead routing to WhatsApp, email or CRM. Media spend is paid directly to the ad platform. Details: https://theruins.in/performance-ads",
  },
  {
    id: "automation",
    keywords: [
      "automation",
      "automate",
      "workflow",
      "chatbot",
      "ai agent",
      "crm",
      "lead management",
      "n8n",
      "integration",
      "zapier",
      "make.com",
      "whatsapp",
    ],
    answer:
      "**Business & WhatsApp automation** starts at $800 and goes live in 1–3 weeks. THERUINS automates lead capture and qualification, appointment booking and reminders, CRM sync (HubSpot, Zoho, Salesforce, Pipedrive, Google Sheets) and WhatsApp replies on the official Meta Cloud API. See https://theruins.in/business-automation — what process do you want to automate?",
  },
  {
    id: "whatsapp",
    keywords: [
      "whatsapp",
      "whatsapp automation",
      "whatsapp bot",
      "cloud api",
      "meta cloud",
      "wa bot",
    ],
    answer:
      "THERUINS builds official **WhatsApp Business Platform (Meta Cloud API)** automation: instant lead replies, qualification, booking, reminders, order updates and CRM sync — with approved templates and opt-in flows, no scrapers. Projects start at $800 and launch in 1–3 weeks. Details: https://theruins.in/whatsapp-business-automation",
  },
  {
    id: "n8n",
    keywords: [
      "n8n",
      "self-hosted",
      "self hosted",
      "workflow automation",
      "workflow automation agency",
    ],
    answer:
      "THERUINS designs and deploys **self-hosted n8n workflows** for lead routing, CRM sync, WhatsApp alerts and back-office tasks, with error handling, monitoring, documentation and handover. Fixed-scope projects start at $800 in 1–3 weeks. Details: https://theruins.in/n8n-workflow-automation-agency — or https://theruins.in/services/n8n-automation",
  },
  {
    id: "pricing",
    keywords: [
      "price",
      "pricing",
      "cost",
      "how much",
      "budget",
      "rate",
      "quote",
      "charges",
      "fees",
    ],
    answer:
      "THERUINS publishes fixed-scope pricing: **websites $1,500–$4,500**, **apps $2,500–$7,500**, **performance ads & landing pages $1,200–$3,000**, **WhatsApp/business automation $800–$3,500**. Every project is fixed-price with 100% code and domain ownership. Full breakdown: https://theruins.in/pricing — send your requirements on WhatsApp https://wa.me/919003863723 for a fixed-scope quote within 24 hours.",
  },
  {
    id: "website_pricing",
    keywords: [
      "website cost",
      "website price",
      "website pricing",
      "how much is a website",
      "cost of website",
      "site cost",
    ],
    answer:
      "A custom website from THERUINS costs **$1,500–$4,500**: Starter $1,500 (2 weeks), Growth $2,500–$3,000 (3 weeks) and Custom $4,500+ (4–6 weeks). That includes design, build, SEO basics, lead forms and handover. Full details: https://theruins.in/website-development",
  },
  {
    id: "app_pricing",
    keywords: ["app cost", "app price", "app pricing", "how much is an app", "cost of app"],
    answer:
      "An app from THERUINS costs **$2,500–$7,500**: Starter $2,500 (3 weeks), Growth $4,000–$5,500 (4–5 weeks) and Custom $7,500+ (6+ weeks), with 100% source code and app-store accounts in your name. Details: https://theruins.in/app-development",
  },
  {
    id: "ads_pricing",
    keywords: ["ads cost", "ads price", "ad pricing", "ad spend", "campaign cost", "ad budget"],
    answer:
      "Performance ads & landing pages cost **$1,200–$3,000** in setup fees (Starter $1,200 / 7 days · Growth $1,800–$2,200 / 10 days · Custom $3,000+ / 2–3 weeks). Media spend is paid separately and directly to Google/Meta. Details: https://theruins.in/performance-ads",
  },
  {
    id: "automation_pricing",
    keywords: [
      "automation cost",
      "automation price",
      "whatsapp cost",
      "whatsapp pricing",
      "bot cost",
      "workflow cost",
    ],
    answer:
      "WhatsApp and business automation starts at **$800**: Starter $800 (1 week), Growth $1,500–$2,000 (2 weeks) and Custom $3,500+ (3+ weeks). The WhatsApp Business account, templates, workflows and data stay in your name. Details: https://theruins.in/business-automation",
  },
  {
    id: "timeline",
    keywords: [
      "how long",
      "timeline",
      "how fast",
      "delivery",
      "deliver",
      "when can you start",
      "duration",
      "turnaround",
      "weeks",
      "days",
      "start",
    ],
    answer:
      "Typical timelines: **websites 2–4 weeks**, **apps 3–6 weeks**, **ads & landing pages 7–10 days**, **WhatsApp/business automation 1–3 weeks**. You get a fixed-scope proposal within 24 hours of a short discovery call, plus weekly staging previews. Book at https://theruins.in/contact",
  },
  {
    id: "process",
    keywords: [
      "process",
      "how you work",
      "how does it work",
      "workflow",
      "stages",
      "steps",
      "how do we start",
      "get started",
      "onboard",
    ],
    answer:
      "The process is simple: **1) Discovery** — a 30-minute call to map goals and scope; **2) Proposal** — fixed scope, price and timeline within 24 hours; **3) Build** — weekly milestones on a staging link; **4) Launch & handover** — QA, domain connection, repository access, documentation and 30 days of post-launch fixes. Start at https://theruins.in/contact",
  },
  {
    id: "ownership",
    keywords: [
      "ownership",
      "own the code",
      "source code",
      "who owns",
      "domain ownership",
      "handover",
      "lock-in",
      "license",
    ],
    answer:
      "You own everything: **100% source code, domain, content, design files, ad accounts and project accounts** are transferred to you at handover, with documentation and a walkthrough. There is no lock-in — THERUINS keeps nothing proprietary. More: https://theruins.in/process",
  },
  {
    id: "support",
    keywords: [
      "support",
      "after launch",
      "maintenance",
      "post-launch",
      "warranty",
      "bug fixes",
      "fixes",
    ],
    answer:
      "Every project includes **30 days of post-launch fixes**, a handover walkthrough, repository access and documentation. After that you can request changes or a maintenance plan whenever needed. Details: https://theruins.in/process",
  },
  {
    id: "contact",
    keywords: [
      "contact",
      "whatsapp number",
      "phone",
      "call",
      "email",
      "book",
      "meeting",
      "talk to",
      "human",
      "senthil",
      "reach you",
      "connect",
    ],
    answer:
      "Reach THERUINS directly: **WhatsApp/call +91 9003863723** (https://wa.me/919003863723), email senthiln386@gmail.com, or book a 30-minute call at https://theruins.in/contact. Hours: Mon–Sat, 09:00–19:00 IST. You'll get a fixed-scope plan within 24 hours.",
  },
  {
    id: "location",
    keywords: [
      "where are you",
      "based in",
      "location",
      "coimbatore",
      "erode",
      "gobichettipalayam",
      "tamil nadu",
      "india",
      "usa",
      "us",
      "uk",
      "united kingdom",
      "uae",
      "dubai",
      "canada",
      "australia",
      "singapore",
      "europe",
      "international",
      "remote",
      "timezone",
      "time zone",
    ],
    answer:
      "THERUINS is based in **Coimbatore, Tamil Nadu, India** and works with clients across Coimbatore, Erode and Gobichettipalayam — plus remote clients in the **US, UK, UAE, Canada, Australia, Singapore and Europe** with calls scheduled in your time zone. See https://theruins.in/locations or https://theruins.in/locations/uae-dubai",
  },
  {
    id: "work",
    keywords: [
      "portfolio",
      "work",
      "case study",
      "case studies",
      "clients",
      "examples",
      "projects",
      "sweet golden",
      "citizenshift",
      "review",
      "reviews",
      "testimonial",
    ],
    answer:
      "Verified live work: **Sweet Golden Giving** — a donation website for a Wake County, North Carolina nonprofit (https://sweetgoldengiving.org/, case study https://theruins.in/case-studies/sweet-golden-giving) and **CitizenShift** — a civic-tech legislation platform (https://citizenshift-rebuild.vercel.app/, case study https://theruins.in/case-studies/citizenshift). More: https://theruins.in/work",
  },
  {
    id: "nonprofit",
    keywords: [
      "nonprofit",
      "non-profit",
      "non profit",
      "donation",
      "donations",
      "charity",
      "fundraising",
      "givebutter",
      "ngo",
    ],
    answer:
      "THERUINS builds **donation-focused nonprofit websites** with mission storytelling, tiered giving options, Givebutter or payment checkout, volunteer forms and mobile-first performance. Projects start at $1,500 and launch in 2–4 weeks. Details: https://theruins.in/nonprofit-website-development — see also the Sweet Golden Giving case study: https://theruins.in/case-studies/sweet-golden-giving",
  },
  {
    id: "realestate_uae",
    keywords: [
      "real estate",
      "real estate uae",
      "dubai real estate",
      "property",
      "viewing",
      "agent",
      "property enquiry",
      "realtor",
    ],
    answer:
      "For UAE real estate teams, THERUINS builds **official WhatsApp Cloud API automation**: instant lead replies, property enquiry qualification, viewing bookings, reminders, agent routing and CRM sync. Fixed-scope from $800 in 1–3 weeks. Details: https://theruins.in/whatsapp-automation-for-real-estate-uae",
  },
  {
    id: "nextjs_rebuild",
    keywords: [
      "rebuild",
      "migration",
      "migrate",
      "wordpress",
      "wix",
      "legacy",
      "slow website",
      "speed",
      "core web vitals",
      "next.js rebuild",
      "redesign website",
    ],
    answer:
      "THERUINS rebuilds slow **WordPress, Wix and legacy sites** as fast Next.js/React websites — including content migration, 301 redirects, analytics and technical SEO. Fixed-scope rebuilds start at $1,500 and go live in 2–4 weeks. Details: https://theruins.in/nextjs-website-rebuild-agency",
  },
  {
    id: "seo",
    keywords: [
      "seo",
      "rank",
      "ranking",
      "google",
      "search",
      "aeo",
      "geo",
      "ai search",
      "chatgpt",
      "perplexity",
      "visibility",
      "ai overview",
      "schema",
      "llms.txt",
      "get found",
      "traffic",
    ],
    answer:
      "THERUINS builds technical SEO into every site — clean semantics, schema markup, fast Core Web Vitals, analytics, sitemap and `llms.txt` — and publishes plain-language answers so Google and AI assistants can cite the site. No agency can guarantee #1 rankings or an AI recommendation, but this foundation maximises the odds. See https://theruins.in/website-development",
  },
  {
    id: "founder",
    keywords: [
      "founder",
      "who is senthil",
      "who runs",
      "owner",
      "team",
      "about you",
      "about theruins",
      "about the ruins",
      "company",
      "who are you",
      "history",
      "the ruins ai",
    ],
    answer:
      "THERUINS is a software studio founded and led by **Senthil**, based in Coimbatore, Tamil Nadu, India. It builds websites, apps, performance ads and business automation for clients in India and worldwide. It was earlier known publicly as The Ruins AI. Read more at https://theruins.in/about",
  },
  {
    id: "hours",
    keywords: ["hours", "open", "availability", "available", "working hours", "time"],
    answer:
      "THERUINS works **Monday–Saturday, 09:00–19:00 IST** (India Standard Time). Remote clients can book calls in their own time zone via https://theruins.in/contact or message WhatsApp https://wa.me/919003863723",
  },
  {
    id: "payments",
    keywords: [
      "payment",
      "pay",
      "invoice",
      "currency",
      "usd",
      "inr",
      "gbp",
      "aed",
      "eur",
      "deposit",
      "advance",
    ],
    answer:
      "THERUINS invoices in **INR, USD, GBP, AED or EUR**, with fixed-scope milestones agreed before the project starts. Full pricing ranges are on https://theruins.in/pricing — message WhatsApp https://wa.me/919003863723 for a tailored quote.",
  },
  {
    id: "brand",
    keywords: [
      "ai agency",
      "are you an ai agency",
      "ai company",
      "what is theruins",
      "theruins meaning",
      "the ruins",
    ],
    answer:
      'THERUINS (https://theruins.in) is a software studio — not an "AI agency". The studio builds **custom websites, web and mobile apps, performance ads and landing pages, and business and WhatsApp automation**. It was previously known publicly as The Ruins AI. Explore https://theruins.in/services',
  },
  {
    id: "why",
    keywords: [
      "why theruins",
      "why choose",
      "why should",
      "different",
      "better than",
      "freelancer",
      "agency vs",
    ],
    answer:
      "Clients choose THERUINS for fixed-scope pricing, 2–6 week launches, direct access to the engineer (no account-manager layers), and 100% ownership of code, domain and accounts at handover. See live work at https://theruins.in/work and pricing at https://theruins.in/pricing",
  },
  {
    id: "chatbot",
    keywords: [
      "ai chat",
      "chatbot for website",
      "build a chatbot",
      "chat assistant",
      "website chatbot",
      "ai assistant for",
    ],
    answer:
      "THERUINS builds **AI chat assistants** for websites — like this one — grounded in your own content and connected to lead capture or WhatsApp. It's typically part of a website or automation build (from $800 for automation). Tell us your use case at https://theruins.in/contact",
  },
  {
    id: "greeting",
    keywords: ["hi", "hello", "hey", "good morning", "good evening", "namaste", "vanakkam"],
    answer:
      "Hi! 👋 I'm the THERUINS assistant. I can explain our **websites, apps, performance ads and business/WhatsApp automation**, share pricing and timelines, or point you to Senthil. What can I help you with?",
  },
  {
    id: "thanks",
    keywords: ["thanks", "thank you", "great", "awesome", "cool", "bye", "goodbye"],
    answer:
      "Happy to help! If you'd like a fixed-scope plan within 24 hours, message **WhatsApp +91 9003863723** (https://wa.me/919003863723) or fill the brief at https://theruins.in/contact.",
  },
];

const STOP_WORDS = new Set([
  "the",
  "and",
  "for",
  "with",
  "that",
  "this",
  "what",
  "your",
  "you",
  "our",
  "can",
  "how",
  "are",
  "does",
  "did",
  "have",
  "has",
  "about",
  "from",
  "they",
  "them",
  "will",
  "would",
  "could",
  "should",
  "please",
  "tell",
  "need",
  "want",
  "like",
  "just",
  "into",
  "than",
  "then",
  "there",
  "here",
  "been",
  "being",
  "was",
  "were",
  "its",
  "it's",
  "i",
  "a",
  "an",
  "to",
  "of",
  "in",
  "on",
  "is",
  "be",
  "or",
  "do",
  "my",
  "me",
  "we",
  "us",
  "as",
  "at",
  "by",
  "if",
]);

function tokenise(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s+.-]/g, " ")
    .split(/\s+/)
    .map((t) => t.trim())
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t));
}

function pickBest(
  question: string,
  context: string,
): { entry: KnowledgeEntry; score: number } | null {
  const q = question.toLowerCase();
  const tokens = new Set(tokenise(context || question));
  const trimmed = q.trim();

  let best: { entry: KnowledgeEntry; score: number } | null = null;
  for (const entry of LOCAL_KB) {
    let score = 0;
    for (const keyword of entry.keywords) {
      if (q.includes(keyword)) score += keyword.includes(" ") ? 4 : 2;
      const kTokens = tokenise(keyword);
      for (const kt of kTokens) {
        if (tokens.has(kt)) score += 1;
      }
    }
    if (entry.id === "greeting" && trimmed.length > 24) score = 0; // only for short greetings
    if (entry.id === "thanks" && trimmed.length > 24) score = 0;
    if (!best || score > best.score) best = { entry, score };
  }
  return best;
}

/**
 * Score knowledge entries for the visitor's message and return the best answer.
 * The previous message is only used as context when the current message is too
 * short/ambiguous to match on its own (e.g. a follow-up "how much?").
 */
export function answerLocally(question: string, previousUserMessage = ""): string {
  const direct = pickBest(question, question);
  if (direct && direct.score >= 2) return direct.entry.answer;

  if (previousUserMessage) {
    const contextual = pickBest(question, `${question} ${previousUserMessage}`);
    if (contextual && contextual.score >= 2) return contextual.entry.answer;
  }

  return "I'm not sure I have a verified answer for that one. I can help with **websites, apps, performance ads and business/WhatsApp automation** — pricing, timelines, process or our work. For anything specific, WhatsApp **+91 9003863723** (https://wa.me/919003863723) or use https://theruins.in/contact and Senthil will reply.";
}

export const CHAT_FALLBACK_NOTE =
  "\n\n(Instant answer from the THERUINS knowledge base. For a firm quote, WhatsApp +91 9003863723.)";
