import { useState } from "react";
import { Link as RouterLink } from "@tanstack/react-router";
import {
  CheckCircle2,
  Copy,
  HelpCircle,
  Mail,
  MessageSquare,
  Phone,
  ChevronRight,
  Globe,
  Smartphone,
  Sparkles,
  Workflow,
  ArrowUpRight,
  BookOpen,
} from "lucide-react";
import { STUDIO_INFO } from "@/lib/seo";
import { BLOG_POSTS } from "@/data/blog-posts";

export type PillarKey = "websites" | "apps" | "ads" | "automations";

export const PILLAR_SCOPE_MAP: Record<
  PillarKey,
  {
    label: string;
    shortLabel: string;
    priceRange: string;
    timeline: string;
    summary: string;
    deliverables: string[];
    icon: typeof Globe;
  }
> = {
  websites: {
    label: "Custom Website / Web Platform",
    shortLabel: "Need a Website",
    priceRange: "$1,500 – $4,500",
    timeline: "2 to 4 weeks",
    summary: "Fast React / Next.js website with built-in SEO, answer-engine optimization and full source-code ownership.",
    deliverables: ["Custom UI & Motion", "Technical SEO + Schema", "CMS / Search Ready"],
    icon: Globe,
  },
  apps: {
    label: "Custom Web or Mobile App",
    shortLabel: "Need an App",
    priceRange: "$2,500 – $7,500",
    timeline: "3 to 6 weeks",
    summary: "Cross-platform Flutter iOS and Android app, or full-stack web application with admin dashboard and API integrations.",
    deliverables: ["iOS & Android Flutter Build", "Auth & Cloud Sync", "API / AI Integration"],
    icon: Smartphone,
  },
  ads: {
    label: "Performance Ads & Landing Page",
    shortLabel: "Need Ads",
    priceRange: "$1,200 – $3,000",
    timeline: "7 to 10 days",
    summary: "Meta and Google performance campaigns with landing pages, creative testing, tracking and lead follow-up.",
    deliverables: ["50+ Creative & Copy Angles", "Meta & Google Setup", "Conversion & ROAS Rules"],
    icon: Sparkles,
  },
  automations: {
    label: "WhatsApp / Business Automation",
    shortLabel: "Need Automation",
    priceRange: "$800 – $3,500",
    timeline: "1 to 3 weeks",
    summary: "Official Meta Cloud API WhatsApp flows, lead qualification, booking, CRM sync and n8n business automation.",
    deliverables: ["n8n / Python Pipelines", "WhatsApp Cloud API / CRM", "Lead Routing & CRM Sync"],
    icon: Workflow,
  },
};

