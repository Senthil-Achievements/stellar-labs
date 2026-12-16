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
import { Workflow, CheckCircle2, ArrowLeft, ArrowRight, Server, Bot, GitBranch, ShieldCheck } from "lucide-react";

const PAGE_TITLE = "n8n Automation Services & Custom Workflows | The Ruins AI";
const PAGE_DESC =
  "Hire n8n experts to build self-hosted workflows, AI agents and API integrations — fixed-scope sprints from $800, delivered in 1–3 weeks with full ownership.";
const PAGE_KEYWORDS =
  "n8n automation, n8n workflow automation, n8n developer, n8n consultant, n8n agency, n8n services, hire n8n developer, n8n ai agent, n8n vs make vs zapier, n8n self-hosted, workflow automation services, n8n automation agency";

export const Route = createFileRoute("/services/n8n-automation")({
  head: () =>
    buildPageHead({
      title: PAGE_TITLE,
      description: PAGE_DESC,
      keywords: PAGE_KEYWORDS,
      path: "/services/n8n-automation",
    }),
  component: N8nAutomationPage,
});

const N8N_FAQS = [
  {
    question: "How much does n8n automation cost?",
    answer:
      "The Ruins AI n8n sprints cost $800–$3,500 fixed depending on integrations and AI complexity, delivered in 1–3 weeks. Self-hosted n8n itself is free and open source; n8n Cloud plans start around $20–$24 per month. You pay only for your own hosting and LLM API usage after handover.",
  },
  {
    question: "Do you offer n8n consultant and developer services?",
    answer:
      "Yes. We design the workflow architecture, build and test the n8n workflows, connect your APIs and CRMs, add error handling and monitoring, and hand over the exported workflow files, credentials, and documentation so your team owns everything.",
  },
  {
    question: "Can you build AI agents in n8n?",
    answer:
      "Yes. We use n8n's AI Agent and LLM nodes with OpenAI, Anthropic Claude, or open models to build agents for lead qualification, support triage, resume screening, and data extraction — constrained with structured JSON output, tool permissions, confidence thresholds, and human escalation.",
  },
  {
    question: "Should I self-host n8n or use n8n Cloud?",
    answer:
      "Self-host n8n when you want data ownership, no per-execution limits, and custom scaling — typical on a VPS, Docker, Railway, or your cloud account. Choose n8n Cloud if you want zero maintenance. We deploy to either and hand over full documentation.",
  },
  {
    question: "Can n8n connect to WhatsApp, Slack, CRMs, and databases?",
    answer:
      "Yes. n8n connects to 400+ apps plus any REST or webhook API. Common builds include official WhatsApp Meta Cloud API flows, HubSpot and Zoho sync, Google Sheets, Slack alerts, Postgres, Stripe, and custom internal APIs.",
  },
  {
    question: "How long does an n8n workflow take to build?",
    answer:
      "Simple single-workflow automations take a few days. Multi-step workflows with CRM integrations, AI agents, testing, monitoring, and handover typically take 1–3 weeks.",
  },
  {
    question: "Do I own the n8n workflow files and credentials?",
    answer:
      "Yes — 100%. Every engagement includes exported n8n workflow JSON, environment and credential setup guidance, documentation, and a handover session. We never hold your accounts or keys.",
  },
];

const BUILDS = [
  {
    icon: Bot,
    title: "n8n AI Agent Workflows",
    desc: "LLM-powered agents for lead qualification, support triage, resume screening, and document extraction — grounded in your data with guardrails.",
  },
  {
    icon: GitBranch,
    title: "Multi-Step CRM & Ops Pipelines",
    desc: "Connect forms, email, WhatsApp, Slack, HubSpot, Zoho, Google Sheets, Postgres, and Stripe into one reliable workflow with retries and deduplication.",
  },
  {
    icon: Server,
    title: "Self-Hosted n8n Deployment",
    desc: "Own your automation. We deploy n8n on your VPS or cloud, configure queues, backups, logging, and monitoring with secure credential storage.",
  },
  {
    icon: ShieldCheck,
    title: "Resilient Automation Architecture",
    desc: "Error handling, dead-letter queues, idempotency keys, alerting, and human approval steps before any irreversible action.",
  },
];

