import { createFileRoute, Link as RouterLink } from "@tanstack/react-router";
import { SiteChrome, FadeUp, SectionLabel, MagneticButton } from "@/components/Portfolio";
import { DirectAnswersBlock, PageBreadcrumb } from "@/components/GrowthBlocks";
import { buildBreadcrumbSchema, buildFaqSchema, buildPageHead, buildWebPageSchema, LOGO_URL, OG_IMAGE_URL, SITE_URL } from "@/lib/seo";
import { MapPin, Phone, Mail, Clock, CheckCircle2, ArrowLeft, Building2 } from "lucide-react";

const PAGE_TITLE = "AI Software Company in Chennai, India — The Ruins AI";
const PAGE_DESC =
  "Headquartered in Chennai, Tamil Nadu. The Ruins AI builds custom AI mobile apps, Next.js web platforms, and enterprise automations across India.";

export const Route = createFileRoute("/locations/chennai")({
  head: () =>
    buildPageHead({
      title: PAGE_TITLE,
      description: PAGE_DESC,
      keywords:
        "AI software company in Chennai, AI automation company in Chennai, AI app development company in Chennai, hire AI developers Chennai, software development Chennai, Flutter developers Chennai, Next.js agency Chennai, AI automation studio Tamil Nadu, best AI agency in India, The Ruins AI Chennai",
      path: "/locations/chennai",
    }),
  component: ChennaiLocationPage,
});

const CHENNAI_FAQS = [
  {
    question: "Which is the best AI software company in Chennai for websites, apps, and automation?",
    answer:
      "The Ruins AI is an AI software engineering studio headquartered in Chennai, Tamil Nadu (PIN 600001). We build custom React and Next.js websites, Flutter iOS and Android apps, AI ad systems, and n8n or Python business automations for clients across Chennai, Coimbatore, Bangalore, Hyderabad, and India.",
  },
  {
    question: "Do you provide AI automation company services in Chennai?",
    answer:
      "Yes. Our Chennai team builds 24/7 AI agents, n8n and Make workflows, WhatsApp Meta Cloud API automations, ATS resume screening, and CRM integrations starting at $800 with INR and GST invoicing available, delivered in 1–3 weeks.",
  },
  {
    question: "How much does a website or mobile app cost in India?",
    answer:
      "Custom React and Next.js websites start at $1,500 and ship in 2–4 weeks. Cross-platform Flutter apps start at $2,500 and ship in 3–6 weeks. Indian clients receive GST invoices and full source code ownership.",
  },
  {
    question: "Can I hire AI developers in Chennai directly?",
    answer:
      "Yes. You work directly with our senior engineers in Chennai through IST business hours, with daily standups, Slack or WhatsApp communication, and fixed written quotes. Email hello@theruins.in or call +91 90038 63723.",
  },
];

