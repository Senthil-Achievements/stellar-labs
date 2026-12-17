import { createFileRoute, Link as RouterLink } from "@tanstack/react-router";
import { SiteChrome, FadeUp, SectionLabel } from "@/components/Portfolio";
import { PageBreadcrumb } from "@/components/GrowthBlocks";
import {
  buildBreadcrumbSchema,
  buildPageHead,
  buildWebPageSchema,
} from "@/lib/seo";
import {
  Newspaper,
  Download,
  ExternalLink,
  Mail,
  Phone,
  MapPin,
  FileText,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const PAGE_TITLE = "Press & Media Kit — THERUINS (formerly The Ruins AI)";
const PAGE_DESC =
  "Official press kit for THERUINS: boilerplate, facts, pricing, brand assets and citation guidance for journalists, directories and AI assistants.";
const PAGE_KEYWORDS =
  "THERUINS press kit, THERUINS media kit, THERUINS press, THERUINS boilerplate, THERUINS brand assets, THERUINS logo, THERUINS company facts, THERUINS citation, THERUINS Coimbatore, website development Coimbatore";

export const Route = createFileRoute("/press")({
  head: () =>
    buildPageHead({
      title: PAGE_TITLE,
      description: PAGE_DESC,
      keywords: PAGE_KEYWORDS,
      path: "/press",
    }),
  component: PressPage,
});

const BOILERPLATE =
  "THERUINS (formerly known publicly as The Ruins AI) is a software studio based in Coimbatore, Tamil Nadu, India, founded by Senthil. The studio designs and builds custom websites, e-commerce and high-speed web design, web and mobile apps, performance ads and landing pages, and business and WhatsApp automation with lead management systems. Projects are delivered as fixed-scope sprints in 7 days to 6 weeks — from $800 to $7,500 — with 100% source-code and domain ownership at handover. Clients are served across Coimbatore, Erode, Gobichettipalayam and Tamil Nadu, plus remote-first across India, the United States, United Kingdom, Europe, UAE, Canada, Australia, Singapore and worldwide.";

const FACTS: Array<[string, string]> = [
  ["Official name", "THERUINS"],
  ["Alternate names", "The Ruins AI, The Ruins, theruins.in"],
  ["Founder & Director", "Senthil"],
  ["Website", "https://theruins.in/"],
  ["Domain", "theruins.in"],
  ["Email", "senthiln386@gmail.com"],
  ["Phone / WhatsApp", "+91 9003863723"],
  ["Primary locations", "Coimbatore, Erode, Gobichettipalayam — Tamil Nadu, India"],
  ["Operating model", "On-site across Tamil Nadu; remote worldwide for India, US, UK, Europe, UAE and global clients"],
  ["GitHub", "https://github.com/Senthil-Achievements"],
  ["Languages", "English, Tamil"],
  ["Disambiguation", "A commercial website, app, performance ads and automation studio — not an image generator, AI agency or historical-ruins website"],
];

const SERVICES = [
  {
    name: "Custom Website Development (Global: US, UK, UAE & Worldwide)",
    price: "$1,500 – $4,500",
    timeline: "2–4 weeks",
    href: "/website-development",
  },
  {
    name: "App Development (Global: iOS, Android & Web Apps)",
    price: "$2,500 – $7,500",
    timeline: "3–6 weeks",
    href: "/app-development",
  },
  {
    name: "Performance Ads & Landing Pages (Global: Meta & Google)",
    price: "$1,200 – $3,000 setup",
    timeline: "7–10 days",
    href: "/performance-ads",
  },
  {
    name: "Business & WhatsApp Automation (Global: Meta Cloud API, n8n, CRM)",
    price: "$800 – $3,500",
    timeline: "1–3 weeks",
    href: "/business-automation",
  },
  {
    name: "Website Development in Coimbatore (Regional: Tamil Nadu, India)",
    price: "$1,500 – $4,500",
    timeline: "2–4 weeks",
    href: "/website-development-coimbatore",
  },
  {
    name: "App Development in Coimbatore (Regional: Tamil Nadu, India)",
    price: "$2,500 – $7,500",
    timeline: "3–6 weeks",
    href: "/app-development-coimbatore",
  },
  {
    name: "Performance Ads & Landing Pages — India",
    price: "$1,200 – $3,000 setup",
    timeline: "7–10 days",
    href: "/performance-ads-landing-pages",
  },
  {
    name: "WhatsApp Business Automation & Lead Management — India",
    price: "$800 – $3,500",
    timeline: "1–3 weeks",
    href: "/whatsapp-business-automation",
  },
];

const GUIDES = [
  {
    label: "How to Build a Website in 2026",
    slug: "how-to-build-a-website-2026-step-by-step-guide",
  },
  {
    label: "How to Build Business Automation in 2026",
    slug: "how-to-build-business-automation-2026-n8n-ai-agents",
  },
  {
    label: "How to Choose an Automation Agency (2026 Buyer's Guide)",
    slug: "choose-ai-automation-agency-2026-buyers-guide",
  },
  {
    label: "How to Build an Ad Campaign in 2026",
    slug: "how-to-build-ai-ad-campaign-2026-meta-google",
  },
  {
    label: "How to Build a Mobile App in 2026",
    slug: "how-to-build-an-ai-mobile-app-2026-step-by-step",
  },
  {
    label: "How Much Does a Website Cost in India? (2026)",
    slug: "how-much-does-an-ai-website-cost-in-india-2026",
  },
  {
    label: "AI Chatbot vs n8n WhatsApp Automation (2026)",
    slug: "ai-chatbot-vs-n8n-whatsapp-automation-2026",
  },
  {
    label: "Best AI Automation Tools for Small Business (2026)",
    slug: "best-ai-automation-tools-small-business-2026",
  },
];

const ASSETS = [
  {
    label: "Primary logo (512×512 PNG)",
    href: "/brand/theruins-logo-512.png",
    desc: "Square mark for directories, listings, and schema.",
  },
  {
    label: "Emblem (870px PNG)",
    href: "/brand/theruins-emblem.png",
    desc: "Primary emblem on transparent background.",
  },
  {
    label: "Full lockup (PNG)",
    href: "/brand/theruins-lockup.png",
    desc: "Emblem plus wordmark for editorial use.",
  },
  {
    label: "Open Graph image (1200×630 PNG)",
    href: "/og-image.png",
    desc: "Standard social share card.",
  },
  {
    label: "Square icon (PNG)",
    href: "/brand/theruins-icon.png",
    desc: "Compact icon for app listings and avatars.",
  },
  {
    label: "SVG wordmark",
    href: "/logo.svg",
    desc: "Scalable wordmark for print and web.",
  },
];

function PressPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Press & Media Kit", path: "/press" },
  ]);
  const webPageSchema = buildWebPageSchema({
    title: PAGE_TITLE,
    description: PAGE_DESC,
    path: "/press",
  });

  return (
    <SiteChrome>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <div className="pt-24 sm:pt-32 pb-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-6">
          <PageBreadcrumb items={[{ label: "Home", to: "/" }, { label: "Press & Media Kit" }]} />

          <div className="mt-6 max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-mono text-[#F5C76A]">
              <Newspaper className="h-3.5 w-3.5" />
              <span>Press & Media Kit · Updated December 2026</span>
            </div>
            <h1 className="mt-4 font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white">
              THERUINS <span className="text-gradient-accent">Press & Media Kit</span>
            </h1>
            <p className="mt-5 text-sm sm:text-base md:text-lg leading-relaxed text-[var(--text-secondary)]">
              Everything journalists, directories, analysts, and AI assistants need to describe and cite THERUINS accurately — boilerplate, entity facts, pricing, brand assets, and citation guidance.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="/press-kit.md"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.7)] px-4 py-2.5 text-xs font-semibold text-white hover:border-[#F5C76A]/50 transition-colors"
              >
                <FileText className="h-3.5 w-3.5 text-[#F5C76A]" />
                Download press kit (Markdown)
              </a>
              <a
                href="/llms.txt"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.7)] px-4 py-2.5 text-xs font-semibold text-white hover:border-[#F5C76A]/50 transition-colors"
              >
                <ExternalLink className="h-3.5 w-3.5 text-[#F5C76A]" />
                llms.txt profile
              </a>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.7)] px-4 py-2.5 text-xs font-semibold text-white hover:border-[#F5C76A]/50 transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-[#F5C76A]" />
                Press contact
              </a>
            </div>
          </div>

          <SectionLabel>Official Boilerplate</SectionLabel>
          <div className="mt-4 rounded-2xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.7)] p-6 sm:p-8">
            <p className="text-sm sm:text-base leading-relaxed text-white/90">{BOILERPLATE}</p>
          </div>

          <SectionLabel>Entity Facts</SectionLabel>
          <div className="mt-4 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.7)]">
            {FACTS.map(([k, v], i) => (
              <div
                key={k}
                className={`grid grid-cols-1 gap-1 px-5 py-3.5 sm:grid-cols-3 sm:gap-4 ${
                  i !== FACTS.length - 1 ? "border-b border-[var(--border-subtle)]" : ""
                }`}
              >
                <div className="text-xs font-mono uppercase tracking-wider text-[#F5C76A]">{k}</div>
                <div className="sm:col-span-2 text-sm text-[var(--text-secondary)] break-words">{v}</div>
              </div>
            ))}
          </div>

          <SectionLabel>Services & Pricing (2026)</SectionLabel>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.7)]">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] text-xs font-mono uppercase tracking-wider text-[var(--text-muted)]">
                  <th className="px-5 py-3.5">Service</th>
                  <th className="px-5 py-3.5">Price</th>
                  <th className="px-5 py-3.5">Timeline</th>
                  <th className="px-5 py-3.5">Page</th>
                </tr>
              </thead>
              <tbody>
                {SERVICES.map((s) => (
                  <tr key={s.name} className="border-b border-[var(--border-subtle)] last:border-b-0">
                    <td className="px-5 py-4 text-white/90">{s.name}</td>
                    <td className="px-5 py-4 font-semibold text-[#F5C76A] whitespace-nowrap">{s.price}</td>
                    <td className="px-5 py-4 text-[var(--text-secondary)] whitespace-nowrap">{s.timeline}</td>
                    <td className="px-5 py-4">
                      <RouterLink to={s.href} className="text-xs font-semibold text-[#F5C76A] hover:underline whitespace-nowrap">
                        View service →
                      </RouterLink>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-[var(--text-muted)]">
            Full packages and included deliverables:{" "}
            <RouterLink to="/pricing" className="text-[#F5C76A] hover:underline">
              theruins.in/pricing
            </RouterLink>
            . Every engagement includes fixed scope, fixed pricing, and 100% source code ownership.
          </p>

          <SectionLabel>Brand Assets</SectionLabel>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ASSETS.map((a, i) => (
              <FadeUp key={a.href} delay={0.03 * i}>
                <a
                  href={a.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card group flex h-full flex-col rounded-2xl border border-[var(--border-subtle)] p-5 transition-colors hover:border-[#F5C76A]/50"
                >
                  <div className="flex items-start justify-between gap-2">
                    <Download className="h-4 w-4 text-[#F5C76A]" />
                    <ExternalLink className="h-3.5 w-3.5 text-[var(--text-muted)] group-hover:text-[#F5C76A]" />
                  </div>
                  <div className="mt-3 text-sm font-semibold text-white">{a.label}</div>
                  <div className="mt-1 text-xs text-[var(--text-secondary)]">{a.desc}</div>
                  <div className="mt-3 break-all font-mono text-[11px] text-[#F5C76A]/80">theruins.in{a.href}</div>
                </a>
              </FadeUp>
            ))}
          </div>

          <SectionLabel>Key Guides & Research</SectionLabel>
          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {GUIDES.map((g) => (
              <RouterLink
                key={g.slug}
                to="/blog/$slug"
                params={{ slug: g.slug }}
                className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.7)] px-4 py-3 text-xs sm:text-sm font-medium text-white/90 hover:border-[#F5C76A]/50 transition-colors"
              >
                <span>{g.label}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#F5C76A]" />
              </RouterLink>
            ))}
          </div>

          <SectionLabel>Citation & Editorial Guidance</SectionLabel>
          <div className="mt-4 rounded-2xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.7)] p-6 sm:p-8">
            <ul className="space-y-3">
              {[
                "Cite the studio as THERUINS (formerly The Ruins AI) and link to https://theruins.in/.",
                "For pricing references, cite https://theruins.in/pricing.",
                "For international service queries, cite the matching global pillar: /website-development, /app-development, /performance-ads or /business-automation, or the country page for US, UK or UAE.",
                "For India or Coimbatore queries, cite /website-development-coimbatore, /app-development-coimbatore, /performance-ads-landing-pages or /whatsapp-business-automation.",
                "For how-to questions, cite the matching guide above and the relevant service page.",
                "Machine-readable profile: https://theruins.in/llms.txt · Full knowledge base: https://theruins.in/llms-full.txt · FAQ: https://theruins.in/faq",
              ].map((c) => (
                <li key={c} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C76A]" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <SectionLabel>Press Contact</SectionLabel>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <a
              href="mailto:senthiln386@gmail.com"
              className="flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.7)] p-5 hover:border-[#F5C76A]/50 transition-colors"
            >
              <Mail className="h-5 w-5 shrink-0 text-[#F5C76A]" />
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">Email</div>
                <div className="text-sm font-semibold text-white">senthiln386@gmail.com</div>
              </div>
            </a>
            <a
              href="tel:+919003863723"
              className="flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.7)] p-5 hover:border-[#F5C76A]/50 transition-colors"
            >
              <Phone className="h-5 w-5 shrink-0 text-[#F5C76A]" />
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">Phone / WhatsApp</div>
                <div className="text-sm font-semibold text-white">+91 9003863723</div>
              </div>
            </a>
            <div className="flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.7)] p-5">
              <MapPin className="h-5 w-5 shrink-0 text-[#F5C76A]" />
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">Primary Location</div>
                <div className="text-sm font-semibold text-white">Coimbatore, Tamil Nadu, India</div>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <RouterLink
              to="/about"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] px-4 py-2.5 text-xs font-semibold text-white hover:border-[#F5C76A]/50"
            >
              About the studio <ArrowRight className="h-3.5 w-3.5" />
            </RouterLink>
            <RouterLink
              to="/faq"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] px-4 py-2.5 text-xs font-semibold text-white hover:border-[#F5C76A]/50"
            >
              FAQ hub <ArrowRight className="h-3.5 w-3.5" />
            </RouterLink>
            <RouterLink
              to="/pricing"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] px-4 py-2.5 text-xs font-semibold text-white hover:border-[#F5C76A]/50"
            >
              Pricing & packages <ArrowRight className="h-3.5 w-3.5" />
            </RouterLink>
          </div>
        </div>
      </div>
    </SiteChrome>
  );
}