function N8nAutomationPage() {
  const deliverables = [
    "Custom n8n workflow architecture & node graph",
    "AI agent nodes with structured output & guardrails",
    "Webhook, API & app integrations (400+ connectors)",
    "Self-hosted deployment or n8n Cloud setup",
    "Retries, error alerts, dead-letter queue & logs",
    "Exported workflow JSON, docs & team training",
  ];

  const serviceSchema = buildServiceSchema({
    name: "n8n Automation Services & Custom Workflow Development",
    serviceType: "n8n Workflow Automation, AI Agents & API Integrations",
    description: PAGE_DESC,
    path: "/services/n8n-automation",
    priceLow: "800",
    priceHigh: "3500",
    deliveryWindow: "1 to 3 week",
    features: deliverables,
  });
  const faqSchema = buildFaqSchema(N8N_FAQS, "/services/n8n-automation");
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "AI Automations", path: "/services/ai-automations" },
    { name: "n8n Automation", path: "/services/n8n-automation" },
  ]);
  const webPageSchema = buildWebPageSchema({
    title: PAGE_TITLE,
    description: PAGE_DESC,
    path: "/services/n8n-automation",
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
              { label: "n8n Automation" },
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
              <Workflow className="h-3.5 w-3.5" />
              <span>n8n Experts · Self-Hosted · AI Agents</span>
            </div>
            <h1 className="mt-4 font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white">
              n8n Automation <span className="text-gradient-accent">Services & Workflows</span>
            </h1>
            <p className="mt-5 text-sm sm:text-base md:text-lg leading-relaxed text-[var(--text-secondary)]">
              Hire n8n developers who build production-grade, self-hosted workflows with AI agents, CRM sync, and reliable error handling — fixed scope, full workflow ownership, live in 1–3 weeks.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <MagneticButton href="#scope-brief" primary>
                Scope Your n8n Sprint
              </MagneticButton>
              <MagneticButton href="/pricing">
                See Pricing
              </MagneticButton>
            </div>
          </div>

          <SectionLabel>What We Build in n8n</SectionLabel>
          <h2 className="mt-3 font-display text-2xl sm:text-4xl font-semibold text-white">
            Workflows, AI agents, and integrations that run your operations
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {BUILDS.map((c, i) => {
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
                  n8n Build Sprint
                </span>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-white">
                  Automation architecture, delivered in 1–3 weeks
                </h2>
                <p className="mt-3 text-sm text-[var(--text-secondary)]">
                  Whether you need one workflow fixed or a full AI-agent pipeline, you get a tested, documented build and a handover session — no lock-in.
                </p>
              </div>
              <div className="shrink-0 font-mono text-center sm:text-right">
                <div className="text-xs text-[var(--text-muted)]">n8n Sprint</div>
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
                Why we build on n8n (vs Make and Zapier)
              </h2>
              <ul className="mt-4 space-y-2.5">
                {[
                  "Self-hosted ownership: your data and workflows stay on your infrastructure",
                  "No per-task tax: self-hosted n8n has no per-execution pricing",
                  "AI-agent native: LLM chains, tools, memory, and vector store nodes built in",
                  "400+ integrations plus any REST, GraphQL, or webhook API",
                  "Exportable workflow JSON — your team can maintain and extend it",
                ].map((b) => (
                  <li key={b} className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-secondary)]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C76A]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-3 text-xs font-semibold text-[#F5C76A]">
                <RouterLink to="/blog/best-ai-automation-tools-small-business-2026" className="hover:underline">
                  Compare automation tools →
                </RouterLink>
                <RouterLink to="/blog/how-to-build-business-automation-2026-n8n-ai-agents" className="hover:underline">
                  Build automation guide →
                </RouterLink>
              </div>
            </div>
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.65)] p-6 sm:p-8">
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-white">
                The n8n workflows clients ask for most
              </h2>
              <ul className="mt-4 space-y-2.5">
                {[
                  "Lead capture → enrichment → CRM routing → Slack alert",
                  "Customer support triage with Claude/OpenAI → human escalation",
                  "WhatsApp Meta Cloud API conversations → CRM sync",
                  "Invoice reminders and payment follow-ups",
                  "ATS resume screening and interview scheduling",
                  "Multi-app data sync between Sheets, Postgres, HubSpot, and Slack",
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
            eyebrow="n8n Automation FAQ · AEO"
            title="n8n Automation Services — Direct Answers"
            subtitle="Costs, self-hosting, AI agents, integrations, and handover for n8n projects."
            faqs={N8N_FAQS}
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
