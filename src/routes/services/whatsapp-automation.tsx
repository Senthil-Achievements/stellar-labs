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
import { MessageSquare, CheckCircle2, ShieldCheck, Bot, CalendarCheck, ArrowLeft, ArrowRight } from "lucide-react";

const PAGE_TITLE = "WhatsApp Business Automation — Meta Cloud API | The Ruins AI";
const PAGE_DESC =
  "Official WhatsApp Business automation via Meta Cloud API: AI replies, appointment booking, order updates and CRM sync — built in 1–3 weeks from $800.";
const PAGE_KEYWORDS =
  "WhatsApp automation, WhatsApp automation for business, WhatsApp business automation, WhatsApp automation price, WhatsApp automation services, WhatsApp automation API, WhatsApp Cloud API, how to automate WhatsApp without getting banned, WhatsApp chatbot for business, WhatsApp automation agency, The Ruins AI WhatsApp";

export const Route = createFileRoute("/services/whatsapp-automation")({
  head: () =>
    buildPageHead({
      title: PAGE_TITLE,
      description: PAGE_DESC,
      keywords: PAGE_KEYWORDS,
      path: "/services/whatsapp-automation",
    }),
  component: WhatsAppAutomationPage,
});

const WHATSAPP_FAQS = [
  {
    question: "How can I automate WhatsApp messages for my business without getting banned?",
    answer:
      "Use only the official Meta Cloud API (WhatsApp Business Platform) with user opt-in, approved message templates for outbound notifications, and respect for the 24-hour customer service window. Never use browser scrapers or unofficial sender bots — The Ruins AI builds fully compliant Meta Cloud API automations with zero ban risk.",
  },
  {
    question: "How much does WhatsApp business automation cost?",
    answer:
      "The Ruins AI WhatsApp automation sprints start at $800 and run up to $3,500 depending on integrations and AI complexity, delivered in 1–3 weeks. DIY bot tools start around $20–$100 per month in subscriptions but usually lack CRM sync, AI guardrails, and compliance support.",
  },
  {
    question: "Can WhatsApp automation answer customer questions 24/7?",
    answer:
      "Yes. An AI agent grounded in your product catalog, FAQs, and CRM data can answer routine inquiries, check order status, qualify leads, and book appointments around the clock, escalating complex conversations to your team with full context.",
  },
  {
    question: "Can it book appointments and send reminders on WhatsApp?",
    answer:
      "Yes. The automation checks real-time availability in Google Calendar or your CRM, presents time slots via interactive buttons, confirms the booking, and sends automated reminders to reduce no-shows.",
  },
  {
    question: "Does WhatsApp automation integrate with my CRM and tools?",
    answer:
      "Yes. We connect WhatsApp Cloud API to HubSpot, Zoho, Salesforce, Google Sheets, Notion, Slack, payment gateways, and custom databases through n8n, Make, or Python workers, with bidirectional sync and audit logs.",
  },
  {
    question: "How long does WhatsApp automation take to launch?",
    answer:
      "Most WhatsApp automation sprints go live in 1–3 weeks, including Meta Business verification, webhook setup, AI agent configuration, template approvals, testing, and team handover.",
  },
  {
    question: "Is WhatsApp automation legal and GDPR-compliant?",
    answer:
      "Yes — when built on the official Meta Business Platform with explicit opt-in, data minimization, retention rules, and compliant messaging policies. We deploy on infrastructure you control so customer data stays with your business.",
  },
];

const CAPABILITIES = [
  {
    icon: Bot,
    title: "24/7 AI Customer Support Agent",
    desc: "Answers product, pricing, order, and booking questions instantly using your knowledge base and CRM data — with human escalation for complex cases.",
  },
  {
    icon: CalendarCheck,
    title: "Appointment Booking & Reminders",
    desc: "Interactive slot selection, calendar sync, automated confirmations, and follow-up reminders that cut no-shows.",
  },
  {
    icon: MessageSquare,
    title: "Order & Status Notifications",
    desc: "Approved template messages for order updates, payment alerts, interview invitations, and delivery follow-ups.",
  },
  {
    icon: ShieldCheck,
    title: "Lead Qualification & CRM Routing",
    desc: "Qualify inbound leads with structured questions, score fit, and push enriched records into your CRM or Google Sheets automatically.",
  },
];

