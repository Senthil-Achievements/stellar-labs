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
import { Workflow, CheckCircle2, Bot, FileText, MessageSquare, ArrowLeft } from "lucide-react";

const PAGE_TITLE = "AI Automation & AI Agents — n8n & WhatsApp | The Ruins AI";
const PAGE_DESC =
  "Need AI automation? The Ruins AI builds 24/7 AI agents, n8n workflows, ATS resume screening, and official WhatsApp Cloud API bots from $800–$3,500.";
const PAGE_KEYWORDS =
  "I need AI automation, how to build business automation, how to build automation, AI automation agency, hire AI agent, n8n workflow automation, WhatsApp Meta Cloud API automation, ATS resume screening AI, business process automation, The Ruins AI automations";

export const Route = createFileRoute("/services/ai-automations")({
  head: () =>
    buildPageHead({
      title: PAGE_TITLE,
      description: PAGE_DESC,
      keywords: PAGE_KEYWORDS,
      path: "/services/ai-automations",
    }),
  component: AiAutomationsPage,
});

const AUTOMATION_FAQS = [
  {
    question: "What business workflows can The Ruins AI automate with AI agents?",
    answer:
      "We automate 24/7 inbound lead qualification, calendar booking, customer support triage, official WhatsApp Meta Cloud API replies, semantic ATS resume screening, and bidirectional CRM/Slack/Sheets/database syncing.",
  },
  {
    question: "How much does it cost to build custom AI automation for a company?",
    answer:
      "Workflow automation and autonomous agent sprints cost $800 to $3,500 fixed setup depending on integrations, and typically ship in 1 to 3 weeks with low ongoing LLM token costs and zero recurring agency tax.",
  },
  {
    question: "Can you automate WhatsApp business messaging without risking a ban?",
    answer:
      "Yes. Unlike browser scraper bots that trigger permanent bans, we integrate strictly through the official Meta Cloud API / WhatsApp Business Platform connected to n8n and Python workers.",
  },
  {
    question: "Where do our n8n workflows and AI agents run?",
    answer:
      "We deploy to your own self-hosted n8n instance, AWS, Railway, or serverless Python workers so your customer data and API keys remain under your full control.",
  },
];

