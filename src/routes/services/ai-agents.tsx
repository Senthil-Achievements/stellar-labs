import { createFileRoute, Link as RouterLink } from "@tanstack/react-router";
import { SiteChrome, FadeUp, MagneticButton, SectionLabel } from "@/components/Portfolio";
import { DirectAnswersBlock, PageBreadcrumb, ProjectBriefForm } from "@/components/GrowthBlocks";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageHead,
  buildServiceSchema,
  buildWebPageSchema,
} from "@/lib/seo";
import { Bot, CheckCircle2, ArrowLeft, ArrowRight, Headphones, FileSearch, CalendarClock, ShieldCheck } from "lucide-react";

const PAGE_TITLE = "Hire AI Agents & Custom AI Agent Development | The Ruins AI";
const PAGE_DESC =
  "Hire AI agent developers to build custom autonomous agents for support, sales, and operations — production-ready in 1–3 weeks from $800 with human guardrails.";
const PAGE_KEYWORDS =
  "hire AI agents, AI agents for business, custom AI agent development, hire AI agent developer, AI agent development company, AI agent agency, build AI agents, AI agents for customer support, AI sales agent, autonomous agents for business, AI agent cost";

export const Route = createFileRoute("/services/ai-agents")({
  head: () =>
    buildPageHead({
      title: PAGE_TITLE,
      description: PAGE_DESC,
      keywords: PAGE_KEYWORDS,
      path: "/services/ai-agents",
    }),
  component: AiAgentsPage,
});

const AGENTS_FAQS = [
  {
    question: "How much does it cost to build a custom AI agent?",
    answer:
      "The Ruins AI builds custom AI agents for $800–$3,500 fixed scope, delivered in 1–3 weeks. An MVP agent for one workflow typically lands under $1,500; multi-tool agents with CRM, knowledge base, and human approval flows are at the upper end. You own the code and pay only your own LLM API usage.",
  },
  {
    question: "What can a custom AI agent do for my business?",
    answer:
      "Common agents answer customer support tickets 24/7, qualify and route leads, screen resumes, extract data from documents, follow up on invoices, book appointments, and pull from your knowledge base to answer internal ops questions.",
  },
  {
    question: "How do you prevent AI agents from hallucinating or going off-script?",
    answer:
      "Agents are grounded in your data with retrieval-augmented generation (RAG), constrained to structured JSON outputs, limited to explicit tool permissions, and given confidence thresholds. Low-confidence cases route to a human with full context.",
  },
  {
    question: "Which AI models do you build agents with?",
    answer:
      "We are model-agnostic — OpenAI GPT-4o/5 class models, Anthropic Claude, Google Gemini, or open-weight models via self-hosted or API endpoints. Model choice depends on accuracy, latency, cost, and data-residency needs.",
  },
  {
    question: "Can AI agents integrate with my CRM, helpdesk, and Slack?",
    answer:
      "Yes. Agents connect through APIs, webhooks, and n8n or direct code to HubSpot, Zoho, Salesforce, Freshdesk, Zendesk, Slack, WhatsApp Cloud API, Gmail, Google Sheets, Postgres, and custom internal APIs.",
  },
  {
    question: "How long does it take to deploy an AI agent in production?",
    answer:
      "A focused agent MVP takes 1–2 weeks. Multi-agent or multi-channel setups with testing, evaluation, observability, and CRM integrations typically take 2–3 weeks.",
  },
  {
    question: "Do you provide ongoing maintenance for AI agents?",
    answer:
      "Yes. After handover we offer an optional support retainer for prompt tuning, monitoring, model and API updates, and expanding agent capabilities as your operations grow.",
  },
];

const AGENT_TYPES = [
  {
    icon: Headphones,
    title: "Customer Support Agents",
    desc: "Answer FAQs from your docs, triage tickets, draft replies, and escalate to humans — 24/7, in your brand voice, across chat and WhatsApp.",
  },
  {
    icon: CalendarClock,
    title: "Sales & Lead Qualification Agents",
    desc: "Respond instantly to inbound leads, ask qualifying questions, enrich data, route to the right rep, and book meetings on your calendar.",
  },
  {
    icon: FileSearch,
    title: "Ops & Back-Office Agents",
    desc: "Resume screening, invoice and document extraction, data cleanup, report generation, and internal knowledge-base Q&A.",
  },
  {
    icon: ShieldCheck,
    title: "Guardrails & Human-in-the-Loop",
    desc: "Tool permissions, structured outputs, confidence thresholds, audit logs, and explicit human approval before irreversible actions.",
  },
];

