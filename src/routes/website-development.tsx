import { createFileRoute } from "@tanstack/react-router";
import {
  ServicePillarPage,
  pillarHead,
  type PillarConfig,
} from "@/components/ServicePillarPage";

const CONFIG: PillarConfig = {
  path: "/website-development",
  breadcrumbLabel: "Website Development",
  eyebrow: "Global Website Development · React, Next.js & E-Commerce",
  metaTitle: "Custom Website Development for Global Brands | THERUINS",
  metaDescription:
    "THERUINS builds custom websites, e-commerce stores and web platforms for businesses worldwide. Fixed-scope projects start at $1,500 in 2–4 weeks.",
  keywords:
    "custom website development company, website development agency for international clients, hire web developers worldwide, React website development, Next.js web development agency, e-commerce website development, high-converting business website, global web design studio, remote website development team, THERUINS website development",
  h1: "Custom Website Development for Global Businesses",
  directAnswer:
    "THERUINS builds custom websites and web platforms for businesses worldwide, combining conversion-focused design, fast React and Next.js development, SEO, analytics and lead capture. We handle strategy, design, build, launch and handover, with fixed-scope projects starting at $1,500 and going live in 2–4 weeks.",
  chatPrompt:
    "Hi THERUINS, I need a custom website for my business. Can you share scope, pricing and timelines?",
  deliverables: [
    "Website strategy, sitemap, wireframes and conversion-focused page structure",
    "Custom responsive design with accessible UI and mobile-first layouts",
    "React and Next.js build with CMS, blog, booking or e-commerce where needed",
    "Technical SEO, schema markup, sitemap, analytics and conversion tracking",
    "Lead capture routed to email, WhatsApp, CRM or Google Sheets",
    "100% source code and domain ownership, documentation and 30 days of post-launch fixes",
  ],
  tiers: [
    {
      tier: "Starter",
      bestFor: "Businesses that need a credible, conversion-ready website fast.",
      includes:
        "Up to 6 custom pages, responsive design, enquiry form, WhatsApp button, on-page SEO, Google Analytics and lead notifications.",
      turnaround: "2 weeks",
      investment: "$1,500",
    },
    {
      tier: "Growth",
      bestFor: "Growing companies that need a content engine or online store.",
      includes:
        "Up to 15 pages or e-commerce catalogue, CMS or blog, technical SEO and schema, speed optimisation, lead routing and 30 days of fixes.",
      turnaround: "3 weeks",
      investment: "$2,500–$3,000",
    },
    {
      tier: "Custom",
      bestFor: "Brands and teams needing bespoke design, integrations or migration.",
      includes:
        "Bespoke design system, e-commerce or web app features, API, CRM or ERP integrations, content migration, multilingual setup and QA.",
      turnaround: "4–6 weeks",
      investment: "$4,500+",
    },
  ],
  process: [
    {
      title: "Discovery",
      description:
        "A 30-minute call to map your audience, offers, pages, integrations and success metrics. You receive a fixed-scope proposal within 24 hours.",
    },
    {
      title: "Build",
      description:
        "We share a staging link and weekly milestones so you can review design, copy, mobile views and functionality before launch.",
    },
    {
      title: "Launch",
      description:
        "We run speed, mobile, form, link, analytics and schema checks, connect your domain, submit your sitemap and verify tracking.",
    },
    {
      title: "Support",
      description:
        "You receive repository access, documentation and a handover walkthrough, plus 30 days of post-launch fixes with no mandatory retainer.",
    },
  ],
  faqs: [
    {
      question: "How much does a custom website cost?",
      answer:
        "THERUINS websites start at $1,500 for a focused six-page business site, $2,500–$3,000 for a larger site or e-commerce build, and $4,500+ for custom platforms and integrations. Every quote is fixed after a discovery call; third-party subscriptions and payment fees are billed separately.",
    },
    {
      question: "How long does it take to build and launch a website?",
      answer:
        "Starter websites usually launch in 2 weeks, Growth sites or e-commerce stores in about 3 weeks, and custom platforms in 4–6 weeks. Timelines assume content, feedback and access are supplied on schedule.",
    },
    {
      question: "Do you work with international clients outside India?",
      answer:
        "Yes. We work remotely with clients across the United States, United Kingdom, Canada, Australia, UAE, Singapore and Europe, with scheduled calls in your time zone, async updates and USD invoicing. Our studio is based in Coimbatore, India.",
    },
    {
      question: "Will I own the website code and domain?",
      answer:
        "Yes, 100%. Your domain stays in your name, the full source code is handed over in your repository, and there is no vendor lock-in or mandatory retainer after launch.",
    },
    {
      question: "Do you build e-commerce and multilingual websites?",
      answer:
        "Yes. We build product catalogues, cart and checkout flows with payment gateway integration, and multilingual or multi-region content structures where your audience needs them.",
    },
  ],
  related: [
    {
      label: "Website Development in Coimbatore",
      to: "/website-development-coimbatore",
      description:
        "Local on-site and remote website development for businesses in Coimbatore, Erode and Gobichettipalayam.",
    },
    {
      label: "Websites & Web Platforms Service",
      to: "/services/ai-websites",
      description:
        "Technical scope for React, Next.js and TanStack builds, including performance, SEO and ownership details.",
    },
    {
      label: "How to Build a Website in 2026",
      to: "/blog/how-to-build-a-website-2026-step-by-step-guide",
      description:
        "A practical step-by-step guide to planning, building and launching a business website.",
    },
    {
      label: "Nonprofit Website Development",
      to: "/nonprofit-website-development",
      description:
        "Donation-focused websites for nonprofits in the US, UK, Canada, Australia, Singapore and beyond.",
    },
    {
      label: "Next.js Website Rebuilds & Migrations",
      to: "/nextjs-website-rebuild-agency",
      description:
        "Rebuild slow WordPress or Wix sites as fast, conversion-focused Next.js websites with a careful SEO migration.",
    },
  ],
  defaultPillar: "websites",
  serviceName: "Custom Website Development",
  serviceType: "Custom Website Design, React & Next.js Development and E-Commerce",
  priceLow: "1500",
  priceHigh: "4500",
  deliveryWindow: "2 to 6 week",
  areaServed: [
    "United States",
    "United Kingdom",
    "Canada",
    "Australia",
    "United Arab Emirates",
    "Singapore",
    "Europe",
    "India",
    "Worldwide",
  ],
  ctaNote:
    "Fixed-scope quote within 24 hours · Serving the US, UK, Canada, Australia, UAE, Singapore, Europe & worldwide",
};

export const Route = createFileRoute("/website-development")({
  head: () => pillarHead(CONFIG),
  component: () => <ServicePillarPage config={CONFIG} />,
});