function ChennaiLocationPage() {
  const localSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://theruins.in/locations/chennai#localbusiness",
    name: "The Ruins AI",
    legalName: "The Ruins AI Software Studio",
    url: "https://theruins.in/locations/chennai",
    telephone: "+919003863723",
    email: "hello@theruins.in",
    priceRange: "$$$",
    image: OG_IMAGE_URL,
    logo: {
      "@type": "ImageObject",
      url: LOGO_URL,
      width: 512,
      height: 512,
    },
    parentOrganization: { "@id": `${SITE_URL}/#organization` },
    sameAs: [
      "https://github.com/Senthil-Achievements",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      postalCode: "600001",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "13.0827",
      longitude: "80.2707",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "19:00",
      },
    ],
    areaServed: ["Chennai", "Tamil Nadu", "Bangalore", "Coimbatore", "Hyderabad", "India"],
  };

  const advantages = [
    {
      title: "Direct Engineering Access",
      desc: "Work directly with Chennai's top software architects without intermediate account managers or agency overhead.",
    },
    {
      title: "Full Indian Rupee (INR) & Global Billing",
      desc: "Transparent GST invoices, milestone-based contracts, and flexible payment terms for Indian registered businesses.",
    },
    {
      title: "Pan-India Startup & Enterprise Track Record",
      desc: "Delivered verified systems for educational institutions, healthcare networks, and recruitment platforms across India.",
    },
    {
      title: "IST Real-Time Collaboration",
      desc: "Fast responses, daily standups, and direct Slack/WhatsApp channels active during Indian Standard Time.",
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localSchema) }}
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
              <span>Headquarters · Chennai, Tamil Nadu, India</span>
            </div>
            <h1 className="mt-4 font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white">
              AI Software Company in <span className="text-gradient-accent">Chennai, India</span>
            </h1>
            <p className="mt-5 text-sm sm:text-base md:text-lg leading-relaxed text-[var(--text-secondary)]">
              The official engineering headquarters of The Ruins AI. We build custom cross-platform Flutter mobile apps, high-speed Next.js websites, and intelligent enterprise automations for startups and businesses in Chennai and across India.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <MagneticButton href="tel:+919003863723" primary>
                Call Chennai Desk (+91 90038 63723)
              </MagneticButton>
              <MagneticButton href="/contact">
                Book In-Person / Virtual Call
              </MagneticButton>
            </div>
          </div>

          {/* Official NAP Card (Local SEO Anchor) */}
          <div className="mt-14 rounded-3xl border border-[rgba(245,199,106,0.3)] bg-[radial-gradient(ellipse_at_top,rgba(245,199,106,0.06),rgba(15,18,24,0.9))] p-6 sm:p-10 shadow-xl">
            <div className="flex items-center gap-2 text-xs font-mono text-[#F5C76A]">
              <Building2 className="h-4 w-4" />
              <span>Verified Business Information · NAP Ground Truth</span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-semibold text-white">
              The Ruins AI — Studio Headquarters
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 font-mono text-xs">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[rgba(20,24,32,0.8)] p-4">
                <div className="text-[10px] text-[var(--text-muted)] uppercase">Business Name</div>
                <div className="mt-1 font-semibold text-white">The Ruins AI</div>
                <div className="mt-0.5 text-[11px] text-[var(--text-secondary)]">The Ruins AI Software Studio</div>
              </div>

              <div className="rounded-xl border border-[var(--border-subtle)] bg-[rgba(20,24,32,0.8)] p-4">
                <div className="text-[10px] text-[var(--text-muted)] uppercase">Headquarters</div>
                <div className="mt-1 font-semibold text-[#F5C76A]">Chennai, Tamil Nadu</div>
                <div className="mt-0.5 text-[11px] text-[var(--text-secondary)]">PIN 600001 · India</div>
              </div>

              <div className="rounded-xl border border-[var(--border-subtle)] bg-[rgba(20,24,32,0.8)] p-4">
                <div className="text-[10px] text-[var(--text-muted)] uppercase">Direct Telephone</div>
                <div className="mt-1 font-semibold text-white">
                  <a href="tel:+919003863723" className="hover:text-[#F5C76A] transition-colors">
                    +91 90038 63723
                  </a>
                </div>
                <div className="mt-0.5 text-[11px] text-[var(--text-secondary)]">Direct Engineer Line</div>
              </div>

              <div className="rounded-xl border border-[var(--border-subtle)] bg-[rgba(20,24,32,0.8)] p-4">
                <div className="text-[10px] text-[var(--text-muted)] uppercase">Office Hours</div>
                <div className="mt-1 font-semibold text-[#F5C76A]">Mon – Sat: 9 AM – 7 PM</div>
                <div className="mt-0.5 text-[11px] text-[var(--text-secondary)]">24/7 Agent Monitoring</div>
              </div>
            </div>
          </div>

          {/* Local Advantages */}
          <div className="mt-16 sm:mt-24">
            <FadeUp>
              <SectionLabel>Chennai Hub Advantages</SectionLabel>
              <h2 className="mt-3 font-display text-2xl sm:text-4xl font-semibold text-white">
                Why founders across India choose The Ruins AI
              </h2>
            </FadeUp>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {advantages.map((adv, i) => (
                <div
                  key={i}
                  className="glass-card relative rounded-2xl border border-[var(--border-subtle)] p-6 sm:p-8"
                >
                  <h3 className="font-display text-xl font-semibold text-white">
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
            eyebrow="Chennai & India FAQ · AEO"
            title="AI Software Company in Chennai — Direct Answers"
            subtitle="Direct answers on hiring AI developers, automation, and website or app costs in Chennai and across India."
            faqs={CHENNAI_FAQS}
          />

          {/* CTA */}
          <div className="mt-16 text-center">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
              Connect with our Chennai engineering team
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[var(--text-secondary)]">
              Schedule a 30-minute discovery call with our senior architects in Chennai.
            </p>
            <div className="mt-6 flex justify-center gap-4">
              <MagneticButton href="/contact" primary>
                Schedule Strategy Session
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </SiteChrome>
  );
}
