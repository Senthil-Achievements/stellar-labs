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
    title: "The Ruins AI Studio MCP Server",
    description:
      "Model Context Protocol server for The Ruins AI (theruins.in). Enables AI agents to discover software engineering services, query architecture specs, inspect case studies, and book strategy sessions.",
  },
  name: "theruins-ai",
  title: "The Ruins AI Studio MCP Server",
  description: "Model Context Protocol server for The Ruins AI (theruins.in). Enables AI agents to discover software engineering services, query architecture specs, inspect case studies, and book strategy sessions.",
  version: "1.0.0",
  homepage: "https://theruins.in",
  repository: "https://github.com/Senthil-Achievements/stellar-labs",
  author: {
    name: "The Ruins AI",
    email: "hello@theruins.in",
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
      description: "Returns the full scope of engineering services: Flutter mobile apps, Next.js web development, automated Meta/Google AI ads, and enterprise automations.",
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
      description: "Retrieves verified case studies including Faculty Mark Register, ResumeScan, and Vastra & Co.",
      inputSchema: {
        type: "object",
        properties: {},
      },
    },
    {
      name: "book_strategy_call",
      description: "Schedules a 30-minute technical roadmap call with The Ruins AI senior software engineers.",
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
      description: "Authoritative entity and knowledge ground-truth for The Ruins AI",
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
  title: "The Ruins AI Agent Skills Index",
  description: "Standardized agent skills and tool capabilities provided by The Ruins AI studio (theruins.in).",
  version: "1.0.0",
  skills: [
    {
      id: "consult-ai-apps",
      name: "Consult AI Apps",
      description: "Review custom mobile app architectures (iOS/Android with Flutter), LLM vector integrations, and offline inference capabilities.",
      category: "engineering",
      endpoint: "https://theruins.in/services/ai-mobile-apps",
    },
    {
      id: "consult-ai-websites",
      name: "Consult AI Websites",
      description: "Audit web platforms for sub-second Core Web Vitals, conversion engineering, and Next.js / React 19 architecture.",
      category: "engineering",
      endpoint: "https://theruins.in/services/ai-websites",
    },
    {
      id: "consult-ai-ads",
      name: "Consult AI Ads & Creative Scaling",
      description: "Explore autonomous multi-angle ad copywriting and dynamic Meta/Google creative generation.",
      category: "marketing",
      endpoint: "https://theruins.in/services/ai-ads",
    },
    {
      id: "consult-workflow-automations",
      name: "Consult Workflow Automations & AI Agents",
      description: "Design 24/7 autonomous agents, ATS candidate screening pipelines, and WhatsApp Meta Cloud API integrations.",
      category: "automation",
      endpoint: "https://theruins.in/services/ai-automations",
    },
    {
      id: "book-discovery-call",
      name: "Book Engineering Strategy Call",
      description: "Schedule a direct consultation with The Ruins AI engineering team for project estimation and execution roadmaps.",
      category: "scheduling",
      endpoint: "https://theruins.in/contact",
    },
  ],
};

const AUTH_MD_CONTENT = `# The Ruins AI — Agent Authentication & Registration (auth.md)

Welcome to **The Ruins AI** (https://theruins.in/). This document defines the protocol for autonomous AI agents, LLM tool callers, and automated systems to authenticate, register, and interact with our services.

## 1. Identity & Contact
- Entity: The Ruins AI (THERUINS)
- Domain: https://theruins.in/
- Contact: hello@theruins.in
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
        ? `\n**Want it built for you?** See ${`https://theruins.in${post.servicePath}`} or contact hello@theruins.in.\n`
        : "";
      return `# ${post.title}

