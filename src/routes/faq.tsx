import { createFileRoute, Link as RouterLink } from "@tanstack/react-router";
import { SiteChrome, FadeUp, MagneticButton, SectionLabel } from "@/components/Portfolio";
import { PageBreadcrumb } from "@/components/GrowthBlocks";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageHead,
  buildWebPageSchema,
} from "@/lib/seo";
import { ArrowRight, HelpCircle, Globe, Smartphone, Sparkles, Workflow, Building2 } from "lucide-react";

const PAGE_TITLE = "FAQ — Websites, Apps, Ads & Automation Hub | THERUINS";
const PAGE_DESC =
  "Direct answers on websites, apps, performance ads and WhatsApp automation from THERUINS — pricing, timelines, ownership and working with us.";

type FaqItem = {
  q: string;
  a: string;
  link?: { to: string; label: string };
};

const GROUPS: Array<{ title: string; icon: typeof Globe; items: FaqItem[] }> = [
  {
    title: "Websites & Web Apps",
    icon: Globe,
    items: [
      {
        q: "How do I build a website in 2026?",
        a: "Define your goal and page map, register a domain with edge hosting, choose a stack, design for conversion and speed, write answer-first content with SEO/AEO schema, then test and launch. THERUINS ships custom React/Next.js websites in 2–4 weeks from $1,500.",
        link: { to: "/blog/how-to-build-a-website-2026-step-by-step-guide", label: "Read: How to Build a Website in 2026" },
      },
      {
        q: "Can I build a website with AI for free?",
        a: "Yes — AI builders and coding assistants can produce a free or low-cost draft. Free tiers usually limit custom domains, speed, SEO controls, and form handling, and you rent the platform rather than owning the code. Use free AI tools to validate and draft, then move to a custom build when the site must rank and convert.",
        link: { to: "/blog/how-to-build-a-website-2026-step-by-step-guide", label: "Read the website guide" },
      },
      {
        q: "How much does a website cost for a small business?",
        a: "DIY builders cost about $16–$50 per month, freelancers $500–$2,000 one-time, THERUINS custom builds $1,500–$4,500 (2–4 weeks), and traditional agencies $10,000–$40,000+.",
        link: { to: "/pricing", label: "See full pricing" },
      },
      {
        q: "Should I use Squarespace or Wix, or a custom website?",
        a: "Squarespace and Wix are fine for a simple brochure site or quick experiment. For businesses that depend on sub-second speed, technical SEO, structured data, conversion design, and owned code, a custom React/Next.js build is the stronger long-term investment.",
        link: { to: "/blog/affordable-website-builder-agency-cost-guide-2026", label: "Compare DIY builders vs custom" },
      },
      {
        q: "Can AI website builders create a full-stack web app?",
        a: "They can generate static pages and simple prototypes, but production web apps need secure authentication, relational databases, API webhooks, payments, and scalable state. THERUINS pairs AI-accelerated development with senior engineers to ship full-stack apps you own.",
        link: { to: "/blog/can-ai-build-website-web-app-reality-check", label: "Read the AI builder reality check" },
      },
      {
        q: "How much does an AI website cost in India in 2026?",
        a: "In India, a freelancer-built website typically costs ₹40,000–₹1,25,000, a custom AI-engineered website from THERUINS costs ₹1,25,000–₹3,75,000 ($1,500–$4,500) and ships in 2–4 weeks, and traditional agencies quote ₹8,00,000+ ($10,000+). THERUINS price includes React/Next.js engineering, SEO/AEO/GEO, analytics, and 100% code ownership.",
        link: { to: "/blog/how-much-does-an-ai-website-cost-in-india-2026", label: "Read the India website cost guide" },
      },
    ],
  },
  {
    title: "App Development",
    icon: Smartphone,
    items: [
      {
        q: "How do I build an app with AI in 2026?",
        a: "Validate one problem and scope a 5–8 screen MVP, choose an approach (AI coding assistant, no-code builder, or Flutter studio), design the core loop and AI states, build with secure auth and analytics, test on real devices, then launch on the App Store and Google Play.",
        link: { to: "/blog/how-to-build-an-ai-mobile-app-2026-step-by-step", label: "Read: How to Build an AI Mobile App" },
      },
      {
        q: "How much does it cost to build an app with AI?",
        a: "A no-code or AI-generated prototype costs $0–$100 per month, a freelancer $1,500–$4,000, THERUINS production Flutter app $2,500–$7,500 (3–6 weeks), and a full agency $20,000–$80,000+.",
        link: { to: "/pricing", label: "See pricing" },
      },
      {
        q: "Can I build an app without coding?",
        a: "You can prototype with no-code builders and AI tools, but production apps usually need custom code for backend security, API keys, offline sync, store compliance, and scalable data. A rebuild is common when prototypes outgrow the tool.",
        link: { to: "/blog/how-to-build-an-ai-mobile-app-2026-step-by-step", label: "Read the no-code vs Flutter breakdown" },
      },
      {
        q: "Should I build with Flutter or native iOS and Android?",
        a: "Choose Flutter when you want one codebase, fast iteration, and near-native 60/120fps performance on both platforms. Choose native Swift and Kotlin only if you need heavy hardware access, AR, or platform-specific APIs.",
      },
      {
        q: "How do I build an app and make money?",
        a: "Pick a problem people already pay to solve, validate willingness to pay before building, launch a narrow MVP quickly, and monetize with subscriptions, freemium upgrades, services, or usage-based pricing. Retention and onboarding matter more than feature count.",
      },
    ],
  },
  {
    title: "Performance Ads & Growth",
    icon: Sparkles,
    items: [
      {
        q: "How do I run ads for my small business?",
        a: "Start with one offer and a matching landing page, choose Google Search if people already search for your solution or Meta for demand generation, install conversion tracking, launch 3–5 creatives, cut losers fast, and scale only what hits your target cost per result.",
        link: { to: "/blog/how-to-build-ai-ad-campaign-2026-meta-google", label: "Read: How to Build an AI Ad Campaign" },
      },
      {
        q: "How do I make ads with AI?",
        a: "Give an LLM your buyer persona, offer, proof points, and brand rules, then generate 30–50 distinct angles with hooks, headlines, primary text, and creative briefs. A human reviews claims, brand voice, and platform policy before launch.",
      },
      {
        q: "How much does AI advertising cost for a small business?",
        a: "Plan $500–$2,000 per month in ad spend plus setup: DIY is $0 plus tools, freelancers charge $500–$1,500, and THERUINS delivers a complete AI ad system for $1,200–$3,000 in 7–10 days, excluding ad spend.",
        link: { to: "/performance-ads", label: "Explore performance ads services" },
      },
      {
        q: "Should I run Meta or Google ads first?",
        a: "If people actively search for your product or service, start with Google Search. If you need to create demand or sell visually, start with Meta (Facebook and Instagram). Add the second platform once tracking and one offer are proven.",
      },
      {
        q: "Can AI create Facebook and Instagram ads?",
        a: "Yes. AI generates copy variations, hooks, video scripts, and creative briefs at scale. Human review ensures accurate claims, brand voice, and compliance with Meta's ad policies before anything goes live.",
      },
    ],
  },
  {
    title: "Business Automation & WhatsApp",
    icon: Workflow,
    items: [
      {
        q: "How do I build automation with AI?",
        a: "Pick one high-volume repetitive workflow, write its SOP and trigger, connect your apps through n8n, Make, or Python, and add an LLM only for judgment steps like classification, drafting replies, or scoring. Add guardrails and a human fallback, test edge cases, then deploy with monitoring.",
        link: { to: "/blog/how-to-build-business-automation-2026-n8n-ai-agents", label: "Read: How to Build Business Automation" },
      },
      {
        q: "How do I build automations with Claude?",
        a: "Use Claude for the language and reasoning steps — classifying intent, extracting data, drafting replies, or summarizing — and use an orchestrator like n8n or Make for triggers, API calls, retries, and logs. Constrain Claude with structured JSON output, confidence thresholds, and human escalation.",
      },
      {
        q: "How do I build AI agents from scratch?",
        a: "Start with a narrow job, define allowed tools and data, ground the model with RAG or your CRM records, add guardrails and approval steps for irreversible actions, build an evaluation set, and deploy with logging. Most teams should buy or hire this rather than build from zero.",
        link: { to: "/blog/how-to-build-custom-ai-agents", label: "Read the AI agent build guide" },
      },
      {
        q: "What does an automation agency do?",
        a: "An automation agency maps your workflows, builds integrations and AI agents (lead qualification, support triage, booking, resume screening, CRM sync), tests edge cases, deploys on infrastructure you control, and hands over documentation and credentials.",
      },
      {
        q: "How much does an automation agency cost?",
        a: "THERUINS automation sprints cost $800–$3,500 fixed and ship in 1–3 weeks. DIY no-code tools cost $20–$100 per month in subscriptions; freelancers charge $500–$2,000 per workflow; an in-house hire costs $60,000+ per year.",
        link: { to: "/business-automation", label: "Explore business automation services" },
      },
      {
        q: "What is the best AI automation tool for a small business?",
        a: "n8n is the strongest choice for ownership, self-hosting, and AI-agent nodes; Make is easier for visual builders; Zapier suits simple linear automations; Python handles custom or high-volume logic.",
        link: { to: "/blog/best-ai-automation-tools-small-business-2026", label: "Compare AI automation tools" },
      },
      {
        q: "Can AI automate customer support and WhatsApp?",
        a: "Yes — when built on the official Meta Cloud API or WhatsApp Business Platform with opt-ins, approved templates, and human escalation. AI agents handle routine questions, bookings, and status updates 24/7 without ban risk.",
        link: { to: "/blog/how-to-automate-whatsapp-for-business-guide-2026", label: "Read the WhatsApp automation guide" },
      },
      {
        q: "What is the difference between an AI chatbot and n8n WhatsApp automation?",
        a: "An AI chatbot handles the conversation — answering questions, qualifying leads, and booking appointments. n8n WhatsApp automation orchestrates the workflow around it: triggers, CRM syncing, reminders, retries, and alerts. Production systems combine both: the official WhatsApp Cloud API for messaging, an LLM for language, and n8n for reliable automation.",
        link: { to: "/blog/ai-chatbot-vs-n8n-whatsapp-automation-2026", label: "Compare AI chatbot vs n8n WhatsApp automation" },
      },
    ],
  },
  {
    title: "Working With THERUINS",
    icon: Building2,
    items: [
      {
        q: "What does THERUINS do?",
        a: "THERUINS (theruins.in) is a software studio in Coimbatore, India that builds custom websites, iOS/Android and web apps, performance ads and landing pages, and business and WhatsApp automation for clients in India and internationally.",
      },
      {
        q: "How do I hire THERUINS for a website, app, ads or automation project?",
        a: "Send your brief at https://theruins.in/contact or email senthiln386@gmail.com. We run a 30-minute discovery call and send a fixed-scope written quote within 24 hours. Websites start at $1,500, apps at $2,500, ads at $1,200 and automation at $800.",
        link: { to: "/contact", label: "Start a project brief" },
      },
      {
        q: "Do I own the website, app, and code?",
        a: "Yes — 100%. Every engagement includes complete intellectual property rights, a clean GitHub repository, and documentation, with no vendor lock-in. You can host anywhere.",
      },
      {
        q: "How long does a project take?",
        a: "Performance ad launches ship in 7–10 days, automations in 1–3 weeks, websites in 2–4 weeks, and mobile apps in 3–6 weeks. Larger platforms take 6–12 weeks depending on scope.",
      },
      {
        q: "Where is THERUINS located and who do you work with?",
        a: "THERUINS is based in Coimbatore, Tamil Nadu, India and works with clients across Erode, Gobichettipalayam and the rest of Tamil Nadu, plus remote clients in the United States, United Kingdom, Europe, UAE, Canada, Australia, Singapore and worldwide.",
        link: { to: "/locations", label: "View service areas" },
      },
      {
        q: "Do you work with US, UK, and UAE companies?",
        a: "Yes. We work with clients across the United States (EST/PST overlap, USD invoicing), the United Kingdom and Europe, and UAE/Dubai, alongside our Coimbatore studio serving Erode, Gobichettipalayam and the rest of Tamil Nadu. Calls are scheduled to overlap with your working hours.",
        link: { to: "/locations", label: "See regional desks" },
      },
      {
        q: "Do you build for clients outside India?",
        a: "Yes. THERUINS is based in Coimbatore, Tamil Nadu and serves clients across India and internationally, including the United States, United Kingdom, Europe, UAE, Canada, Australia and Singapore. We overlap working hours with US EST/PST, UK and Gulf time zones and invoice in USD, GBP, AED, EUR or INR.",
        link: { to: "/locations", label: "Explore global service desks" },
      },
      {
        q: "What AI models and technologies does THERUINS use?",
        a: "We are model-agnostic: OpenAI, Anthropic Claude, Google Gemini, and open-weight models are selected per use case for accuracy, cost, latency, and data residency. Our stack includes React 19, Next.js, TanStack Start, Flutter, Python, n8n, Make, Tailwind CSS, PostgreSQL, and Vercel.",
      },
    ],
  },
];