export function PageBreadcrumb({
  items,
}: {
  items: Array<{ label: string; to?: string }>;
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs font-mono">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <span key={item.label} className="inline-flex items-center gap-1.5">
            {index > 0 && <ChevronRight className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />}
            {item.to && !isLast ? (
              <RouterLink
                to={item.to}
                className="text-[var(--text-muted)] hover:text-[#F5C76A] transition-colors"
              >
                {item.label}
              </RouterLink>
            ) : (
              <span className="text-[#F5C76A]" aria-current={isLast ? "page" : undefined}>
                {item.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}

export function DirectAnswersBlock({
  eyebrow = "Direct Answers · AEO & GEO",
  title = "Quick Answers Before You Start",
  subtitle,
  faqs,
}: {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  faqs: Array<{ question: string; answer: string }>;
}) {
  return (
    <section
      aria-label={title}
      className="mt-16 rounded-2xl border border-[rgba(245,199,106,0.22)] bg-[rgba(15,18,24,0.68)] p-6 sm:p-10"
    >
      <div className="flex items-center gap-2 text-xs font-mono text-[#F5C76A]">
        <HelpCircle className="h-4 w-4 shrink-0" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 max-w-2xl text-xs sm:text-sm text-[var(--text-secondary)]">
          {subtitle}
        </p>
      )}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        {faqs.map((item) => (
          <div
            key={item.question}
            className="aeo-direct-answer rounded-xl border border-[var(--border-subtle)] bg-[rgba(20,24,32,0.75)] p-5"
          >
            <h3 className="font-display text-sm sm:text-base font-semibold text-white">
              {item.question}
            </h3>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
              {item.answer}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export const HOW_TO_GUIDE_SLUGS = [
  "how-to-build-a-website-2026-step-by-step-guide",
  "how-to-build-business-automation-2026-n8n-ai-agents",
  "how-to-build-ai-ad-campaign-2026-meta-google",
  "how-to-build-an-ai-mobile-app-2026-step-by-step",
  "how-to-build-a-website-with-ai-2026",
  "best-ai-automation-tools-small-business-2026",
  "how-much-does-an-ai-website-cost-in-india-2026",
  "ai-chatbot-vs-n8n-whatsapp-automation-2026",
] as const;

export function GuidesSection() {
  const guides = HOW_TO_GUIDE_SLUGS.map((slug) =>
    BLOG_POSTS.find((post) => post.slug === slug),
  ).filter((post): post is NonNullable<typeof post> => Boolean(post));

  return (
    <section id="guides" className="relative py-12 sm:py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-mono text-[#F5C76A]">
              <BookOpen className="h-3.5 w-3.5" />
              <span>How-to Guides · 2026</span>
            </div>
            <h2 className="mt-4 font-display text-2xl sm:text-4xl md:text-5xl font-semibold leading-[1.08] tracking-tight">
              Learn <span className="text-gradient-accent">how to build</span> it yourself — or hire us to ship it.
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
              Free, step-by-step playbooks for building a website, automating your business, running performance ads, and launching a mobile app in 2026 — with real pricing, tools, and launch checklists. Includes India website costs and AI chatbot vs n8n WhatsApp automation.
            </p>
          </div>
          <RouterLink
            to="/blog"
            className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#F5C76A] hover:underline"
          >
            <span>All guides & insights</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </RouterLink>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {guides.map((guide) => (
            <RouterLink
              key={guide.slug}
              to="/blog/$slug"
              params={{ slug: guide.slug }}
              className="group flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.7)] p-5 transition-all duration-300 hover:border-[#F5C76A]/50 hover:bg-[rgba(20,24,32,0.9)]"
            >
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#F5C76A]">
                  {guide.category}
                </span>
                <h3 className="mt-2 font-display text-base sm:text-lg font-semibold leading-snug text-white transition-colors group-hover:text-[#F5C76A]">
                  {guide.metaTitle ?? guide.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] line-clamp-3">
                  {guide.excerpt}
                </p>
              </div>
              <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#F5C76A]">
                <span>Read the guide</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </RouterLink>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <RouterLink
            to="/pricing"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#F5C76A] px-4 py-2.5 text-xs font-semibold text-black transition-all hover:bg-[#e0b255]"
          >
            <span>See transparent pricing</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </RouterLink>
          <RouterLink
            to="/faq"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#F5C76A]/50"
          >
            <span>Browse the FAQ hub</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </RouterLink>
        </div>
      </div>
    </section>
  );
}

export function ProjectBriefForm({
  defaultPillar = "websites",
  compact = false,
}: {
  defaultPillar?: PillarKey;
  compact?: boolean;
}) {
  const [pillar, setPillar] = useState<PillarKey>(defaultPillar);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [goal, setGoal] = useState("");
  const [timeline, setTimeline] = useState("Within 2–4 weeks");
  const [copied, setCopied] = useState(false);

  const selected = PILLAR_SCOPE_MAP[pillar];

  const briefText = [
    `Project Inquiry — ${STUDIO_INFO.name}`,
    `Need: ${selected.label}`,
    `Target Scope: ${selected.priceRange} (${selected.timeline})`,
    `Preferred Timeline: ${timeline}`,
    name.trim() ? `Name: ${name.trim()}` : null,
    contact.trim() ? `Reply To: ${contact.trim()}` : null,
    goal.trim() ? `Project Details: ${goal.trim()}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappHref = `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(briefText)}`;
  const emailSubject = encodeURIComponent(`[Project Inquiry] ${selected.shortLabel} — THERUINS`);
  const emailHref = `mailto:${STUDIO_INFO.email}?subject=${emailSubject}&body=${encodeURIComponent(briefText)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(briefText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className={`rounded-2xl border border-[rgba(245,199,106,0.28)] bg-[rgba(12,15,21,0.9)] text-left ${
        compact ? "p-5 sm:p-7" : "p-6 sm:p-10"
      }`}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#F5C76A]">
            Instant Scope & Discovery Brief
          </span>
          <h3 className="mt-1 font-display text-xl sm:text-2xl font-semibold text-white">
            Tell us what you need built
          </h3>
        </div>
        <div className="rounded-xl border border-[rgba(245,199,106,0.25)] bg-[rgba(245,199,106,0.08)] px-3.5 py-2 font-mono text-xs">
          <div className="text-[10px] uppercase text-[var(--text-muted)]">Typical Sprint</div>
          <div className="font-semibold text-[#F5C76A]">
            {selected.priceRange} · {selected.timeline}
          </div>
        </div>
      </div>

      {/* Pillar Selector */}
      <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4" role="radiogroup" aria-label="Select service pillar">
        {(Object.keys(PILLAR_SCOPE_MAP) as PillarKey[]).map((key) => {
          const item = PILLAR_SCOPE_MAP[key];
          const Icon = item.icon;
          const active = pillar === key;
          return (
            <button
              key={key}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setPillar(key)}
              className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C76A] ${
                active
                  ? "border-[#F5C76A] bg-[#F5C76A]/15 text-white shadow-[0_0_20px_rgba(245,199,106,0.12)]"
                  : "border-[var(--border-subtle)] bg-[rgba(255,255,255,0.03)] text-[var(--text-secondary)] hover:border-[rgba(245,199,106,0.4)] hover:text-white"
              }`}
            >
              <Icon className={`h-4 w-4 shrink-0 ${active ? "text-[#F5C76A]" : "text-[var(--text-muted)]"}`} />
              <span>{item.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Live Scope Preview */}
      <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[rgba(255,255,255,0.02)] p-4">
        <p className="text-xs sm:text-sm text-[var(--text-secondary)]">{selected.summary}</p>
        <div className="mt-3 flex flex-wrap gap-3">
          {selected.deliverables.map((d) => (
            <span key={d} className="inline-flex items-center gap-1.5 text-[11px] font-mono text-white/90">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#F5C76A]" />
              {d}
            </span>
          ))}
        </div>
      </div>

      {/* Inputs */}
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div>
          <label htmlFor="brief-name" className="block text-[11px] font-mono uppercase text-[var(--text-muted)]">
            Your Name
          </label>
          <input
            id="brief-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex / Founder"
            className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[rgba(255,255,255,0.03)] px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-[var(--text-muted)] outline-none transition-colors focus:border-[#F5C76A]"
          />
        </div>
        <div>
          <label htmlFor="brief-contact" className="block text-[11px] font-mono uppercase text-[var(--text-muted)]">
            Email or WhatsApp
          </label>
          <input
            id="brief-contact"
            type="text"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="you@company.com"
            className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[rgba(255,255,255,0.03)] px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-[var(--text-muted)] outline-none transition-colors focus:border-[#F5C76A]"
          />
        </div>
        <div>
          <label htmlFor="brief-timeline" className="block text-[11px] font-mono uppercase text-[var(--text-muted)]">
            Target Launch
          </label>
          <select
            id="brief-timeline"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[#10131a] px-3.5 py-2.5 text-xs sm:text-sm text-white outline-none transition-colors focus:border-[#F5C76A]"
          >
            <option value="ASAP (This Week)">ASAP (This Week)</option>
            <option value="Within 2–4 weeks">Within 2–4 weeks</option>
            <option value="Within 1–2 months">Within 1–2 months</option>
            <option value="Exploring budget & roadmap">Exploring budget & roadmap</option>
          </select>
        </div>
      </div>

      <div className="mt-3">
        <label htmlFor="brief-goal" className="block text-[11px] font-mono uppercase text-[var(--text-muted)]">
          What do you want to build or automate?
        </label>
        <textarea
          id="brief-goal"
          rows={2}
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          placeholder="e.g., I need an AI-powered SaaS website with lead automation, WhatsApp follow-up, and Meta ad funnel..."
          className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[rgba(255,255,255,0.03)] px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-[var(--text-muted)] outline-none transition-colors focus:border-[#F5C76A]"
        />
      </div>

      {/* Zero-friction Actions */}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-[#F5C76A] px-4 py-2.5 text-xs font-semibold text-black transition-all hover:bg-[#e5b85c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C76A]"
        >
          <MessageSquare className="h-4 w-4" />
          Send Brief on WhatsApp
        </a>
        <a
          href={emailHref}
          className="inline-flex items-center gap-2 rounded-xl border border-[rgba(245,199,106,0.4)] bg-[rgba(245,199,106,0.08)] px-4 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[rgba(245,199,106,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C76A]"
        >
          <Mail className="h-4 w-4 text-[#F5C76A]" />
          Email Brief ({STUDIO_INFO.email})
        </a>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[rgba(255,255,255,0.04)] px-3.5 py-2.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[#F5C76A]/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C76A]"
        >
          <Copy className="h-3.5 w-3.5 text-[#F5C76A]" />
          {copied ? "Brief Copied!" : "Copy Brief"}
        </button>
        <a
          href={`tel:${STUDIO_INFO.telephone}`}
          className="inline-flex items-center gap-1.5 px-2 py-2 text-xs font-mono text-[var(--text-muted)] hover:text-[#F5C76A] transition-colors"
        >
          <Phone className="h-3.5 w-3.5" />
          {STUDIO_INFO.displayPhone}
        </a>
      </div>
    </div>
  );
}
