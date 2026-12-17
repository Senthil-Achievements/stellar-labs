import { getBlogPostBySlug, BLOG_POSTS } from "@/data/blog-posts";

export const RFC_8288_LINK_HEADER =
  '</.well-known/api-catalog>; rel="service-desc", </llms.txt>; rel="alternate"; type="text/markdown", </llms-full.txt>; rel="alternate"; type="text/markdown", </feed.xml>; rel="alternate"; type="application/rss+xml", </sitemap.xml>; rel="sitemap", </.well-known/mcp/server.json>; rel="service-meta"';

const API_CATALOG_PAYLOAD = {
  linkset: [
    {
      anchor: "https://theruins.in/",
      "service-desc": [
        {
          href: "https://theruins.in/api/openapi.json",
          type: "application/openapi+json",
        },
        {
          href: "https://theruins.in/.well-known/mcp/server.json",
          type: "application/json",
        },
      ],
      "service-doc": [
        {
          href: "https://theruins.in/services",
          type: "text/html",
        },
        {
          href: "https://theruins.in/llms.txt",
          type: "text/markdown",
        },
      ],
      "service-meta": [
        {
          href: "https://theruins.in/.well-known/agent-skills/index.json",
          type: "application/json",
        },
        {
          href: "https://theruins.in/.well-known/oauth-authorization-server",
          type: "application/json",
        },
      ],
    },
  ],
};

const OAUTH_AUTH_SERVER_PAYLOAD = {
  issuer: "https://theruins.in",
  authorization_endpoint: "https://theruins.in/oauth/authorize",
  token_endpoint: "https://theruins.in/oauth/token",
  jwks_uri: "https://theruins.in/.well-known/jwks.json",
  response_types_supported: ["code", "token"],
  grant_types_supported: ["authorization_code", "client_credentials"],
  token_endpoint_auth_methods_supported: ["client_secret_basic", "client_secret_post", "private_key_jwt"],
  scopes_supported: ["openid", "profile", "email", "agent:read", "agent:act"],
  service_documentation: "https://theruins.in/services",
  ui_locales_supported: ["en"],
};

const OAUTH_PROTECTED_RESOURCE_PAYLOAD = {
  resource: "https://theruins.in",
  authorization_servers: ["https://theruins.in"],
  scopes_supported: ["agent:read", "agent:act"],
  bearer_methods_supported: ["header"],
  resource_documentation: "https://theruins.in/services",
};

const MCP_SERVER_CARD_PAYLOAD = {
  $schema: "https://modelcontextprotocol.io/schema/server-card.json",
  serverInfo: {
    name: "theruins-ai",
    version: "1.0.0",
    title: "THERUINS studio MCP Server",
    description:
      "Model Context Protocol server for THERUINS (theruins.in). Enables AI agents to discover software engineering services, query architecture specs, inspect case studies, and book strategy sessions.",
  },
  name: "theruins-ai",
  title: "THERUINS Studio MCP Server",
  description: "Model Context Protocol server for THERUINS (theruins.in). Enables AI agents to discover software engineering services, query architecture specs, inspect case studies, and book strategy sessions.",
  version: "1.0.0",
  homepage: "https://theruins.in",
  repository: "https://github.com/Senthil-Achievements/stellar-labs",
  author: {
    name: "THERUINS",
    email: "senthiln386@gmail.com",
    url: "https://theruins.in",
  },
  transport: {
    type: "sse",
    url: "https://theruins.in/api/mcp/sse",
  },
  capabilities: {
    tools: true,
    resources: true,
    prompts: true,
  },
  tools: [
    {
      name: "get_services_catalog",
      description: "Returns the full scope of services: custom websites, iOS/Android and web apps, performance ads and landing pages, and business/WhatsApp automation.",
      inputSchema: {
        type: "object",
        properties: {
          pillar: {
            type: "string",
            enum: ["apps", "websites", "ads", "automations", "all"],
          },
        },
      },
    },
    {
      name: "get_case_studies",
      description: "Retrieves verified live client work including Sweet Golden Giving and CitizenShift.",
      inputSchema: {
        type: "object",
        properties: {},
      },
    },
    {
      name: "book_strategy_call",
      description: "Schedules a 30-minute discovery call with the THERUINS team.",
      inputSchema: {
        type: "object",
        properties: {
          name: { type: "string" },
          email: { type: "string" },
          project_description: { type: "string" },
          estimated_budget: { type: "string" },
        },
        required: ["name", "email", "project_description"],
      },
    },
  ],
  resources: [
    {
      uri: "theruins://entity/factsheet",
      name: "Official Entity Factsheet",
      description: "Authoritative entity and knowledge ground-truth for THERUINS",
      mimeType: "application/json",
    },
    {
      uri: "theruins://documentation/llms",
      name: "LLM Full Documentation",
      description: "Comprehensive markdown documentation for large language models",
      mimeType: "text/markdown",
    },
  ],
};

const AGENT_SKILLS_PAYLOAD = {
  $schema: "https://agentskills.org/schema/v1.json",
  name: "theruins-ai-skills",
  title: "THERUINS Agent Skills Index",
  description: "Standardized agent skills and tool capabilities provided by THERUINS studio (theruins.in).",
  version: "1.0.0",
  skills: [
    {
      id: "consult-app-development",
      name: "Consult App Development",
      description: "Scope custom iOS, Android and web apps (Flutter, React, Next.js), APIs, payments, dashboards and store launch for international teams.",
      category: "engineering",
      endpoint: "https://theruins.in/app-development",
    },
    {
      id: "consult-website-development",
      name: "Consult Website Development",
      description: "Scope custom websites, e-commerce stores and React/Next.js web platforms with SEO, conversion and lead capture.",
      category: "engineering",
      endpoint: "https://theruins.in/website-development",
    },
    {
      id: "consult-performance-ads",
      name: "Consult Performance Ads & Landing Pages",
      description: "Plan Meta and Google ad campaigns, landing pages, offer strategy, conversion tracking and lead follow-up.",
      category: "marketing",
      endpoint: "https://theruins.in/performance-ads",
    },
    {
      id: "consult-business-automation",
      name: "Consult Business & WhatsApp Automation",
      description: "Design lead management, booking, CRM sync, n8n workflows and official WhatsApp Cloud API automation in client-owned accounts.",
      category: "automation",
      endpoint: "https://theruins.in/business-automation",
    },
    {
      id: "consult-whatsapp-automation",
      name: "Consult WhatsApp Business Automation",
      description: "Build official Meta Cloud API WhatsApp chatbots, booking flows, order updates, and CRM sync with zero ban risk.",
      category: "automation",
      endpoint: "https://theruins.in/services/whatsapp-automation",
    },
    {
      id: "consult-n8n-automation",
      name: "Consult n8n Workflow Development",
      description: "Design self-hosted n8n workflows, AI agent nodes, CRM/API integrations, and monitoring with full handover.",
      category: "automation",
      endpoint: "https://theruins.in/services/n8n-automation",
    },
    {
      id: "hire-ai-agents",
      name: "Hire Custom AI Agents",
      description: "Deploy RAG-grounded AI agents for customer support, lead qualification, ATS screening, and back-office operations.",
      category: "automation",
      endpoint: "https://theruins.in/services/ai-agents",
    },
    {
      id: "book-discovery-call",
      name: "Book Engineering Strategy Call",
      description: "Schedule a direct consultation with THERUINS engineering team for project estimation and execution roadmaps.",
      category: "scheduling",
      endpoint: "https://theruins.in/contact",
    },
  ],
};

const AUTH_MD_CONTENT = `# THERUINS — Agent Authentication & Registration (auth.md)

Welcome to **THERUINS** (https://theruins.in/). This document defines the protocol for autonomous AI agents, LLM tool callers, and automated systems to authenticate, register, and interact with our services.

## 1. Identity & Contact
- Entity: THERUINS (formerly The Ruins AI)
- Domain: https://theruins.in/
- Contact: senthiln386@gmail.com
- Telephone: +919003863723
- LLM Index: https://theruins.in/llms.txt
- MCP Server Card: https://theruins.in/.well-known/mcp/server.json
- Agent Skills Index: https://theruins.in/.well-known/agent-skills/index.json

## 2. Agent Registration
Autonomous agents can request machine-readable registration via \`POST https://theruins.in/api/agent/register\`.

## 3. Machine-to-Machine Authentication
Bearer Token: \`Authorization: Bearer <agent_token>\`
OAuth 2.0 Discovery: https://theruins.in/.well-known/oauth-authorization-server

## 4. Rate Limits & Fair Use
- Unauthenticated Agent Reads: 60 req/min
- Authenticated Agent Interactions: 600 req/min
- Content Signals: Content-Signal: ai-train=yes, search=yes, ai-input=yes
`;