function WhatsAppAutomationPage() {
  const deliverables = [
    "Official Meta Cloud API / WhatsApp Business Platform setup",
    "AI agent with RAG grounding & human handoff rules",
    "Interactive flows: booking, qualification, support triage",
    "CRM, calendar, sheets & webhook integrations",
    "Approved template message setup & compliance review",
    "Monitoring dashboard, error alerts & team handover",
  ];

  const serviceSchema = buildServiceSchema({
    name: "WhatsApp Business Automation (Official Meta Cloud API)",
    serviceType: "WhatsApp Cloud API Automation & AI Chatbot Development",
    description: PAGE_DESC,
    path: "/services/whatsapp-automation",
    priceLow: "800",
    priceHigh: "3500",
    deliveryWindow: "1 to 3 week",
    features: deliverables,
  });
  const faqSchema = buildFaqSchema(WHATSAPP_FAQS, "/services/whatsapp-automation");
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "AI Automations", path: "/services/ai-automations" },
    { name: "WhatsApp Automation", path: "/services/whatsapp-automation" },
  ]);
  const webPageSchema = buildWebPageSchema({
    title: PAGE_TITLE,
    description: PAGE_DESC,
    path: "/services/whatsapp-automation",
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
              { label: "WhatsApp Automation" },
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
              <MessageSquare className="h-3.5 w-3.5" />
              <span>Official Meta Cloud API · Zero Ban Risk</span>
            </div>
            <h1 className="mt-4 font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white">
              WhatsApp Business <span className="text-gradient-accent">Automation</span>
            </h1>
            <p className="mt-5 text-sm sm:text-base md:text-lg leading-relaxed text-[var(--text-secondary)]">
              Automate customer support, appointment booking, lead qualification, and order notifications on WhatsApp using the official Meta Cloud API — with a grounded AI agent, CRM sync, and full compliance.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <MagneticButton href="#scope-brief" primary>
                Scope Your WhatsApp Automation
              </MagneticButton>
              <MagneticButton href="/pricing">
                See Pricing
              </MagneticButton>
            </div>
          </div>

          <SectionLabel>What We Build</SectionLabel>
          <h2 className="mt-3 font-display text-2xl sm:text-4xl font-semibold text-white">
            WhatsApp automation that actually converts
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {CAPABILITIES.map((c, i) => {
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
                  WhatsApp Setup Sprint
                </span>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-white">
                  Live in 1–3 weeks
                </h2>
                <p className="mt-3 text-sm text-[var(--text-secondary)]">
                  Include Meta Business verification, webhook infrastructure, AI agent configuration, template approvals, testing, and team training.
                </p>
              </div>
              <div className="shrink-0 font-mono text-center sm:text-right">
                <div className="text-xs text-[var(--text-muted)]">WhatsApp Sprint</div>
                <div className="text-2xl sm:text-3xl font-bold text-[#F5C76A]">$800 – $3,500</div>
                <div className="text-xs text-[var(--text-muted)] mt-1">1 to 3 week rollout</div>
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
                How we keep your number safe (no ban risk)
              </h2>
              <ul className="mt-4 space-y-2.5">
                {[
                  "Official Meta Cloud API only — never browser scrapers or unofficial bots",
                  "User opt-in workflows and compliant 24-hour service-window logic",
                  "Pre-approved Meta message templates for outbound notifications",
                  "Rate limiting, retries, and human escalation for sensitive chats",
                  "Data stored in infrastructure you own, with audit logs",
                ].map((b) => (
                  <li key={b} className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-secondary)]">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C76A]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.65)] p-6 sm:p-8">
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-white">
                Popular WhatsApp automation use cases
              </h2>
              <ul className="mt-4 space-y-2.5">
                {[
                  "Clinics, salons & real estate: booking, rescheduling, and reminders",
                  "E-commerce: order tracking, abandoned-cart recovery, and support triage",
                  "Recruitment: job alerts, screening questions, and interview scheduling",
                  "Agencies & SaaS: lead qualification, demos, and onboarding sequences",
                  "Education: admissions inquiries, fee reminders, and class notifications",
                ].map((b) => (
                  <li key={b} className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-secondary)]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C76A]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-3 text-xs font-semibold text-[#F5C76A]">
                <RouterLink to="/blog/how-to-automate-whatsapp-for-business-guide-2026" className="hover:underline">
                  WhatsApp automation playbook →
                </RouterLink>
                <RouterLink to="/blog/how-to-build-business-automation-2026-n8n-ai-agents" className="hover:underline">
                  Build automation guide →
                </RouterLink>
              </div>
            </div>
          </div>

          <DirectAnswersBlock
            eyebrow="WhatsApp Automation FAQ · AEO"
            title="WhatsApp Business Automation — Direct Answers"
            subtitle="Compliance, pricing, capabilities, and timelines for official Meta Cloud API automation."
            faqs={WHATSAPP_FAQS}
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
