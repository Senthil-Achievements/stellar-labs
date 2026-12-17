import { createFileRoute } from "@tanstack/react-router";
import {
  InternationalLocationPage,
  internationalLocationHead,
  type InternationalLocationConfig,
} from "@/components/InternationalLocationPage";

const CONFIG: InternationalLocationConfig = {
  path: "/locations/united-kingdom",
  breadcrumbLabel: "United Kingdom",
  metaTitle: "Websites, Apps, Ads & Automation for UK & Europe | THERUINS",
  metaDescription:
    "THERUINS works remotely with UK and European businesses on custom websites, apps, performance ads and automation. Fixed-scope projects start at $1,500.",
  keywords:
    "remote software studio for UK businesses, website development company London, app development agency UK, Flutter app developers London, performance ads agency UK, business automation company UK, GDPR-aware software delivery, hire remote developers India for UK, THERUINS United Kingdom",
  badge: "UK & Europe Client Desk · London & Remote Teams",
  h1: "Websites, Apps, Ads & Automation for UK & Europe",
  directAnswer:
    "THERUINS is a remote software studio in Coimbatore, India working with UK and European businesses on custom websites, mobile and web apps, performance ads and business automation. We offer fixed-scope pricing from $1,500, GMT/BST afternoon overlap, GDPR-aware data practices, USD, GBP or EUR invoicing and full source-code ownership.",
  intro:
    "We work with UK scaleups, agencies and established businesses from London, Manchester and across Europe. Calls overlap GMT/BST afternoons, deliverables are shared on a staging link each week, and you own all code, accounts and project documentation at handover.",
  features: [
    {
      title: "GMT/BST Afternoon Overlap",
      desc: "Regular afternoon overlap with UK and European hours for reviews and decisions, with async written updates the rest of the day.",
    },
    {
      title: "GDPR-Aware Delivery",
      desc: "We build with data minimisation, consent-aware analytics, regional hosting options and documented data flows. We can work under your DPA and recommend legal review for compliance sign-off.",
    },
    {
      title: "USD, GBP or EUR Invoicing",
      desc: "Choose the currency that fits your finance workflow. Proposals and milestones are fixed-scope and agreed before work starts.",
    },
    {
      title: "Clean, Documented Code",
      desc: "Maintainable TypeScript, Flutter and workflow code with repository handover, environment notes and a walkthrough for your in-house team.",
    },
  ],
  faqs: [
    {
      question: "How much does a website or app cost for UK clients?",
      answer:
        "THERUINS projects start at $1,500 for websites (2–4 weeks), $2,500 for apps (3–6 weeks), $1,200 for performance ads and landing pages (7–10 days), and $800 for business automation (1–3 weeks). We can invoice in USD, GBP or EUR, and every scope is fixed after discovery.",
    },
    {
      question: "Do you overlap UK working hours?",
      answer:
        "Yes. Our team in Coimbatore, India is 4.5 to 5.5 hours ahead of the UK, giving us a reliable afternoon overlap for calls and reviews. Written updates and staging links keep progress visible outside those hours.",
    },
    {
      question: "Are your builds GDPR-aware?",
      answer:
        "Yes. We design with data minimisation, consent-aware tracking, regional hosting options, export and deletion workflows, and access controls. We can work under your DPA and provide the technical documentation your legal team needs; formal legal advice remains with your counsel.",
    },
    {
      question: "Who owns the code, designs and accounts?",
      answer:
        "You do. Source code, design files, documentation and credentials are handed over in your accounts, and ad, app store or WhatsApp accounts stay in your name. There is no vendor lock-in.",
    },
    {
      question: "Can you work alongside our in-house UK team?",
      answer:
        "Yes. We can join an existing repository and workflow, work in your ticketing and communication tools, review code with your team, and document handover so your developers can maintain the build confidently.",
    },
  ],
  areaServed: ["United Kingdom", "London", "Manchester", "Europe"],
  schemaName: "Websites, Apps, Performance Ads & Business Automation for UK and European Clients",
  schemaServiceType: "Remote Website, App, Performance Ads and Business Automation Services (United Kingdom & Europe)",
  priceLow: "1500",
  priceHigh: "7500",
  ctaHeading: "Scope your project with a UK-friendly fixed-price proposal",
  ctaText:
    "Send your brief and preferred call window. You will receive a fixed-scope plan with deliverables, pricing and timeline within 24 hours.",
  chatPrompt:
    "Hi THERUINS, I am based in the UK or Europe and need help with a website, app, ads or automation project. Can you share scope and pricing?",
};

export const Route = createFileRoute("/locations/united-kingdom")({
  head: () => internationalLocationHead(CONFIG),
  component: () => <InternationalLocationPage config={CONFIG} />,
});