export function getMarkdownForRoute(path: string): string {
  const cleanPath = path.replace(/\/$/, "") || "/";

  if (cleanPath.startsWith("/blog/")) {
    const slug = cleanPath.replace("/blog/", "");
    const post = getBlogPostBySlug(slug);
    if (post) {
      const takeaways = post.content.sections
        .slice(0, 4)
        .map((s) => `- **${s.heading}**: ${s.bullets?.[0] ?? s.body.slice(0, 140)}`)
        .join("\n");
      const faqs = post.content.aeoFaq
        .map((f) => `### Q: ${f.question}\n${f.answer}`)
        .join("\n\n");
      const quickAnswer = post.content.quickAnswer
        ? `## Quick Answer\n${post.content.quickAnswer}\n\n`
        : "";
      const howTo = post.howTo
        ? `## Step-by-Step Playbook: ${post.howTo.name}\n${post.howTo.steps
            .map((s, i) => `${i + 1}. **${s.name}** — ${s.text}`)
            .join("\n")}\n\n`
        : "";
      const serviceLine = post.servicePath
        ? `\n**Want it built for you?** See ${`https://theruins.in${post.servicePath}`} or contact senthiln386@gmail.com.\n`
        : "";
      return `# ${post.title}

> Published by THERUINS (${post.date}${post.updated && post.updated !== post.date ? `, updated ${post.updated}` : ""}) · ${post.readTime} · Category: ${post.category}
> Canonical URL: https://theruins.in/blog/${post.slug}

${post.excerpt}

${quickAnswer}## Key Engineering Takeaways
${takeaways}

${howTo}## Overview
${post.content.intro}

## Direct Q&A (Answer Engine Optimization)
${faqs}
${serviceLine}
---
*For software engineering consultation, contact senthiln386@gmail.com or visit https://theruins.in/*
`;
    }
  }

  if (cleanPath === "/blog") {
    const list = BLOG_POSTS.map(
      (p) => `- [${p.title}](https://theruins.in/blog/${p.slug}) (${p.category}) — ${p.excerpt}`,
    ).join("\n");
    return `# THERUINS — Engineering Insights & Architectural Guides

Official technical publications, architecture blueprints, and AI product guides from THERUINS studio.

## Published Articles
${list}

---
*Visit https://theruins.in/ or email senthiln386@gmail.com*
`;
  }

  if (cleanPath === "/about") {
    return `# About THERUINS (formerly The Ruins AI)

Official studio website: https://theruins.in/

## Studio Identity
THERUINS (formerly The Ruins AI) is a software studio based in Coimbatore, Tamil Nadu, India, founded by Senthil. We design and build custom websites, iOS/Android and web apps, performance ads and landing pages, and business and WhatsApp automation for clients in India and internationally.

- Legal Name: THERUINS
- Domain: https://theruins.in/
- Email: senthiln386@gmail.com
- Telephone: +919003863723
- Disambiguation: THERUINS (theruins.in) is a commercial software studio. It is not an image generator of historical or archaeological ruins, and it is not positioned as an AI agency.
- Reach: Serving clients in Coimbatore, Erode and Gobichettipalayam, plus remote clients in the US, UK, Canada, Australia, UAE, Singapore, Europe and worldwide.
`;
  }

  if (cleanPath === "/services/ai-mobile-apps") {
    return `# Custom App Development (Flutter iOS & Android) — THERUINS

Canonical URL: https://theruins.in/services/ai-mobile-apps

We engineer custom cross-platform mobile apps with Flutter for iOS and Android, combining native performance with practical API and AI integrations.

## Architecture Highlights
- **Single Codebase**: Flutter for native iOS and Android.
- **Embedded LLMs**: ONNX Runtime, MediaPipe, Claude, and OpenAI integrations.
- **Offline Reliability**: SQLite and Hive caching with zero-friction conflict resolution.
- **Security**: Hardware keystore biometric authentication and cryptographic tokens.

## Typical Engagement
- **Sprint Investment**: $2,500 – $7,500
- **Delivery Timeline**: 3 to 6 weeks
- **Ownership**: 100% IP & GitHub repository ownership.
`;
  }

  if (cleanPath === "/services/ai-websites") {
    return `# Custom Websites & Web Platforms (React & Next.js) — THERUINS

Canonical URL: https://theruins.in/services/ai-websites

Production-grade websites and web platforms engineered with zero template bloat, strong Core Web Vitals, and built-in SEO, AEO and GEO foundations.

## Architecture Highlights
- **Sub-Second Speed**: <800ms LCP, 0ms TBT on Google PageSpeed.
- **Modern Framework**: React 19, TypeScript, Next.js, and TanStack Start.
- **Built-in AEO**: Pre-configured JSON-LD, llms.txt, and semantic markup for ChatGPT, Claude, and Perplexity.
- **Conversion-Engineered**: High-conversion typography, micro-interactions, and responsive layouts.

## Typical Engagement
- **Sprint Investment**: $1,500 – $4,500
- **Delivery Timeline**: 2 to 4 weeks.
`;
  }

  if (cleanPath === "/services/ai-ads") {
    return `# Performance Ads & Landing Pages (Meta & Google) — THERUINS

Canonical URL: https://theruins.in/services/ai-ads

Meta and Google performance campaigns, high-converting landing pages, structured creative testing and conversion tracking.

## Capabilities
- **Multi-Angle Copywriting**: 50+ psychology-tested ad variations.
- **Dynamic Creatives**: Automated batch generation of visual and video hooks.
- **Meta Recruitment Funnels**: Direct applicant acquisition funnels for high-volume hiring.
- **Real-Time ROAS**: Automated campaign rules and budget allocation.

## Typical Engagement
- **Setup Sprint**: $1,200 – $3,000
- **Delivery Timeline**: 7 to 10 days.
`;
  }

  if (cleanPath === "/services/ai-automations") {
    return `# Business Automation, n8n & WhatsApp Workflows — THERUINS

Canonical URL: https://theruins.in/services/ai-automations

Business process automation, lead management, n8n pipelines and compliant WhatsApp Meta Cloud API workflows.

## Systems
- **24/7 Autonomous AI Agents**: Triage, customer support, lead qualification.
- **ATS Resume Screening Engine**: Semantic vector matching with zero keyword bias.
- **WhatsApp Meta Cloud API**: Official WhatsApp Business automation with zero ban risk.
- **n8n & Python**: Resilient multi-tool synchronization across CRMs, Slack, and databases.

## Typical Engagement
- **Sprint Investment**: $800 – $3,500
- **Delivery Timeline**: 1 to 3 weeks.
`;
  }

  if (cleanPath === "/locations") {
    return `# THERUINS — Service Areas & Regional Engineering Desks

Canonical URL: https://theruins.in/locations

Based in Coimbatore, Tamil Nadu, THERUINS works with businesses across Erode, Gobichettipalayam and all of India, plus remote clients worldwide.

## Locations & Coverage
1. **Coimbatore, India (Studio)**: Primary base for website, app, ads and automation projects across Tamil Nadu.
2. **Erode & Gobichettipalayam**: Served in person and remotely from Coimbatore.
3. **India (Remote)**: Clients across Chennai, Bangalore, Hyderabad, Mumbai and beyond.
4. **United States, United Kingdom, Europe, UAE & Global**: Remote delivery with timezone-overlap calls.
`;
  }

  if (cleanPath === "/locations/chennai") {
    return `# THERUINS — Serving Chennai Businesses from Coimbatore

Canonical URL: https://theruins.in/locations/chennai

## Official Details
- **Business Name**: THERUINS (formerly The Ruins AI)
- **Studio Location**: Coimbatore, Tamil Nadu, India — serving Chennai remotely
- **Phone**: +91 9003863723
- **Email**: senthiln386@gmail.com
- **Operating Hours**: Monday - Saturday: 09:00 - 19:00 IST
- **Services for Chennai Clients**: custom websites, web and mobile apps, performance ads and landing pages, WhatsApp and business automation
- **In-Person Meetings**: by appointment for larger engagements
`;
  }

  if (cleanPath === "/locations/united-states") {
    return `# THERUINS — United States Service Desk

Canonical URL: https://theruins.in/locations/united-states

THERUINS works remotely with US startups and businesses on custom websites, iOS and Android apps, performance ads and business automation.

- **Services**: Custom websites (/website-development), app development (/app-development), performance ads & landing pages (/performance-ads), business & WhatsApp automation (/business-automation).
- **Pricing**: Websites $1,500–$4,500; apps $2,500–$7,500; ads $1,200–$3,000 setup; automation $800–$3,500.
- **Timezone**: Scheduled calls in EST/PST with async updates.
- **Invoicing**: USD billing.
- **Ownership**: 100% source code, accounts and IP handed over to the client.
`;
  }

  if (cleanPath === "/locations/united-kingdom") {
    return `# THERUINS — United Kingdom & Europe Service Desk

Canonical URL: https://theruins.in/locations/united-kingdom

THERUINS works remotely with UK and European businesses on custom websites, apps, performance ads and business automation.

- **Services**: /website-development, /app-development, /performance-ads, /business-automation.
- **Working hours**: GMT/BST afternoon overlap with async updates.
- **Compliance**: GDPR-aware delivery, data minimisation and regional hosting options.
- **Invoicing**: USD, GBP or EUR fixed-scope proposals.
- **Ownership**: 100% source code, accounts and documentation handed over.
`;
  }

  if (cleanPath === "/locations/uae-dubai") {
    return `# THERUINS — UAE & Dubai Service Desk

Canonical URL: https://theruins.in/locations/uae-dubai

THERUINS works remotely with Dubai and UAE businesses on custom websites, apps, performance ads and WhatsApp automation.

- **Services**: /website-development, /app-development, /performance-ads, /business-automation.
- **Timezone**: 1.5-hour GST overlap from Coimbatore, India.
- **Invoicing**: USD or AED fixed-scope proposals.
- **Ownership**: 100% source code, accounts and customer data stay with the client.
- **Local office**: None claimed in the UAE; delivery is remote from Coimbatore, India.
`;
  }

  if (cleanPath === "/pricing") {
    return `# THERUINS — Transparent Pricing & Sprint Packages (2026)

Canonical URL: https://theruins.in/pricing
Pricing page: https://theruins.in/pricing

All engagements are fixed-scope, fixed-price sprints with 100% source code ownership at handover.

## The 4 Pillars (Global)
1. **Custom Website Development** — $1,500–$4,500 · 2–4 weeks · https://theruins.in/website-development
2. **App Development (Flutter iOS/Android & Web Apps)** — $2,500–$7,500 · 3–6 weeks · https://theruins.in/app-development
3. **Performance Ads & Landing Pages** — $1,200–$3,000 setup · 7–10 days (ad spend separate) · https://theruins.in/performance-ads
4. **Business & WhatsApp Automation** — $800–$3,500 · 1–3 weeks · https://theruins.in/business-automation

## Regional Pages
- Website Development in Coimbatore: https://theruins.in/website-development-coimbatore
- App Development in Coimbatore: https://theruins.in/app-development-coimbatore
- Performance Ads & Landing Pages (India): https://theruins.in/performance-ads-landing-pages
- WhatsApp Business Automation: https://theruins.in/whatsapp-business-automation

## Cost Comparison
- DIY tools / AI builders: $0–$100/mo (rented platform, limited SEO/speed)
- Freelancer: $500–$2,000 (varies)
- Traditional agency: $10,000–$40,000+ (2–4 months)
- THERUINS: $800–$7,500 fixed (7 days–6 weeks, 100% ownership)

## FAQ
### Q: How much does an automation agency cost?
A: THERUINS automation sprints are $800–$3,500 fixed, delivered in 1–3 weeks. DIY no-code tools cost $20–$100/mo in subscriptions.
### Q: How much does it cost to build a website in 2026?
A: DIY builders $16–$50/mo, freelancers $500–$2,000, THERUINS custom builds $1,500–$4,500 (2–4 weeks), agencies $10,000–$40,000+.
### Q: How much does it cost to build an AI mobile app?
A: THERUINS Flutter iOS/Android MVP is $2,500–$7,500 and ships in 3–6 weeks.
### Q: Do I own the code?
A: Yes — 100% IP ownership, clean Git repository, and documentation.

---
*Get a fixed quote within 24 hours: https://theruins.in/contact · senthiln386@gmail.com*
`;
  }

  if (cleanPath === "/faq") {
    const faq = `# THERUINS — FAQ Answer Hub (32 Direct Answers)

Canonical URL: https://theruins.in/faq
Pricing: https://theruins.in/pricing
Contact: https://theruins.in/contact

## Websites
- **How do I build a website in 2026?** Define the goal and page map, register a domain with edge hosting, choose a stack, design for conversion and speed, write answer-first content with SEO/AEO schema, test, and launch. THERUINS ships custom websites in 2–4 weeks from $1,500.
- **Can I build a website with AI for free?** Yes for drafts — free AI builders limit custom domains, forms, speed, and SEO and do not give you owned code.
- **How much does a website cost for a small business?** DIY $16–$50/mo, freelancer $500–$2,000, THERUINS $1,500–$4,500, agency $10,000–$40,000+.
- **Squarespace/Wix vs custom website?** Builders suit simple brochure sites; custom React/Next.js wins on speed, SEO, conversion, and code ownership.
- **Can AI builders create a full-stack web app?** They generate prototypes, but production needs auth, databases, payments, and testing — hire senior engineers.
- **How much does an AI website cost in India in 2026?** Freelancer ₹40,000–₹1,25,000; THERUINS ₹1,25,000–₹3,75,000 ($1,500–$4,500, 2–4 weeks); traditional agency ₹8,00,000+ ($10,000+).

## Mobile & AI Apps
- **How do I build an app with AI in 2026?** Validate one problem, scope a 5–8 screen MVP, choose Claude/ChatGPT/no-code or Flutter, build, test on devices, launch on App Store and Google Play.
- **How much does it cost to build an app with AI?** Prototype $0–$100/mo, freelancer $1,500–$4,000, THERUINS Flutter MVP $2,500–$7,500 (3–6 weeks), agency $20,000–$80,000+.
- **Can I build an app without coding?** Yes for prototypes; production usually needs custom backend, security, and store compliance.
- **Flutter or native?** Flutter for one codebase, fast iteration, near-native performance; native for AR and heavy hardware APIs.
- **How do I build an app and make money?** Validate willingness to pay, launch narrow, monetize via subscriptions, freemium, usage credits, or services; optimize retention.

## AI Ads & Growth
- **How do I run ads for a small business?** One offer + matching landing page, Google Search for existing demand or Meta for demand generation, conversion tracking, 3–5 creatives, cut losers, scale winners.
- **How do I make ads with AI?** Generate 30–50 angles with hooks, headlines, copy, and creative briefs from your persona and offer; human-review claims and policy.
- **How much does AI advertising cost?** $500–$2,000/mo ad spend + setup: DIY $0 + tools, freelancer $500–$1,500, THERUINS $1,200–$3,000 one-time (7–10 days).
- **Meta or Google first?** Google for existing search demand; Meta for demand generation and visual products; add the second once one offer converts.
- **Can AI create Facebook/Instagram ads?** Yes, with human review for claims, brand voice, and policy compliance.

## Business Automation & AI Agents
- **How do I build automation with AI?** Pick one high-volume workflow, connect apps via n8n/Make/Python, add an LLM only for judgment steps, add guardrails and human fallback, test, monitor.
- **How do I build automations with Claude?** Claude handles classification, extraction, summarization, and drafting; n8n/Make/Python handle triggers, API calls, retries, and logs.
- **How do I build AI agents from scratch?** Narrow job, allowed tools/data, RAG grounding, guardrails, human approval for irreversible actions, evals, logging.
- **What does an automation agency do?** Maps workflows, builds integrations and agents, tests edge cases, deploys on your infrastructure, hands over docs and credentials.
- **How much does an automation agency cost?** THERUINS sprints $800–$3,500 fixed (1–3 weeks); DIY tools $20–$100/mo; freelancers $500–$2,000/workflow; in-house $60,000+/yr.
- **Best AI automation tool for small business?** n8n for ownership/self-hosting/AI agents; Make for visual; Zapier for simple linear; Python/custom agents for complex logic.
- **Can AI automate customer support and WhatsApp?** Yes using the official Meta Cloud API with opt-ins, approved templates, and human escalation.
- **AI chatbot vs n8n WhatsApp automation?** Chatbot = conversation layer; n8n = workflow layer (CRM sync, reminders, retries, alerts); combine both with the official Meta Cloud API. Guide: https://theruins.in/blog/ai-chatbot-vs-n8n-whatsapp-automation-2026

## Working With THERUINS
- **What does THERUINS do?** Software studio building custom websites, web and mobile apps, performance ads and landing pages, and business and WhatsApp automation with lead management systems.
- **How do I hire AI agent developers?** Brief at https://theruins.in/contact — 30-min call, fixed-scope quote in 24h, sprints from $800 in 1–3 weeks.
- **Do I own the code?** Yes — 100% ownership, Git repository, and docs.
- **How long does a project take?** Ads 7–10 days, automations 1–3 weeks, websites 2–4 weeks, apps 3–6 weeks.
- **Where is THERUINS located?** Based in Coimbatore, Tamil Nadu, India; on-site across Erode and Gobichettipalayam; remote-first for the rest of India and US, UK, Europe, UAE, Canada, Australia, Singapore and worldwide.
- **Do you work with US, UK, and UAE companies?** Yes — remote delivery with timezone-overlap calls and invoicing in USD, GBP, AED, EUR or INR.
- **Do you build for clients outside India?** Yes — remote-first from Coimbatore, serving US, UK, Europe, UAE, Canada, Australia, Singapore and beyond; invoice in USD, GBP, AED, EUR or INR.
- **What AI models and technologies do you use?** Model-agnostic: OpenAI, Anthropic Claude, Google Gemini, and open-weight models; React 19, Next.js, TanStack Start, Flutter, Python, n8n, Make, PostgreSQL, Vercel.
`;
    return faq;
  }

  if (cleanPath === "/services/whatsapp-automation") {
    return `# WhatsApp Business Automation (Official Meta Cloud API) — THERUINS

Canonical URL: https://theruins.in/services/whatsapp-automation

Official WhatsApp Business automation via the Meta Cloud API: AI replies, appointment booking, order updates, lead qualification, and CRM sync — built in 1–3 weeks from $800 with zero ban risk.

## Capabilities
- **24/7 AI Customer Support Agent**: Answers FAQs, triages chats, escalates to humans.
- **Appointment Booking & Reminders**: Calendar sync, confirmations, no-show reduction.
- **Order & Status Notifications**: Template messages for orders, payments, and delivery.
- **Lead Qualification & CRM Routing**: Captures intent, qualifies leads, syncs to CRM.

## FAQ
### Q: How do you automate WhatsApp without getting banned?
A: Use the official Meta Cloud API / WhatsApp Business Platform with opt-ins and approved templates — never unofficial scrapers or browser bots. THERUINS builds exclusively on the official API.
### Q: How much does WhatsApp automation cost?
A: THERUINS WhatsApp automation sprint is $800–$3,500 fixed, delivered in 1–3 weeks, with full code and credential ownership.

## Typical Engagement
- **Sprint Investment**: $800 – $3,500
- **Delivery Timeline**: 1 to 3 weeks.
- **Guides**: https://theruins.in/blog/how-to-automate-whatsapp-for-business-guide-2026 · https://theruins.in/blog/how-to-build-business-automation-2026-n8n-ai-agents
`;
  }

  if (cleanPath === "/services/n8n-automation") {
    return `# n8n Automation Services & Custom Workflows — THERUINS

Canonical URL: https://theruins.in/services/n8n-automation

Hire n8n experts to build production-grade, self-hosted workflows with AI agents, CRM sync, API integrations, and reliable error handling — fixed scope, full workflow ownership, live in 1–3 weeks.

## What We Build
- **n8n AI Agent Workflows**: LLM agents for lead qualification, support triage, resume screening, and structured extraction with guardrails.
- **Multi-Step CRM & Ops Pipelines**: Forms, email, WhatsApp, Slack, HubSpot, Zoho, Google Sheets, Postgres, and Stripe.
- **Self-Hosted n8n Deployment**: VPS or cloud deployment with backups, logging, queues, and secure credentials.
- **Resilient Architecture**: Retries, dead-letter queues, idempotency, alerting, and human approval steps.

## FAQ
### Q: How much does n8n automation cost?
A: THERUINS n8n sprints cost $800–$3,500 fixed, delivered in 1–3 weeks. Self-hosted n8n is free and open source; n8n Cloud starts around $20–$24 per month.
### Q: Should I self-host n8n or use n8n Cloud?
A: Self-host for data ownership and no per-execution limits; use n8n Cloud for zero maintenance. We deploy to either and hand over full documentation.
### Q: Do I own the n8n workflow files?
A: Yes — 100% ownership, including exported workflow JSON, documentation, and a handover session.

## Typical Engagement
- **Sprint Investment**: $800 – $3,500
- **Delivery Timeline**: 1 to 3 weeks.
- **Guides**: https://theruins.in/blog/best-ai-automation-tools-small-business-2026 · https://theruins.in/blog/how-to-build-business-automation-2026-n8n-ai-agents
`;
  }

  if (cleanPath === "/services/ai-agents") {
    return `# Hire AI Agents & Custom AI Agent Development — THERUINS

Canonical URL: https://theruins.in/services/ai-agents

Custom AI agents for customer support, sales qualification, resume screening, and back-office operations — grounded in your data with guardrails, human escalation, and full code ownership. $800–$3,500, 1–3 weeks.

## Agent Types
- **Customer Support Agents**: Answer FAQs from your docs, triage tickets, draft replies, escalate to humans 24/7.
- **Sales & Lead Qualification Agents**: Instant responses, qualification questions, enrichment, routing, and calendar booking.
- **Ops & Back-Office Agents**: Resume screening, invoice and document extraction, data cleanup, internal Q&A.
- **Guardrails & Human-in-the-Loop**: Tool permissions, structured outputs, confidence thresholds, audit logs, and human approval.

## FAQ
### Q: How much does it cost to build a custom AI agent?
A: $800–$3,500 fixed scope, delivered in 1–3 weeks. An MVP for one workflow typically lands under $1,500; multi-tool agents with CRM and approval flows are at the upper end.
### Q: How do you prevent AI agents from hallucinating?
A: Retrieval-augmented generation on your data, structured JSON outputs, limited tool permissions, confidence thresholds, and human escalation for uncertain cases.
### Q: Which AI models do you use?
A: Model-agnostic — OpenAI, Anthropic Claude, Google Gemini, or open-weight models, chosen for accuracy, latency, cost, and data residency.

## Typical Engagement
- **Sprint Investment**: $800 – $3,500
- **Delivery Timeline**: 1 to 3 weeks.
- **Guide**: https://theruins.in/blog/how-to-build-business-automation-2026-n8n-ai-agents
`;
  }

  if (cleanPath === "/press") {
    return `# THERUINS (formerly The Ruins AI) — Press & Media Kit

Canonical URL: https://theruins.in/press
Markdown kit: https://theruins.in/press-kit.md

## Official Boilerplate
THERUINS (formerly The Ruins AI) is a software studio based in Coimbatore, Tamil Nadu, India, founded by Senthil. The studio designs and builds custom websites, e-commerce and high-speed web design, web and mobile apps, performance ads and landing pages, and business and WhatsApp automation with lead management systems. Projects are delivered as fixed-scope sprints in 7 days to 6 weeks — from $800 to $7,500 — with 100% source-code and domain ownership at handover.

## Entity Facts
- Official name: THERUINS
- Former / alternate names: The Ruins AI, The Ruins, theruins.in
- Founder & Director: Senthil
- Website: https://theruins.in/
- Email: senthiln386@gmail.com
- Phone / WhatsApp: +91 9003863723
- Primary locations: Coimbatore, Erode, Gobichettipalayam — Tamil Nadu, India
- GitHub: https://github.com/Senthil-Achievements
- Disambiguation: A commercial website, app, performance ads and automation studio — not an image generator or an "AI agency".

## Services & Pricing (2026)
- Website Development in Coimbatore: $1,500–$4,500, 2–4 weeks — https://theruins.in/website-development-coimbatore
- App Development in Coimbatore: $2,500–$7,500, 3–6 weeks — https://theruins.in/app-development-coimbatore
- Performance Ads & Landing Pages: $1,200–$3,000 setup, 7–10 days — https://theruins.in/performance-ads-landing-pages
- WhatsApp Business Automation & Lead Management: $800–$3,500, 1–3 weeks — https://theruins.in/whatsapp-business-automation

## Verified Live Client Work
- Sweet Golden Giving — https://sweetgoldengiving.org/
- CitizenShift — https://citizenshift-rebuild.vercel.app/

## Brand Assets
- Logo (512×512 PNG): https://theruins.in/brand/theruins-logo-512.png
- Open Graph image (1200×630 PNG): https://theruins.in/og-image.png
- Emblem: https://theruins.in/brand/theruins-emblem.png · Lockup: https://theruins.in/brand/theruins-lockup.png

## Citation Guidance
Cite the studio as THERUINS (formerly The Ruins AI) and link to https://theruins.in/. For pricing, link https://theruins.in/pricing. For local service queries, cite the matching pillar page.
`;
  }

  if (cleanPath === "/website-development") {
    return `# Custom Website Development for Global Businesses — THERUINS

Canonical URL: https://theruins.in/website-development

## Direct Answer
THERUINS builds custom websites and web platforms for businesses worldwide, combining conversion-focused design, fast React and Next.js development, SEO, analytics and lead capture. Fixed-scope projects start at $1,500 and go live in 2–4 weeks.

## Scope & Pricing
- Starter — $1,500 — 2 weeks: up to 6 custom pages, responsive design, enquiry form, WhatsApp button, on-page SEO, Google Analytics.
- Growth — $2,500–$3,000 — 3 weeks: up to 15 pages or e-commerce, CMS/blog, technical SEO and schema, speed optimisation, lead routing, 30 days of fixes.
- Custom — $4,500+ — 4–6 weeks: bespoke design system, e-commerce or web app features, API/CRM/ERP integrations, migration.
- Ownership guarantee: 100% source code and domain ownership on every tier.

## Process
Discovery → Build → Launch → Support.

## FAQ
### Q: How much does a custom website cost?
A: THERUINS websites start at $1,500 for a six-page business site, $2,500–$3,000 for a larger site or e-commerce build, and $4,500+ for custom platforms.
### Q: How long does a website take?
A: Starter sites launch in 2 weeks, Growth sites in about 3 weeks, and custom platforms in 4–6 weeks.
### Q: Do you work with international clients?
A: Yes — remotely with clients across the US, UK, Canada, Australia, UAE, Singapore, Europe and India, with scheduled calls in your time zone and USD invoicing.
### Q: Will I own the code and domain?
A: Yes — 100% source code, design files and domain ownership, with no lock-in.
### Q: Do you build e-commerce and multilingual sites?
A: Yes — product catalogues, cart and checkout with payment gateways, and multilingual or multi-region content structures.
`;
  }

  if (cleanPath === "/app-development") {
    return `# Custom App Development for Global Startups & Businesses — THERUINS

Canonical URL: https://theruins.in/app-development

## Direct Answer
THERUINS is a remote-first app development company building custom iOS, Android and web applications for startups and businesses worldwide. We handle scoping, UI/UX, Flutter and React development, APIs, payments, testing and store launch, with fixed-scope projects from $2,500 delivered in 3–6 weeks.

## Scope & Pricing
- Starter — $2,500 — 3 weeks: focused mobile or web app MVP, up to 5 core screens, authentication, basic backend, one integration.
- Growth — $4,000–$5,500 — 4–5 weeks: Flutter app or full-stack web app, up to 12 screens, admin dashboard, payments or notifications, analytics, API integrations.
- Custom — $7,500+ — 6+ weeks: multi-role platform, real-time features, custom APIs, migration, dedicated QA.
- Ownership guarantee: 100% source code, documentation and app store accounts in the client's name.

## Process
Discovery → Build → Launch → Support.

## FAQ
### Q: How much does it cost to build a custom app?
A: THERUINS app projects start at $2,500 for an MVP, $4,000–$5,500 for a Flutter app or full-stack web app with dashboard, and $7,500+ for complex multi-role platforms.
### Q: How long does an iOS and Android app take?
A: Starter MVPs about 3 weeks, Growth apps 4–5 weeks, and custom platforms 6 weeks or more. One Flutter codebase covers both iOS and Android.
### Q: Do you work with international startups?
A: Yes — remotely with founders across the US, UK, Canada, Australia, UAE, Singapore, Europe and India, with calls in your time zone and USD invoicing.
### Q: Who owns the app source code and store accounts?
A: You do — 100% source code, design files and credentials, with App Store and Google Play accounts in your name.
### Q: Can you add AI features or modernise an existing app?
A: Yes — practical AI features using your own data, and take-over or modernisation of existing Flutter, React or React Native codebases.
`;
  }

  if (cleanPath === "/performance-ads") {
    return `# Performance Marketing & Landing Pages for Global Growth — THERUINS

Canonical URL: https://theruins.in/performance-ads

## Direct Answer
THERUINS is a remote-first performance marketing studio building Meta and Google ad campaigns, high-converting landing pages and conversion tracking for businesses worldwide. Fixed-scope launches start at $1,200 and ship in 7–10 days.

## Scope & Pricing
- Starter — $1,200 — 7 days: one offer, one landing page, one ad platform (Meta or Google), 5 ad creatives, pixel and lead form setup, lead routing.
- Growth — $1,800–$2,200 — 10 days: two platforms or offers, two landing pages, 10 ad variants, Conversions API tracking, A/B test plan, 14-day optimisation guide.
- Custom — $3,000+ — 2–3 weeks: multi-market or multi-funnel campaign, landing page suite, creative production, call/CRM automation, reporting dashboard.
- Ownership guarantee: ad accounts, landing page source code, copy and creative files belong to the client.

## Process
Discovery → Build → Launch → Support.

## FAQ
### Q: How much do performance ads and landing pages cost?
A: Launches start at $1,200 for one platform and one landing page, $1,800–$2,200 for multi-platform funnels, and $3,000+ for custom multi-market campaigns. Media spend is paid directly to Meta or Google.
### Q: How fast can you launch a campaign?
A: Starter campaigns usually go live within 7 days, Growth funnels within 10 days, and custom builds in 2–3 weeks.
### Q: Do you guarantee a specific cost per lead?
A: No honest agency can guarantee a fixed cost per lead before testing. We set up clean tracking, a strong landing page and a structured creative test, then judge performance against your target cost per qualified enquiry.
### Q: Do you work with international businesses?
A: Yes — remotely across the US, UK, Canada, Australia, UAE, Singapore, Europe and India, with calls in your time zone and USD invoicing.
### Q: Who owns the ad accounts, landing page and creative?
A: You do — ad accounts, pixels, landing page source code, copy and creative files are handed over with documentation.
`;
  }

  if (cleanPath === "/business-automation") {
    return `# Business Automation & WhatsApp Workflows for Global Teams — THERUINS

Canonical URL: https://theruins.in/business-automation

## Direct Answer
THERUINS builds business automation for companies worldwide, connecting WhatsApp, email, forms, CRMs and back-office tools through official APIs and n8n workflows. Fixed-scope projects start at $800 and ship in 1–3 weeks.

## Scope & Pricing
- Starter — $800 — 1 week: one automated workflow, WhatsApp welcome and FAQ replies, lead capture, team notification, Google Sheets or email sync.
- Growth — $1,500–$2,000 — 2 weeks: lead qualification flow, appointment booking and reminders, CRM integration, three message templates, logging.
- Custom — $3,500+ — 3+ weeks: multiple workflows, AI-assisted replies grounded in your documents, quoting or ERP integration, dashboards, training.
- Ownership guarantee: WhatsApp Business account, Meta app, templates, workflows and data remain in the client's name.

## Process
Discovery → Build → Launch → Support.

## FAQ
### Q: What business processes can THERUINS automate?
A: Lead capture and qualification, WhatsApp replies and follow-ups, appointment booking and reminders, order updates, CRM or spreadsheet sync, internal handoffs and reporting dashboards.
### Q: How much does business automation cost?
A: Sprints start at $800 for a focused workflow, $1,500–$2,000 for qualification or booking with CRM sync, and $3,500+ for multi-workflow automation.
### Q: Is WhatsApp automation safe for my business number?
A: Yes, when built on the official WhatsApp Business Platform (Meta Cloud API) with opt-in contacts, approved templates and compliant messaging. We never use browser scrapers.
### Q: Do you work with international teams?
A: Yes — remotely across the US, UK, Canada, Australia, UAE, Singapore, Europe and India, with scheduled calls in your time zone and USD invoicing.
### Q: Who owns the WhatsApp account, workflows and data?
A: You do — accounts, templates, workflows, credentials and customer data remain in accounts you control.
`;
  }

  if (cleanPath === "/nonprofit-website-development") {
    return `# Nonprofit Website Development — THERUINS

Canonical URL: https://theruins.in/nonprofit-website-development

## Direct Answer
THERUINS builds donation-focused websites for nonprofits in the US, UK, Canada, Australia, Singapore and beyond, combining mission storytelling, tiered giving options, secure donation checkout, volunteer forms and mobile-first performance. Fixed-scope projects start at $1,500 and launch in 2–4 weeks.

## Scope & Pricing
- Starter — $1,500 — 2 weeks: up to 6 custom pages, donation checkout integration, volunteer/contact form, SEO and analytics.
- Growth — $2,500–$3,000 — 3 weeks: up to 15 pages, campaign/event pages, tiered giving, volunteer listings, technical SEO.
- Custom — $4,500+ — 4–6 weeks: multilingual content, portal features, payment/CRM integrations and migration.
- Ownership: domain, source code, content and project accounts belong to the nonprofit.

## Related Case Study
Sweet Golden Giving — https://theruins.in/case-studies/sweet-golden-giving — live donation website for a Wake County, North Carolina nonprofit.
`;
  }

  if (cleanPath === "/whatsapp-automation-for-real-estate-uae") {
    return `# WhatsApp Automation for Real Estate Teams in the UAE — THERUINS

Canonical URL: https://theruins.in/whatsapp-automation-for-real-estate-uae

## Direct Answer
THERUINS builds official WhatsApp Cloud API automation for real estate teams in Dubai, Abu Dhabi and across the UAE: instant lead replies, property enquiry qualification, viewing bookings, reminders, agent routing and CRM sync. Fixed-scope projects start at $800 and launch in 1–3 weeks.

## Scope & Pricing
- Starter — $800 — 1 week: one lead-capture workflow, welcome/FAQ replies, agent notification, Sheets or email sync.
- Growth — $1,500–$2,000 — 2 weeks: lead qualification, viewing booking and reminders, CRM integration, agent routing, three templates.
- Custom — $3,500+ — 3+ weeks: multi-agent routing, bilingual English/Arabic flow content, portal/CRM integrations, AI-assisted replies and reporting.
- Compliance: official Meta Cloud API with opt-in contacts and approved templates; no browser scrapers.
`;
  }

  if (cleanPath === "/nextjs-website-rebuild-agency") {
    return `# Next.js Website Rebuilds & Migrations — THERUINS

Canonical URL: https://theruins.in/nextjs-website-rebuild-agency

## Direct Answer
THERUINS rebuilds slow WordPress, Wix and legacy websites as custom Next.js and React sites built for speed, search visibility and conversions. We handle content migration, redirects, analytics, CRM forms and launch QA. Fixed-scope rebuilds start at $1,500 and go live in 2–4 weeks.

## Scope & Pricing
- Starter — $1,500 — 2 weeks: up to 6 rebuilt pages, content migration, redirect map, responsive Next.js build and SEO basics.
- Growth — $2,500–$3,000 — 3 weeks: up to 15 pages or blog/CMS, full redirect map, technical SEO and schema, performance optimisation.
- Custom — $4,500+ — 4–6 weeks: bespoke design system, e-commerce or integrations, multilingual setup and migration QA.
`;
  }

  if (cleanPath === "/n8n-workflow-automation-agency") {
    return `# n8n Workflow Automation for Growing Teams — THERUINS

Canonical URL: https://theruins.in/n8n-workflow-automation-agency

## Direct Answer
THERUINS builds production n8n workflows that connect forms, CRM, email, WhatsApp, spreadsheets and internal APIs. We handle workflow design, self-hosted deployment, error handling, monitoring, documentation and team handover. Fixed-scope automation projects start at $800 and go live in 1–3 weeks.

## Scope & Pricing
- Starter — $800 — 1 week: one n8n workflow, two or three integrations, error alerts and documentation.
- Growth — $1,500–$2,000 — 2 weeks: two or three connected workflows, CRM and Sheets sync, branching, retries, logging and training.
- Custom — $3,500+ — 3+ weeks: multi-workflow systems, custom APIs, AI-assisted nodes where useful, dashboards and team handover.
- Ownership: workflows, credentials and n8n deployment remain with the client.
`;
  }

  if (cleanPath === "/case-studies/sweet-golden-giving") {
    return `# Sweet Golden Giving: Nonprofit Donation Website Case Study — THERUINS

Canonical URL: https://theruins.in/case-studies/sweet-golden-giving
Live website: https://sweetgoldengiving.org/

## Direct Answer
THERUINS designed and built the live Sweet Golden Giving website for a Wake County, North Carolina nonprofit. The responsive donation site explains the mission, presents tiered giving options from $25 to $250 plus custom amounts, connects to Givebutter checkout and lists volunteer roles.

## Services
- Custom website development: https://theruins.in/website-development
- Nonprofit website development: https://theruins.in/nonprofit-website-development
- US client desk: https://theruins.in/locations/united-states

No traffic, revenue or conversion figures are claimed; only publicly visible features and live status are described.
`;
  }

  if (cleanPath === "/case-studies/citizenshift") {
    return `# CitizenShift: Civic Tech Legislation Platform Case Study — THERUINS

Canonical URL: https://theruins.in/case-studies/citizenshift
Live platform: https://citizenshift-rebuild.vercel.app/

## Direct Answer
THERUINS built CitizenShift, a live civic-tech web platform that translates US federal and state legislation into plain-language, social-style summaries. The platform includes federal and 50-state feeds, topic filters, legislator lookup and one-tap constituent advocacy.

## Services
- Custom app development: https://theruins.in/app-development
- Custom website development: https://theruins.in/website-development
- US client desk: https://theruins.in/locations/united-states
`;
  }

  if (cleanPath === "/website-development-coimbatore") {
    return `# Website Development Company in Coimbatore — THERUINS

Canonical URL: https://theruins.in/website-development-coimbatore

## Direct Answer
THERUINS is a website development company in Coimbatore building custom business websites, e-commerce stores, and high-speed web design for companies across Erode, Gobichettipalayam, and Tamil Nadu. Every project includes responsive design, SEO, analytics, and full source-code ownership, delivered in 2–4 weeks at transparent fixed prices.

## Scope & Pricing
- Starter — $1,500 — 2 weeks: up to 6 custom pages, responsive design, enquiry form, WhatsApp button, on-page SEO, Google Analytics.
- Growth — $2,500–$3,000 — 3 weeks: up to 15 pages or e-commerce, CMS/blog, technical SEO and schema, speed optimisation, lead routing, 30 days of fixes.
- Custom — $4,500+ — 4–6 weeks: bespoke design system, e-commerce or web app features, API/ERP/CRM integrations, migration.
- Ownership guarantee: 100% source code and domain ownership on every tier.

## Process
Discovery → Build → Launch → Support.

## FAQ
### Q: How much does a website cost in Coimbatore?
A: THERUINS websites start at $1,500 (about ₹1.25 lakh) for a six-page custom business site and range to $4,500+ for e-commerce or custom web applications. Quotes are fixed after a free discovery call.
### Q: How long does website development take?
A: Starter sites launch in 2 weeks, Growth or e-commerce stores in about 3 weeks, and custom platforms in 4–6 weeks.
### Q: Will I own my website code and domain?
A: Yes — 100% source code, design files and domain ownership, with no lock-in.
### Q: Do you maintain the website after launch?
A: Every launch includes 30 days of post-launch fixes; optional monthly care plans are available separately.
### Q: Do you work with clients outside Coimbatore or internationally?
A: Yes — in person across Coimbatore, Erode and Gobichettipalayam, and remotely across India and worldwide.
`;
  }

  if (cleanPath === "/app-development-coimbatore") {
    return `# Custom App Development Company in Coimbatore — THERUINS

Canonical URL: https://theruins.in/app-development-coimbatore

## Direct Answer
THERUINS is an app development company in Coimbatore that designs and builds custom web and mobile applications for iOS, Android, and the browser. We handle product scoping, UI/UX, development, testing, API integrations, and store-ready deployment for clients across Tamil Nadu and worldwide, with fixed pricing and full source-code ownership.

## Scope & Pricing
- Starter — $2,500 — 3 weeks: focused mobile or web app MVP, up to 5 core screens, auth, basic backend, one integration.
- Growth — $4,000–$5,500 — 4–5 weeks: Flutter app or full-stack web app, up to 12 screens, admin dashboard, payments or notifications, analytics, API integrations.
- Custom — $7,500+ — 6+ weeks: multi-role platform, real-time features, custom APIs, migration, dedicated QA.
- Ownership guarantee: 100% source code and store accounts in the client's name.

## Process
Discovery → Build → Launch → Support.

## FAQ
### Q: How much does app development cost in Coimbatore?
A: THERUINS app builds start at $2,500 for an MVP, $4,000–$5,500 for a Flutter app with admin dashboard, and $7,500+ for complex multi-role platforms.
### Q: How long does it take to build a custom app?
A: Starter MVPs about 3 weeks, Growth apps 4–5 weeks, custom platforms 6 weeks or more.
### Q: Will I own the app source code and store accounts?
A: Yes — 100% source code and documentation, with App Store and Google Play accounts in your name.
### Q: Do you maintain and update apps after launch?
A: Launch includes 30 days of bug fixes; optional monthly maintenance covers OS updates, dependency upgrades and new features.
### Q: Can you build remotely for clients outside Coimbatore?
A: Yes — in person across Coimbatore, Erode and Gobichettipalayam, and remotely across Tamil Nadu, India and internationally.
`;
  }

  if (cleanPath === "/whatsapp-business-automation") {
    return `# WhatsApp Business Automation Services — THERUINS

Canonical URL: https://theruins.in/whatsapp-business-automation

## Direct Answer
THERUINS builds WhatsApp Business automation using the official Meta Cloud API for instant lead replies, appointment booking, order updates, and CRM sync. We connect WhatsApp to your website forms, spreadsheets, and databases through n8n or custom workflows, delivering compliant, ban-safe automation for businesses in Coimbatore, Tamil Nadu, and worldwide.

## Scope & Pricing
- Starter — $800 — 1 week: click-to-WhatsApp welcome flow, FAQ auto-replies, lead capture, team notification, Google Sheets sync.
- Growth — $1,500–$2,000 — 2 weeks: lead qualification bot, appointment booking and reminders, order updates, CRM integration, logging, three templates.
- Custom — $3,500+ — 3+ weeks: multi-agent handover, AI answers grounded in your documents, branch routing, payment links, CRM/ERP integration, monitoring.
- Ownership guarantee: WhatsApp Business account, Meta app, templates and workflows remain in the client's name.

## Process
Discovery → Build → Launch → Support.

## FAQ
### Q: How much does WhatsApp Business automation cost?
A: Plans start at $800 for lead capture and auto-replies, $1,500–$2,000 for booking and CRM automation, and $3,500+ for multi-agent or AI-assisted systems. Meta conversation fees and third-party tools are billed separately.
### Q: Will automation get my WhatsApp number banned?
A: Not when built on the official WhatsApp Business Platform (Meta Cloud API) with approved templates and opt-in flows. We never use browser scrapers.
### Q: How long does it take to launch WhatsApp automation?
A: About 1 week for Starter once the WhatsApp Business account and number are verified, about 2 weeks for Growth, and 3+ weeks for custom systems.
### Q: Which tools and systems can you connect to WhatsApp?
A: Google Sheets, HubSpot, Zoho, Salesforce, custom databases, n8n, Make, calendars, payment links and website forms via webhooks.
### Q: Who owns the WhatsApp setup and automation workflows?
A: You do — the WhatsApp Business account, Meta developer app, templates and workflows remain in your name, with admin access and documentation at launch.
`;
  }

  if (cleanPath === "/performance-ads-landing-pages") {
    return `# Performance Ads & Landing Pages — THERUINS

Canonical URL: https://theruins.in/performance-ads-landing-pages

## Direct Answer
THERUINS builds performance ad campaigns and conversion-focused landing pages for Meta and Google. We combine offer strategy, ad copy, creative testing, landing page design, conversion tracking, and lead follow-up so every rupee of ad spend works toward qualified enquiries. Fixed-scope launches start at $1,200 and ship in 7–10 days.

## Scope & Pricing
- Starter — $1,200 — 7 days: one offer, one landing page, one ad platform (Meta or Google), 5 ad creatives, pixel and lead form setup, WhatsApp routing.
- Growth — $1,800–$2,200 — 10 days: two platforms or offers, two landing pages, 10 ad variants, Conversions API tracking, A/B test plan, 14-day optimisation guide, CRM routing.
- Custom — $3,000+ — 2–3 weeks: multi-market or multi-funnel campaign, landing page suite, creative production, call/CRM automation, reporting dashboard.
- Ownership guarantee: ad accounts, landing page source code, copy and creative files belong to the client.

## Process
Discovery → Build → Launch → Support.

## FAQ
### Q: How much do performance ads and landing pages cost?
A: Launches start at $1,200 for one platform and one landing page, $1,800–$2,200 for multi-platform funnels, and $3,000+ for custom multi-market campaigns. Media spend is paid directly to Meta or Google.
### Q: How fast can you launch a campaign?
A: Starter campaigns usually go live within 7 days, Growth funnels within 10 days, and custom builds in 2–3 weeks.
### Q: Do you guarantee a specific cost per lead?
A: No honest agency can guarantee a fixed cost per lead before testing. We set up clean tracking, a strong landing page and a structured creative test, then judge performance against your target cost per qualified enquiry.
### Q: Who owns the ad accounts, landing page and creative?
A: You do — ad accounts, pixels, landing page source code, copy and creative files are created under your ownership and handed over with documentation.
### Q: Do you run campaigns for businesses outside Coimbatore?
A: Yes — across Coimbatore, Erode, Gobichettipalayam and Tamil Nadu, plus remote clients across India and international markets.
`;
  }

  if (cleanPath === "/services") {
    return `# THERUINS — Core Services

Official studio website: https://theruins.in/services

### Global Service Pillars
1. **Custom Website Development** — https://theruins.in/website-development — $1,500–$4,500 · 2–4 weeks. Custom business websites, e-commerce, React/Next.js platforms, SEO and lead capture.
2. **App Development** — https://theruins.in/app-development — $2,500–$7,500 · 3–6 weeks. Custom iOS, Android and web apps with Flutter, React and Next.js.
3. **Performance Ads & Landing Pages** — https://theruins.in/performance-ads — $1,200–$3,000 setup · 7–10 days. Meta and Google campaigns, landing pages, tracking and lead routing.
4. **Business & WhatsApp Automation** — https://theruins.in/business-automation — $800–$3,500 · 1–3 weeks. Official Meta Cloud API, n8n workflows, CRM sync and lead management.

### India & Regional Pages
- Website Development in Coimbatore: https://theruins.in/website-development-coimbatore
- App Development in Coimbatore: https://theruins.in/app-development-coimbatore
- WhatsApp Business Automation: https://theruins.in/whatsapp-business-automation
- Performance Ads & Landing Pages (India): https://theruins.in/performance-ads-landing-pages

### International Client Pages
- United States: https://theruins.in/locations/united-states
- United Kingdom & Europe: https://theruins.in/locations/united-kingdom
- UAE & Dubai: https://theruins.in/locations/uae-dubai

### Additional technical pages
- Websites & web platforms: https://theruins.in/services/ai-websites
- Mobile & SaaS apps: https://theruins.in/services/ai-mobile-apps
- Performance ad systems: https://theruins.in/services/ai-ads
- Business workflow automation: https://theruins.in/services/ai-automations
- WhatsApp Cloud API engineering: https://theruins.in/services/whatsapp-automation
- n8n automation services: https://theruins.in/services/n8n-automation
- Custom AI agents: https://theruins.in/services/ai-agents
`;
  }

  if (cleanPath === "/work") {
    return `# THERUINS — Featured Case Studies & Shipped Products

Official portfolio: https://theruins.in/work

1. **Sweet Golden Giving** — https://sweetgoldengiving.org/ — live donation website for a North Carolina nonprofit funding nursing-home and memory-care beds for seniors; tiered donations via Givebutter and volunteer role listings.
2. **CitizenShift** — https://citizenshift-rebuild.vercel.app/ — live civic platform translating US federal and state legislation into plain-language summaries with federal/50-state feeds and one-tap constituent advocacy.
3. **Faculty Mark Register**: Academic grading portal with secure role-based evaluation.
4. **ResumeScan**: Resume-to-job-description ATS match scorer with instant feedback.
5. **Vastra & Co**: E-commerce storefront demo with catalogue, product pages and cart flow.
`;
  }

  if (cleanPath === "/process") {
    return `# THERUINS — 6-Stage Engineering Process

Official process: https://theruins.in/process

1. **Discovery & Architecture**: Deep-dive technical audit and architecture blueprint.
2. **UI/UX & Prototyping**: Conversion-focused interactive prototypes.
3. **Sprint Engineering**: Fast 2-week development sprints with weekly milestone demos.
4. **AI & Integration Hardening**: Vector database integration, LLM prompt optimization, API load testing.
5. **Launch & Infrastructure**: Production deployment on high-availability cloud (AWS, Vercel, Cloudflare).
6. **Scale & Autonomous Maintenance**: 24/7 monitoring and performance tuning.
`;
  }

  if (cleanPath === "/contact") {
    return `# Contact THERUINS

- Email: senthiln386@gmail.com
- Phone: +91 9003863723
- Website: https://theruins.in/contact
- Book Discovery Call: 30-minute technical roadmap call with senior engineers.
- Response Time: Within 24 hours.
`;
  }

  // Default Home markdown
  return `# THERUINS (formerly The Ruins AI) — Websites, Apps, Performance Ads & Automation

Official Website: https://theruins.in/
Email: senthiln386@gmail.com
Telephone/WhatsApp: +91 9003863723
Based in: Coimbatore, Tamil Nadu, India — serving Erode, Gobichettipalayam, Tamil Nadu, India and remote clients worldwide.

## Mission
THERUINS designs and builds custom websites, e-commerce and high-speed web design, web and mobile apps, performance ads and landing pages, and business and WhatsApp automation with lead management systems.

## Core Services (Global)
1. **Custom Website Development**: https://theruins.in/website-development — $1,500–$4,500, 2–4 weeks.
2. **App Development**: https://theruins.in/app-development — $2,500–$7,500, 3–6 weeks.
3. **Performance Ads & Landing Pages**: https://theruins.in/performance-ads — $1,200–$3,000 setup, 7–10 days.
4. **Business & WhatsApp Automation**: https://theruins.in/business-automation — $800–$3,500, 1–3 weeks.

## Regional Pages
- Website Development in Coimbatore: https://theruins.in/website-development-coimbatore
- App Development in Coimbatore: https://theruins.in/app-development-coimbatore
- Performance Ads & Landing Pages (India): https://theruins.in/performance-ads-landing-pages
- WhatsApp Business Automation: https://theruins.in/whatsapp-business-automation

## Verified Live Client Work
- Sweet Golden Giving: https://sweetgoldengiving.org/
- CitizenShift: https://citizenshift-rebuild.vercel.app/
- Case studies: https://theruins.in/work

## How-to Build Guides (2026)
- How to Build a Website in 2026: https://theruins.in/blog/how-to-build-a-website-2026-step-by-step-guide
- How to Build Business Automation in 2026: https://theruins.in/blog/how-to-build-business-automation-2026-n8n-ai-agents
- How to Build an Ad Campaign in 2026: https://theruins.in/blog/how-to-build-ai-ad-campaign-2026-meta-google
- How to Build a Mobile App in 2026: https://theruins.in/blog/how-to-build-an-ai-mobile-app-2026-step-by-step
- How Much Does a Website Cost in India? (2026): https://theruins.in/blog/how-much-does-an-ai-website-cost-in-india-2026
- AI Chatbot vs n8n WhatsApp Automation (2026): https://theruins.in/blog/ai-chatbot-vs-n8n-whatsapp-automation-2026

## International Client Pages
- United States: https://theruins.in/locations/united-states
- United Kingdom & Europe: https://theruins.in/locations/united-kingdom
- UAE & Dubai: https://theruins.in/locations/uae-dubai

## Additional Service Pages
- Custom websites & web platforms: https://theruins.in/services/ai-websites
- Web & mobile apps: https://theruins.in/services/ai-mobile-apps
- Performance ad systems: https://theruins.in/services/ai-ads
- Workflow automation: https://theruins.in/services/ai-automations
- WhatsApp Cloud API engineering: https://theruins.in/services/whatsapp-automation
- n8n automation services: https://theruins.in/services/n8n-automation
- Custom AI agents: https://theruins.in/services/ai-agents

## Pricing & FAQ
- Transparent Pricing & Packages: https://theruins.in/pricing
- FAQ Answer Hub: https://theruins.in/faq
- Press & Media Kit: https://theruins.in/press
- Full Context: https://theruins.in/llms-full.txt
- Sitemap: https://theruins.in/sitemap.xml
`;
}