function AiAutomationsPage() {
  const systems = [
    {
      title: "24/7 Autonomous AI Agents",
      desc: "Deploy intelligent agents that answer complex customer inquiries, qualify inbound leads, and trigger internal business actions without human supervision.",
      icon: Bot,
    },
    {
      title: "ATS Candidate Resume Screening",
      desc: "Screen hundreds of resumes against job descriptions in seconds using semantic vector embeddings, scoring candidates on skills rather than buzzwords.",
      icon: FileText,
    },
    {
      title: "WhatsApp Meta Cloud API Pipelines",
      desc: "Official Meta-compliant WhatsApp automations for automated appointment scheduling, status notifications, and customer triage with zero ban risk.",
      icon: MessageSquare,
    },
    {
      title: "Multi-Tool n8n & Python Workflows",
      desc: "Connect your CRM, database, Slack, Google Sheets, and payment gateways into resilient, self-healing operational pipelines.",
      icon: Workflow,
    },
  ];

  const deliverables = [
    "Custom n8n or Python serverless automation architecture",
    "Official Meta Cloud API & WhatsApp Business verification setup",
    "OpenAI / Anthropic Claude agent system prompt engineering & guardrails",
    "Real-time webhook routing with error-handling and dead-letter queues",
    "Comprehensive monitoring dashboard and execution logs",
    "Full handover and training session for your internal team",
  ];

  const serviceSchema = buildServiceSchema({
    name: "Enterprise AI Automations & 24/7 Autonomous Agents",
    serviceType: "AI Workflow Automation, n8n Pipelines & WhatsApp Cloud API",
    description: PAGE_DESC,
    path: "/services/ai-automations",
    priceLow: "800",
    priceHigh: "3500",
    deliveryWindow: "1 to 3 week",
    features: deliverables,
  });

  const faqSchema = buildFaqSchema(AUTOMATION_FAQS, "/services/ai-automations");
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "AI Automations", path: "/services/ai-automations" },
  ]);
  const webPageSchema = buildWebPageSchema({
    title: PAGE_TITLE,
    description: PAGE_DESC,
    path: "/services/ai-automations",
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
              { label: "AI Automations" },
            ]}
          />
          <RouterLink
            to="/services"
            className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text-muted)] hover:text-[#F5C76A] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to All Services
          </RouterLink>

          <div className="mt-6 max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-mono text-[#F5C76A]">
              <span>Pillar 04 · Workflow Automations</span>
            </div>
            <h1 className="mt-4 font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white">
              Enterprise AI Automations & <span className="text-gradient-accent">Intelligent Agents</span>
            </h1>
            <p className="mt-5 text-sm sm:text-base md:text-lg leading-relaxed text-[var(--text-secondary)]">
              Automate repetitive operations, screen job applicants instantly, and engage customers around the clock with autonomous AI agents and compliant WhatsApp Meta Cloud API pipelines.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <MagneticButton href="#scope-brief" primary>
                Scope Your Automation Sprint
              </MagneticButton>
              <MagneticButton href="/work">
                View Automations & Case Studies
              </MagneticButton>
            </div>
          </div>

          <div className="mt-16 sm:mt-24">
            <FadeUp>
              <SectionLabel>Core Automation Workflows</SectionLabel>
              <h2 className="mt-3 font-display text-2xl sm:text-4xl font-semibold text-white">
                Eliminate operational busywork with intelligent systems
              </h2>
            </FadeUp>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {systems.map((s, i) => {
                const Icon = s.icon;
                return (
                  <div
                    key={i}
                    className="glass-card relative rounded-2xl border border-[var(--border-subtle)] p-6 sm:p-8"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 text-[#F5C76A]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold text-white">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {s.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-16">
            <FadeUp>
              <SectionLabel>Specialized Automation Services</SectionLabel>
              <h2 className="mt-3 font-display text-2xl sm:text-4xl font-semibold text-white">
                Deep-dive services for the workflows buyers ask about most
              </h2>
            </FadeUp>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {[
                {
                  to: "/services/whatsapp-automation",
                  title: "WhatsApp Business Automation",
                  desc: "Official Meta Cloud API bots for 24/7 support, booking, order updates, and CRM sync — zero ban risk.",
                },
                {
                  to: "/services/n8n-automation",
                  title: "n8n Automation Services",
                  desc: "Self-hosted n8n workflows, AI agent nodes, CRM and API integrations, monitoring, and full handover.",
                },
                {
                  to: "/services/ai-agents",
                  title: "Hire AI Agents",
                  desc: "Custom RAG-grounded AI agents for support, sales qualification, resume screening, and back-office ops.",
                },
              ].map((s, i) => (
                <RouterLink
                  key={s.to}
                  to={s.to}
                  className="glass-card group flex h-full flex-col rounded-2xl border border-[var(--border-subtle)] p-6 transition-colors hover:border-[#F5C76A]/50"
                >
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#F5C76A]">
                    0{i + 1} · Specialized Service
                  </span>
                  <h3 className="mt-2 font-display text-lg font-semibold text-white group-hover:text-[#F5C76A] transition-colors">
                    {s.title}
                  </h3>
                  <p className="mt-2 flex-1 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                    {s.desc}
                  </p>
                  <span className="mt-4 text-xs font-semibold text-[#F5C76A]">
                    Explore service →
                  </span>
                </RouterLink>
              ))}
            </div>
          </div>

          <div className="mt-16 rounded-3xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.8)] p-8 sm:p-12">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="max-w-xl">
                <span className="text-xs font-mono uppercase tracking-widest text-[#F5C76A]">
                  Automation Sprint
                </span>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-white">
                  Fast deployment with 10x ROI
                </h2>
                <p className="mt-3 text-sm text-[var(--text-secondary)]">
                  Save hundreds of team hours every month with autonomous agents running 24/7 on self-hosted or cloud infrastructure.
                </p>
              </div>
              <div className="shrink-0 font-mono text-center sm:text-right">
                <div className="text-xs text-[var(--text-muted)]">Workflow Sprint</div>
                <div className="text-2xl sm:text-3xl font-bold text-[#F5C76A]">$800 – $3,500</div>
                <div className="text-xs text-[var(--text-muted)] mt-1">1 to 3 week rollout</div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {deliverables.map((d, i) => (
                <div key={i} className="flex items-center gap-3 text-xs sm:text-sm text-white/90">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F5C76A]" />
                  <span>{d}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 rounded-2xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.65)] p-5 sm:p-6">
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#F5C76A]">
              Free Step-by-Step Guide
            </div>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
              Want the full DIY walkthrough first? Read{" "}
              <RouterLink
                to="/blog/$slug"
                params={{ slug: "how-to-build-business-automation-2026-n8n-ai-agents" }}
                className="font-semibold text-[#F5C76A] underline underline-offset-2 hover:text-white transition-colors"
              >
                How to Build Business Automation in 2026: n8n, AI Agents & Workflow
              </RouterLink>{" "}
              — workflow mapping, tool comparison, pricing, and AI guardrails.
              {" "}Hiring help? Read our{" "}
              <RouterLink
                to="/blog/$slug"
                params={{ slug: "choose-ai-automation-agency-2026-buyers-guide" }}
                className="font-semibold text-[#F5C76A] underline underline-offset-2 hover:text-white transition-colors"
              >
                AI automation agency buyer's guide
              </RouterLink>
              {" "}or compare{" "}
              <RouterLink
                to="/blog/$slug"
                params={{ slug: "ai-chatbot-vs-n8n-whatsapp-automation-2026" }}
                className="font-semibold text-[#F5C76A] underline underline-offset-2 hover:text-white transition-colors"
              >
                AI chatbot vs n8n WhatsApp automation
              </RouterLink>
              .
            </p>
          </div>

          <DirectAnswersBlock
            title="AI Automation & Autonomous Agent FAQ (AEO)"
            subtitle="Direct answers on n8n/Python integrations, WhatsApp Meta Cloud API compliance, and pricing."
            faqs={AUTOMATION_FAQS}
          />

          <div id="scope-brief" className="mt-16">
            <ProjectBriefForm defaultPillar="automations" />
          </div>
        </div>
      </div>
    </SiteChrome>
  );
}
