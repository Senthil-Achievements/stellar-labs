import { createFileRoute } from "@tanstack/react-router";
import {
  ServicePillarPage,
  pillarHead,
  type PillarConfig,
} from "@/components/ServicePillarPage";

const CONFIG: PillarConfig = {
  path: "/nextjs-website-rebuild-agency",
  breadcrumbLabel: "Next.js Website Rebuilds",
  eyebrow: "Website Rebuilds · WordPress & Wix to Next.js Migrations",
  metaTitle: "Next.js Website Rebuild & Migration Agency | THERUINS",
  metaDescription:
    "THERUINS rebuilds slow WordPress and Wix websites as fast, conversion-focused Next.js sites. Fixed-scope rebuilds start at $1,500 and launch in 2–4 weeks.",
  keywords:
    "Next.js website rebuild agency, WordPress to Next.js migration, Wix to Next.js rebuild, website redesign migration, fast Next.js website development, React website rebuild, improve Core Web Vitals, migrate website SEO redirects, THERUINS Next.js rebuild",
  h1: "Next.js Website Rebuilds for Faster, Converting Sites",
  directAnswer:
    "THERUINS rebuilds slow WordPress, Wix and legacy websites as custom Next.js and React sites built for speed, search visibility and conversions. We handle content migration, redirects, analytics, CRM forms and launch QA, with fixed-scope rebuilds starting at $1,500 and going live in 2–4 weeks.",
  chatPrompt:
    "Hi THERUINS, I want to rebuild my slow WordPress or Wix website on Next.js. Can you share scope, pricing and migration details?",
  deliverables: [
    "Audit of your current site structure, page speed, SEO setup, forms and tracking",
    "Page-by-page migration plan, content migration and 301 redirect map",
    "Custom Next.js and React rebuild with responsive, conversion-focused UI",
    "Core Web Vitals and mobile performance work: image optimisation, code splitting, clean markup",
    "SEO migration checklist: metadata, schema, sitemap, redirects and Search Console handover",
    "Lead forms, CRM or WhatsApp routing, analytics, source-code ownership and 30 days of fixes",
  ],
  tiers: [
    {
      tier: "Starter",
      bestFor: "Small business sites moving off a slow template or builder.",
      includes:
        "Up to 6 rebuilt pages, content migration, redirect map, responsive Next.js build, on-page SEO, analytics and lead form setup.",
      turnaround: "2 weeks",
      investment: "$1,500",
    },
    {
      tier: "Growth",
      bestFor: "Companies with a blog, service pages and established search traffic.",
      includes:
        "Up to 15 pages or blog/CMS setup, full redirect map, technical SEO and schema, speed optimisation, lead routing and 30 days of fixes.",
      turnaround: "3 weeks",
      investment: "$2,500–$3,000",
    },
    {
      tier: "Custom",
      bestFor: "E-commerce, multilingual or integration-heavy websites.",
      includes:
        "Bespoke design system, e-commerce or web app features, API/CRM/ERP integrations, content migration, multilingual setup and launch QA.",
      turnaround: "4–6 weeks",
      investment: "$4,500+",
    },
  ],
  process: [
    {
      title: "Discovery",
      description:
        "We review your current site, page inventory, traffic priorities, integrations and content, then send a fixed-scope rebuild plan and redirect strategy within 24 hours.",
    },
    {
      title: "Build",
      description:
        "We rebuild priority pages first on a staging URL, migrate content and redirects, and share weekly previews so you can review copy, mobile views and speed.",
    },
    {
      title: "Launch",
      description:
        "We run link, redirect, form, speed, analytics and schema checks, connect your domain, submit the sitemap and monitor the first days after cutover.",
    },
    {
      title: "Support",
      description:
        "You receive repository access, redirect documentation and a handover walkthrough, plus 30 days of post-launch fixes with no mandatory retainer.",
    },
  ],
  faqs: [
    {
      question: "How much does a Next.js website rebuild cost?",
      answer:
        "THERUINS rebuilds start at $1,500 for a focused six-page site, $2,500–$3,000 for a larger site with blog or CMS and migration, and $4,500+ for e-commerce, multilingual or integration-heavy builds. Fixed scope and a redirect plan are agreed before work starts.",
    },
    {
      question: "Can you migrate our WordPress or Wix content without losing our SEO?",
      answer:
        "We migrate your pages and posts, preserve titles and descriptions where appropriate, map old URLs to new ones with 301 redirects, update the sitemap and schema, and hand over a redirect report. Search rankings depend on many factors, so we do not guarantee positions — but we build the technical migration carefully to reduce risk.",
    },
    {
      question: "Why rebuild on Next.js instead of staying on WordPress or Wix?",
      answer:
        "Next.js gives you a custom, fast front end without page-builder bloat or plugin sprawl, stronger performance and security, and full source-code ownership. If your team needs simple editing, we can connect a CMS for blogs and pages; if your current site already works well, we will say so during discovery.",
    },
    {
      question: "How long does a website rebuild take?",
      answer:
        "Starter rebuilds usually launch in 2 weeks, Growth sites in about 3 weeks, and custom builds in 4–6 weeks. Timelines assume content, feedback, access and a decision-maker are available during the project.",
    },
    {
      question: "Do you work with international businesses and who owns the new code?",
      answer:
        "Yes. We work remotely with businesses across the US, UK, Canada, Australia, UAE, Singapore, Europe and India, with scheduled calls in your time zone and USD invoicing. Your domain stays in your name, and you receive the full source code and documentation at handover.",
    },
  ],
  related: [
    {
      label: "Custom Website Development",
      to: "/website-development",
      description:
        "Our global website development service covering custom React and Next.js builds, e-commerce and web platforms.",
    },
    {
      label: "CitizenShift Case Study",
      to: "/case-studies/citizenshift",
      description:
        "See a live React-based civic platform built for US legislation data, with federal and 50-state feeds.",
    },
    {
      label: "UK & Europe Client Desk",
      to: "/locations/united-kingdom",
      description:
        "Remote website, app, ads and automation delivery for UK and European businesses, with GMT/BST overlap.",
    },
  ],
  defaultPillar: "websites",
  serviceName: "Next.js Website Rebuild & Migration",
  serviceType: "Website Rebuild, WordPress and Wix Migration, Next.js Development and Technical SEO Migration",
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

export const Route = createFileRoute("/nextjs-website-rebuild-agency")({
  head: () => pillarHead(CONFIG),
  component: () => <ServicePillarPage config={CONFIG} />,
});