function AiAgentsPage() {
  const deliverables = [
    "Custom AI agent architecture & prompt system",
    "RAG knowledge base grounded in your docs",
    "Tool and API access with scoped permissions",
    "CRM, helpdesk, Slack & WhatsApp integrations",
    "Confidence thresholds & human escalation flow",
    "Evaluation tests, docs, source code & handover",
  ];

  const serviceSchema = buildServiceSchema({
    name: "Custom AI Agent Development & Deployment",
    serviceType: "Custom AI Agent Development, RAG & Workflow Automation",
    description: PAGE_DESC,
    path: "/services/ai-agents",
    priceLow: "800",
    priceHigh: "3500",
    deliveryWindow: "1 to 3 week",
    features: deliverables,
  });
  const faqSchema = buildFaqSchema(AGENTS_FAQS, "/services/ai-agents");
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "AI Automations", path: "/services/ai-automations" },
    { name: "AI Agents", path: "/services/ai-agents" },
  ]);
  const webPageSchema = buildWebPageSchema({
    title: PAGE_TITLE,
    description: PAGE_DESC,
    path: "/services/ai-agents",
  });

  return (
    <SiteChrome>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <div className="pt-24 sm:pt-32 pb-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <PageBreadcrumb
            items={[
              { label: "Home", to: "/" },
              { label: "Services", to: "/services" },
              { label: "AI Automations", to: "/services/ai-automations" },
              { label: "AI Agents" },
            ]}
          />
          <RouterLink
            to="/services/ai-automations"
            className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text-muted)] hover:text-[#F5C76A] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to AI Automations
          </RouterLink>

          <div className="mt-6 max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-mono text-[#F5C76A]">
              <Bot className="h-3.5 w-3.5" />
              <span>Hire AI Agents · RAG · Human-in-the-Loop</span>
            </div>
            <h1 className="mt-4 font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white">
              Hire AI Agents for Your <span className="text-gradient-accent">Business Operations</span>
            </h1>
            <p className="mt-5 text-sm sm:text-base md:text-lg leading-relaxed text-[var(--text-secondary)]">
              We design, build, and deploy custom AI agents that answer customers, qualify leads, and automate back-office work — grounded in your data, with guardrails and human escalation where it matters.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <MagneticButton href="#scope-brief" primary>
                Scope Your AI Agent
              </MagneticButton>
              <MagneticButton href="/pricing">
                See Pricing
              </MagneticButton>
            </div>
          </div>

          <SectionLabel>AI Agents We Build</SectionLabel>
          <h2 className="mt-3 font-display text-2xl sm:text-4xl font-semibold text-white">
            Agents that do real work — support, sales, and back office
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {AGENT_TYPES.map((c, i) => {
              const Icon = c.icon;
              return (
                <FadeUp key={i} delay={0.05 * i}>
                  <div className="glass-card h-full rounded-2xl border border-[var(--border-subtle)] p-6 sm:p-8">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 text-[#F5C76A]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold text-white">{c.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{c.desc}</p>
                  </div>
                </FadeUp>
              );
            })}
          </div>

          <div className="mt-16 rounded-3xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.8)] p-8 sm:p-12">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="max-w-xl">
                <span className="text-xs font-mono uppercase tracking-widest text-[#F5C76A]">
                  AI Agent Build Sprint
                </span>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-white">
                  From use case to production agent in 1–3 weeks
                </h2>
                <p className="mt-3 text-sm text-[var(--text-secondary)]">
                  Fixed scope, fixed price. You own the source code, prompts, and data connections — and pay only your own model API usage.
                </p>
              </div>
              <div className="shrink-0 font-mono text-center sm:text-right">
                <div className="text-xs text-[var(--text-muted)]">AI Agent Sprint</div>
                <div className="text-2xl sm:text-3xl font-bold text-[#F5C76A]">$800 – $3,500</div>
                <div className="text-xs text-[var(--text-muted)] mt-1">1 to 3 week delivery</div>
              </div>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {deliverables.map((d) => (
                <div key={d} className="flex items-center gap-3 text-xs sm:text-sm text-white/90">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F5C76A]" />
                  <span>{d}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.65)] p-6 sm:p-8">
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-white">
                How we make AI agents reliable
              </h2>
              <ul className="mt-4 space-y-2.5">
                {[
                  "Grounded in your data with retrieval-augmented generation (RAG)",
                  "Structured JSON outputs validated before any action runs",
                  "Tool calls scoped to permissions your business approves",
                  "Confidence thresholds route low-certainty chats to humans",
                  "Evaluation test sets, logging, and monitoring included",
                ].map((b) => (
                  <li key={b} className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-secondary)]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C76A]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-3 text-xs font-semibold text-[#F5C76A]">
                <RouterLink to="/blog/how-to-build-business-automation-2026-n8n-ai-agents" className="hover:underline">
                  Build AI agents in n8n guide →
                </RouterLink>
                <RouterLink to="/blog/best-ai-automation-tools-small-business-2026" className="hover:underline">
                  Best automation tools →
                </RouterLink>
              </div>
            </div>
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.65)] p-6 sm:p-8">
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-white">
                AI agent use cases with measurable ROI
              </h2>
              <ul className="mt-4 space-y-2.5">
                {[
                  "24/7 customer support across chat and WhatsApp",
                  "Instant lead follow-up and appointment booking",
                  "Resume screening and interview scheduling (ATS)",
                  "Invoice, PO and document data extraction",
                  "Internal ops Q&A over company documents",
                  "Order status, reminders, and payment follow-ups",
                ].map((b) => (
                  <li key={b} className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-secondary)]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C76A]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <DirectAnswersBlock
            eyebrow="AI Agent FAQ · AEO"
            title="Custom AI Agents — Direct Answers"
            subtitle="Costs, capabilities, guardrails, models, integrations, timelines, and support."
            faqs={AGENTS_FAQS}
          />

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <RouterLink to="/pricing" className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] px-4 py-2.5 text-xs font-semibold text-white hover:border-[#F5C76A]/50">
              Compare all pricing <ArrowRight className="h-3.5 w-3.5" />
            </RouterLink>
            <RouterLink to="/faq" className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] px-4 py-2.5 text-xs font-semibold text-white hover:border-[#F5C76A]/50">
              Browse FAQ hub <ArrowRight className="h-3.5 w-3.5" />
            </RouterLink>
          </div>

          <div id="scope-brief" className="mt-16">
            <ProjectBriefForm defaultPillar="automations" />
          </div>
        </div>
      </div>
    </SiteChrome>
  );
}