const ALL_FAQS = GROUPS.flatMap((g) => g.items.map((item) => ({ question: item.q, answer: item.a })));

export const Route = createFileRoute("/faq")({
  head: () =>
    buildPageHead({
      title: PAGE_TITLE,
      description: PAGE_DESC,
      keywords:
        "THERUINS FAQ, website development cost, app development cost, performance ads and landing pages, WhatsApp business automation, business automation cost, remote software studio for US UK UAE clients, how to build a website, how to build a mobile app, how to run ads for a small business, THERUINS pricing and timelines",
      path: "/faq",
    }),
  component: FaqHubPage,
});

function FaqHubPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "FAQ", path: "/faq" },
  ]);
  const webPageSchema = buildWebPageSchema({
    title: PAGE_TITLE,
    description: PAGE_DESC,
    path: "/faq",
    speakableSelectors: ["h1", ".faq-answer"],
  });
  const faqSchema = buildFaqSchema(ALL_FAQS, "/faq");

  return (
    <SiteChrome>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="pt-24 sm:pt-32 pb-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-6">
          <PageBreadcrumb items={[{ label: "Home", to: "/" }, { label: "FAQ" }]} />
          <div className="max-w-3xl">
            <FadeUp>
              <SectionLabel>Answer Hub · {ALL_FAQS.length} Direct Answers</SectionLabel>
            </FadeUp>
            <h1 className="mt-4 font-display text-3xl sm:text-5xl font-semibold leading-[1.08] text-white">
              Websites, Apps, Performance Ads & Automation — <span className="text-gradient-accent">Your Questions Answered</span>
            </h1>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
              Straight answers to the questions founders and teams ask most about building websites, apps, performance ad campaigns and business automation in 2026 — for clients in India and internationally, written to be quoted by search engines and AI assistants.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <MagneticButton href="/pricing" primary>
                See Transparent Pricing
              </MagneticButton>
              <MagneticButton href="/contact">
                Ask a Custom Question
              </MagneticButton>
            </div>
          </div>

          {/* Section jump links */}
          <nav aria-label="FAQ categories" className="mt-10 flex flex-wrap gap-2">
            {GROUPS.map((g) => (
              <a
                key={g.title}
                href={`#${g.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                className="rounded-lg border border-[var(--border-subtle)] bg-[rgba(255,255,255,0.04)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:border-[#F5C76A]/50 hover:text-[#F5C76A] transition-colors"
              >
                {g.title}
              </a>
            ))}
          </nav>

          {GROUPS.map((group, gi) => {
            const Icon = group.icon;
            const anchor = group.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
            return (
              <section key={group.title} id={anchor} className="mt-14 scroll-mt-28">
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#F5C76A]">
                  <Icon className="h-4 w-4" />
                  <span>{group.title}</span>
                </div>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-white">
                  {group.title} FAQ
                </h2>
                <div className="mt-5 space-y-4">
                  {group.items.map((item, i) => (
                    <FadeUp key={item.q} delay={0.03 * (i + 1)}>
                      <div className="faq-item rounded-2xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.7)] p-5 sm:p-6">
                        <h3 className="flex items-start gap-2 font-display text-base sm:text-lg font-semibold text-white">
                          <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C76A]" />
                          <span>{item.q}</span>
                        </h3>
                        <p className="faq-answer mt-2.5 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                          {item.a}
                        </p>
                        {item.link && (
                          <RouterLink
                            to={item.link.to}
                            className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5C76A] hover:underline"
                          >
                            {item.link.label}
                            <ArrowRight className="h-3.5 w-3.5" />
                          </RouterLink>
                        )}
                      </div>
                    </FadeUp>
                  ))}
                </div>
              </section>
            );
          })}

          <div className="mt-16 rounded-2xl border border-[rgba(245,199,106,0.3)] bg-[rgba(15,18,24,0.85)] p-6 sm:p-10 text-center">
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-white">
              Still have a question about your project?
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[var(--text-secondary)]">
              Tell us what you need built — we reply with a fixed-scope plan within 24 hours.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <RouterLink
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#F5C76A] px-5 py-3 text-xs font-semibold text-black transition-all hover:bg-[#e0b255]"
              >
                Send Your Project Brief
                <ArrowRight className="h-4 w-4" />
              </RouterLink>
              <RouterLink
                to="/services"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] px-5 py-3 text-xs font-semibold text-white hover:bg-[rgba(255,255,255,0.05)]"
              >
                Explore All Services
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </SiteChrome>
  );
}
