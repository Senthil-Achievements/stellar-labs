import { createFileRoute, Link as RouterLink } from "@tanstack/react-router";
import { SiteChrome, FadeUp, SectionLabel, MagneticButton } from "@/components/Portfolio";
import { DirectAnswersBlock, PageBreadcrumb } from "@/components/GrowthBlocks";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageHead,
  buildWebPageSchema,
  SITE_URL,
} from "@/lib/seo";
import { MapPin, Phone, Mail, CheckCircle2, ArrowLeft, Building2 } from "lucide-react";

const PAGE_TITLE = "Website, App & Automation Services in Chennai | THERUINS";
const PAGE_DESC =
  "THERUINS serves Chennai businesses from its Coimbatore studio with custom websites, web and mobile apps, performance ads and WhatsApp automation.";
const PAGE_KEYWORDS =
  "website development Chennai, web design company Chennai, app development Chennai, WhatsApp automation Chennai, business automation Tamil Nadu, software studio Coimbatore serving Chennai, THERUINS Chennai";

export const Route = createFileRoute("/locations/chennai")({
  head: () =>
    buildPageHead({
      title: PAGE_TITLE,
      description: PAGE_DESC,
      keywords: PAGE_KEYWORDS,
      path: "/locations/chennai",
    }),
  component: ChennaiLocationPage,
});

const CHENNAI_FAQS = [
  {
    question: "Does THERUINS serve clients in Chennai?",
    answer:
      "Yes. THERUINS is based in Coimbatore, Tamil Nadu, and works with businesses in Chennai remotely through video calls, phone and WhatsApp. We build custom websites, web and mobile apps, performance ads and WhatsApp automation for Chennai clients with fixed-scope pricing and full source-code ownership.",
  },
  {
    question: "Can we meet in person if we are in Chennai?",
    answer:
      "Our studio is in Coimbatore, so most Chennai projects run remotely with weekly demos and shared milestones. For larger engagements we can arrange an on-site discovery workshop in Chennai by appointment. Start with a 30-minute call at https://theruins.in/contact.",
  },
  {
    question: "How much does a website or mobile app cost for a Chennai business?",
    answer:
      "Custom websites start at $1,500 (about ₹1.25 lakh) and ship in 2–4 weeks. Cross-platform apps start at $2,500 and ship in 3–6 weeks. WhatsApp automation starts at $800 and performance ads and landing pages start at $1,200. Indian clients receive GST invoices and full source-code ownership.",
  },
  {
    question: "How do we start a project with THERUINS from Chennai?",
    answer:
      "Email senthiln386@gmail.com, WhatsApp or call +91 9003863723, or submit the project brief at https://theruins.in/contact. We reply within 24 hours with a fixed-scope proposal covering deliverables, price and delivery date.",
  },
];

function ChennaiLocationPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://theruins.in/locations/chennai#service",
    name: "Website, App, Performance Ads & Automation Services for Chennai Businesses",
    serviceType: "Web Development, App Development, Performance Ads & Business Automation",
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: ["Chennai", "Tamil Nadu", "India"],
    url: "https://theruins.in/locations/chennai",
    description: PAGE_DESC,
  };

  const advantages = [
    {
      title: "Direct access to the engineers",
      desc: "You speak directly with the people designing and building your website, app, ads or automation — no account-manager layers.",
    },
    {
      title: "Tamil Nadu timezone and language fit",
      desc: "We work on IST business hours and communicate in English or Tamil, with daily updates over WhatsApp, email or video calls.",
    },
    {
      title: "Fixed scope and transparent pricing",
      desc: "Every proposal lists deliverables, price and delivery date before work begins, with milestone payments and no surprise development charges.",
    },
    {
      title: "Full source-code and account ownership",
      desc: "Your website code, app source, ad accounts, WhatsApp setup and domain remain in your name, with documentation at handover.",
    },
  ];

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Service Areas", path: "/locations" },
    { name: "Chennai, India", path: "/locations/chennai" },
  ]);
  const webPageSchema = buildWebPageSchema({
    title: PAGE_TITLE,
    description: PAGE_DESC,
    path: "/locations/chennai",
  });
  const faqSchema = buildFaqSchema(CHENNAI_FAQS, "/locations/chennai");

  return (
    <SiteChrome>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="pt-24 sm:pt-32 pb-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <PageBreadcrumb
            items={[
              { label: "Home", to: "/" },
              { label: "Locations", to: "/locations" },
              { label: "Chennai, India" },
            ]}
          />
          <RouterLink
            to="/locations"
            className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text-muted)] hover:text-[#F5C76A] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Service Areas
          </RouterLink>

          {/* Hero */}
          <div className="mt-6 max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-mono text-[#F5C76A]">
              <MapPin className="h-3.5 w-3.5" />
              <span>Serving Chennai from our Coimbatore studio</span>
            </div>
            <h1 className="mt-4 font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white">
              Website, App &amp; Automation Services in <span className="text-gradient-accent">Chennai</span>
            </h1>
            <p className="mt-5 text-sm sm:text-base md:text-lg leading-relaxed text-[var(--text-secondary)]">
              THERUINS is a software studio based in Coimbatore, Tamil Nadu. We design and build custom websites, web and mobile apps, performance ads and landing pages, and WhatsApp automation for businesses in Chennai, across Tamil Nadu and worldwide.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <MagneticButton href="tel:+919003863723" primary>
                Call +91 9003863723
              </MagneticButton>
              <MagneticButton href="/contact">
                Book a Discovery Call
              </MagneticButton>
            </div>
          </div>

          {/* Verified NAP card */}
          <div className="mt-14 rounded-3xl border border-[rgba(245,199,106,0.3)] bg-[radial-gradient(ellipse_at_top,rgba(245,199,106,0.06),rgba(15,18,24,0.9))] p-6 sm:p-10 shadow-xl">
            <div className="flex items-center gap-2 text-xs font-mono text-[#F5C76A]">
              <Building2 className="h-4 w-4" />
              <span>Verified Business Information · NAP Ground Truth</span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-semibold text-white">
              THERUINS — Studio Details
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 font-mono text-xs">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[rgba(20,24,32,0.8)] p-4">
                <div className="text-[10px] text-[var(--text-muted)] uppercase">Business Name</div>
                <div className="mt-1 font-semibold text-white">THERUINS</div>
                <div className="mt-0.5 text-[11px] text-[var(--text-secondary)]">Formerly The Ruins AI</div>
              </div>

              <div className="rounded-xl border border-[var(--border-subtle)] bg-[rgba(20,24,32,0.8)] p-4">
                <div className="text-[10px] text-[var(--text-muted)] uppercase">Studio Location</div>
                <div className="mt-1 font-semibold text-[#F5C76A]">Coimbatore, Tamil Nadu</div>
                <div className="mt-0.5 text-[11px] text-[var(--text-secondary)]">Serving Chennai remotely · India</div>
              </div>

              <div className="rounded-xl border border-[var(--border-subtle)] bg-[rgba(20,24,32,0.8)] p-4">
                <div className="text-[10px] text-[var(--text-muted)] uppercase">Direct Telephone</div>
                <div className="mt-1 font-semibold text-white">
                  <a href="tel:+919003863723" className="hover:text-[#F5C76A] transition-colors">
                    +91 9003863723
                  </a>
                </div>
                <div className="mt-0.5 text-[11px] text-[var(--text-secondary)]">Voice &amp; WhatsApp</div>
              </div>

              <div className="rounded-xl border border-[var(--border-subtle)] bg-[rgba(20,24,32,0.8)] p-4">
                <div className="text-[10px] text-[var(--text-muted)] uppercase">Office Hours</div>
                <div className="mt-1 font-semibold text-[#F5C76A]">Mon – Sat: 9 AM – 7 PM IST</div>
                <div className="mt-0.5 text-[11px] text-[var(--text-secondary)]">Email senthiln386@gmail.com</div>
              </div>
            </div>
          </div>

          {/* Local Advantages */}
          <div className="mt-16 sm:mt-24">
            <FadeUp>
              <SectionLabel>Working With Chennai Clients</SectionLabel>
              <h2 className="mt-3 font-display text-2xl sm:text-4xl font-semibold text-white">
                Why Chennai businesses choose THERUINS
              </h2>
            </FadeUp>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {advantages.map((adv, i) => (
                <div
                  key={i}
                  className="glass-card relative rounded-2xl border border-[var(--border-subtle)] p-6 sm:p-8"
                >
                  <CheckCircle2 className="h-5 w-5 text-[#F5C76A]" />
                  <h3 className="mt-3 font-display text-xl font-semibold text-white">
                    {adv.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {adv.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <DirectAnswersBlock
            eyebrow="Chennai FAQ · AEO"
            title="Serving Chennai Businesses — Direct Answers"
            subtitle="Direct answers on working with THERUINS from Chennai, pricing, in-person meetings and how to start."
            faqs={CHENNAI_FAQS}
          />

          {/* CTA */}
          <div className="mt-16 text-center">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
              Start your Chennai project with THERUINS
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[var(--text-secondary)]">
              Tell us what you need and get a fixed-scope proposal within 24 hours.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <MagneticButton href="/contact" primary>
                Book a Call
              </MagneticButton>
              <MagneticButton href="https://wa.me/919003863723">
                <span className="inline-flex items-center gap-2">
                  <Phone className="h-4 w-4" /> WhatsApp
                </span>
              </MagneticButton>
              <a
                href="mailto:senthiln386@gmail.com"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] px-4 py-2.5 text-xs font-semibold text-white hover:border-[#F5C76A]/50"
              >
                <Mail className="h-4 w-4 text-[#F5C76A]" /> senthiln386@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </SiteChrome>
  );
}