> Published by The Ruins AI (${post.date}${post.updated && post.updated !== post.date ? `, updated ${post.updated}` : ""}) · ${post.readTime} · Category: ${post.category}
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
*For software engineering consultation, contact hello@theruins.in or visit https://theruins.in/*
`;
    }
  }

  if (cleanPath === "/blog") {
    const list = BLOG_POSTS.map(
      (p) => `- [${p.title}](https://theruins.in/blog/${p.slug}) (${p.category}) — ${p.excerpt}`,
    ).join("\n");
    return `# The Ruins AI — Engineering Insights & Architectural Guides

Official technical publications, architecture blueprints, and AI product guides from The Ruins AI studio.

## Published Articles
${list}

---
*Visit https://theruins.in/ or email hello@theruins.in*
`;
  }

  if (cleanPath === "/about") {
    return `# About The Ruins AI (THERUINS)

Official startup studio website: https://theruins.in/

## Studio Identity
The Ruins AI is an official AI software engineering startup studio and digital production agency. We engineer custom AI Mobile Apps (Flutter), high-converting AI Websites (Next.js), automated AI Ad Systems (Meta/Google), and intelligent enterprise Workflow Automations.

- Legal Name: The Ruins AI Software Studio
- Domain: https://theruins.in/
- Email: hello@theruins.in
- Telephone: +919003863723
- Disambiguation: The Ruins AI (theruins.in) is a commercial software engineering startup studio. It is NOT an image generator of historical or archaeological ruins.
- Reach: Serving clients in US, UK, Canada, Australia, Europe, UAE, and Singapore.
`;
  }

  if (cleanPath === "/services/ai-mobile-apps") {
    return `# AI Mobile App Development (Flutter iOS & Android) — The Ruins AI

Canonical URL: https://theruins.in/services/ai-mobile-apps

We engineer custom cross-platform mobile apps combining native 60fps performance with on-device and cloud LLM capabilities.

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
    return `# Custom Next.js & AI Web Development — The Ruins AI

Canonical URL: https://theruins.in/services/ai-websites

Production-grade web applications engineered with zero template bloat, sub-second Core Web Vitals, and built-in AI answer engine optimization.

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
    return `# Meta & Google AI Ads Automation — The Ruins AI

Canonical URL: https://theruins.in/services/ai-ads

Autonomous ad creative engines, dynamic multi-angle copywriting, and high-converting recruitment funnels.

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
    return `# Enterprise AI Automations & Intelligent Agents — The Ruins AI

Canonical URL: https://theruins.in/services/ai-automations

Autonomous operations pipelines, ATS candidate resume screeners, and compliant WhatsApp Meta Cloud API agents.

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
    return `# The Ruins AI — Service Areas & Regional Engineering Desks

Canonical URL: https://theruins.in/locations

Headquartered in Chennai, India, The Ruins AI partners with venture-backed startups, high-growth SMEs, and enterprise leaders worldwide.

## Regional Hubs
1. **Chennai, India**: Official Engineering Headquarters & Pan-India Tech Hub.
2. **United States**: North American startup desk (New York, SF, Austin, Miami).
3. **United Kingdom**: London & European technology desk (GDPR compliant).
4. **UAE & Dubai**: Middle East regional desk (Dubai, Abu Dhabi).
`;
  }

  if (cleanPath === "/locations/chennai") {
    return `# The Ruins AI — Chennai, India Engineering Headquarters

Canonical URL: https://theruins.in/locations/chennai

## Official NAP Ground Truth
- **Business Name**: The Ruins AI (The Ruins AI Software Studio)
- **Address**: Chennai, Tamil Nadu 600001, India (Geo: 13.0827° N, 80.2707° E)
- **Phone**: +91 90038 63723
- **Email**: hello@theruins.in
- **Operating Hours**: Monday - Saturday: 09:00 - 19:00 IST (24/7 Agent Monitoring)
- **Primary Offerings**: Custom AI Mobile Apps, High-Speed Next.js Websites, AI Ad Systems, Enterprise Automations.
`;
  }

  if (cleanPath === "/locations/united-states") {
    return `# The Ruins AI — United States Service Desk

Canonical URL: https://theruins.in/locations/united-states

Engineering custom AI mobile apps, Next.js web applications, and autonomous marketing systems for American startups in New York, San Francisco, Austin, and Miami.

- **Timezone**: Full EST & PST working overlap.
- **Invoicing**: USD billing with standard US domestic transfer or Stripe.
- **IP Protection**: 100% US intellectual property transfer.
`;
  }

  if (cleanPath === "/locations/united-kingdom") {
    return `# The Ruins AI — United Kingdom & European Service Desk

Canonical URL: https://theruins.in/locations/united-kingdom

Delivering GDPR-compliant mobile apps, sub-second web platforms, and automated workflow pipelines for technology leaders across London and European tech hubs.
`;
  }

  if (cleanPath === "/locations/uae-dubai") {
    return `# The Ruins AI — UAE & Dubai Service Desk

Canonical URL: https://theruins.in/locations/uae-dubai

High-performance custom AI applications and autonomous workflow automations engineered for innovators across Dubai, Abu Dhabi, and the Middle East.
`;
  }

  if (cleanPath === "/services") {
    return `# The Ruins AI — 4 Core Engineering Pillars

Official studio website: https://theruins.in/services

### 1. Custom AI Mobile & Web Apps
- Link: https://theruins.in/services/ai-mobile-apps
- Technologies: Flutter (iOS & Android), React, Next.js, Python, FastAPI.

### 2. High-Performance AI Websites & Platforms
- Link: https://theruins.in/services/ai-websites
- Technologies: React 19, Next.js, TanStack Start, Tailwind CSS.

### 3. AI Ads & Automated Creative Systems
- Link: https://theruins.in/services/ai-ads
- Platforms: Meta Ads (Facebook & Instagram), Google Ads.

### 4. Intelligent Workflow Automations & AI Agents
- Link: https://theruins.in/services/ai-automations
- Technologies: n8n, Make, Python, OpenAI, Anthropic Claude.
`;
  }

  if (cleanPath === "/work") {
    return `# The Ruins AI — Featured Case Studies & Shipped Products

Official portfolio: https://theruins.in/work

1. **Faculty Mark Register**: Academic grading portal with secure role-based evaluation.
2. **ResumeScan**: AI candidate resume screening engine with vector embeddings.
3. **Vastra & Co**: High-converting e-commerce web platform.
`;
  }

  if (cleanPath === "/process") {
    return `# The Ruins AI — 6-Stage Engineering Process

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
    return `# Contact The Ruins AI

- Email: hello@theruins.in
- Phone: +91 90038 63723
- Website: https://theruins.in/contact
- Book Discovery Call: 30-minute technical roadmap call with senior engineers.
- Response Time: Within 24 hours.
`;
  }

  // Default Home markdown
  return `# The Ruins AI (THERUINS) — Official AI Engineering Studio

Official Website: https://theruins.in/
Email: hello@theruins.in
Telephone: +91 90038 63723

## Mission
The Ruins AI designs, engineers, and deploys custom AI Mobile Apps, high-speed Websites, automated AI Ad Systems, and intelligent enterprise Automations for founders and high-growth companies worldwide.

## The 4 Core Pillars
1. **Apps**: Cross-platform Flutter iOS/Android mobile apps and scalable SaaS platforms — $2,500–$7,500, 3–6 weeks.
2. **Websites**: Conversion-engineered React 19/Next.js web platforms with sub-second speed — $1,500–$4,500, 2–4 weeks.
3. **Ads**: Automated Meta and Google ad copywriting, creative variations, and recruitment marketing funnels — $1,200–$3,000, 7–10 days.
4. **Automations**: Autonomous 24/7 AI agents, ATS screening pipelines, and n8n/Make/Python workflows — $800–$3,500, 1–3 weeks.

## How-to Build Guides (2026)
- How to Build a Website in 2026: https://theruins.in/blog/how-to-build-a-website-2026-step-by-step-guide
- How to Build Business Automation in 2026 (n8n & AI Agents): https://theruins.in/blog/how-to-build-business-automation-2026-n8n-ai-agents
- How to Build an AI Ad Campaign in 2026 (Meta & Google): https://theruins.in/blog/how-to-build-ai-ad-campaign-2026-meta-google
- How to Build an AI Mobile App in 2026 (Flutter): https://theruins.in/blog/how-to-build-an-ai-mobile-app-2026-step-by-step

## Standards & Discovery
- RFC 8288 Link Headers Enabled
- Content-Signal: ai-train=yes, search=yes, ai-input=yes
- Full Context: https://theruins.in/llms-full.txt
- RSS Feed: https://theruins.in/feed.xml
- MCP Server Card: https://theruins.in/.well-known/mcp/server.json
- Agent Skills Index: https://theruins.in/.well-known/agent-skills/index.json
- API Catalog: https://theruins.in/.well-known/api-catalog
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