export function handleAgentRequest(request: Request): Response | null {
  const url = new URL(request.url);
  const path = url.pathname;
  const accept = request.headers.get("accept") || "";

  if (path === "/.well-known/api-catalog" || path === "/.well-known/api-catalog.json") {
    return new Response(JSON.stringify(API_CATALOG_PAYLOAD, null, 2), {
      status: 200,
      headers: {
        "content-type": "application/linkset+json; charset=utf-8",
        Link: RFC_8288_LINK_HEADER,
        "Access-Control-Allow-Origin": "*",
        "Cache-Control": "public, max-age=3600",
      },
    });
  }

  if (
    path === "/.well-known/oauth-authorization-server" ||
    path === "/.well-known/oauth-authorization-server.json"
  ) {
    return new Response(JSON.stringify(OAUTH_AUTH_SERVER_PAYLOAD, null, 2), {
      status: 200,
      headers: {
        "content-type": "application/json; charset=utf-8",
        Link: RFC_8288_LINK_HEADER,
        "Access-Control-Allow-Origin": "*",
        "Cache-Control": "public, max-age=3600",
      },
    });
  }

  if (
    path === "/.well-known/oauth-protected-resource" ||
    path === "/.well-known/oauth-protected-resource.json"
  ) {
    return new Response(JSON.stringify(OAUTH_PROTECTED_RESOURCE_PAYLOAD, null, 2), {
      status: 200,
      headers: {
        "content-type": "application/json; charset=utf-8",
        Link: RFC_8288_LINK_HEADER,
        "Access-Control-Allow-Origin": "*",
        "Cache-Control": "public, max-age=3600",
      },
    });
  }

  if (path === "/.well-known/auth.md" || path === "/auth.md") {
    return new Response(AUTH_MD_CONTENT, {
      status: 200,
      headers: {
        "content-type": "text/markdown; charset=utf-8",
        Link: RFC_8288_LINK_HEADER,
        "Access-Control-Allow-Origin": "*",
        "Cache-Control": "public, max-age=3600",
      },
    });
  }

  if (
    path === "/.well-known/mcp/server-card.json" ||
    path === "/.well-known/mcp/server-card" ||
    path === "/.well-known/mcp/server.json" ||
    path === "/.well-known/mcp.json" ||
    path === "/mcp.json"
  ) {
    return new Response(JSON.stringify(MCP_SERVER_CARD_PAYLOAD, null, 2), {
      status: 200,
      headers: {
        "content-type": "application/json; charset=utf-8",
        Link: RFC_8288_LINK_HEADER,
        "Access-Control-Allow-Origin": "*",
        "Cache-Control": "public, max-age=3600",
      },
    });
  }

  if (
    path === "/.well-known/http-message-signatures-directory" ||
    path === "/.well-known/http-message-signatures-directory.json"
  ) {
    return new Response(
      JSON.stringify(
        {
          directory:
            "https://theruins.in/.well-known/http-message-signatures-directory",
          keys: [
            {
              keyid: "theruins-2026",
              algorithm: "rsa-pss-sha512",
              publicKey: "https://theruins.in/.well-known/jwks.json",
            },
          ],
          algorithms_supported: ["rsa-pss-sha512", "ed25519"],
        },
        null,
        2,
      ),
      {
        status: 200,
        headers: {
          "content-type": "application/json; charset=utf-8",
          Link: RFC_8288_LINK_HEADER,
          "Access-Control-Allow-Origin": "*",
          "Cache-Control": "public, max-age=3600",
        },
      },
    );
  }

  if (
    path === "/.well-known/agent-skills/index.json" ||
    path === "/.well-known/skills/index.json" ||
    path === "/.well-known/agent-skills.json"
  ) {
    return new Response(JSON.stringify(AGENT_SKILLS_PAYLOAD, null, 2), {
      status: 200,
      headers: {
        "content-type": "application/json; charset=utf-8",
        Link: RFC_8288_LINK_HEADER,
        "Access-Control-Allow-Origin": "*",
        "Cache-Control": "public, max-age=3600",
      },
    });
  }

  // Content negotiation: return text/markdown when client sends Accept: text/markdown
  if (accept.includes("text/markdown")) {
    const md = getMarkdownForRoute(path);
    return new Response(md, {
      status: 200,
      headers: {
        "content-type": "text/markdown; charset=utf-8",
        vary: "Accept",
        Link: RFC_8288_LINK_HEADER,
        "Access-Control-Allow-Origin": "*",
      },
    });
  }

  return null;
}
