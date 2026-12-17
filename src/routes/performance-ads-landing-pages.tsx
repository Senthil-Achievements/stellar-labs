import { createFileRoute } from "@tanstack/react-router";
import {
  ServicePillarPage,
  pillarHead,
  type PillarConfig,
} from "@/components/ServicePillarPage";

const CONFIG: PillarConfig = {
  path: "/performance-ads-landing-pages",
  breadcrumbLabel: "Performance Ads & Landing Pages",
  eyebrow: "Performance Ads · Landing Pages · Lead Generation",
  metaTitle: "Performance Ads & Landing Pages That Convert | THERUINS",
  metaDescription:
    "THERUINS builds performance ads and landing pages for Meta and Google, with conversion tracking, lead follow-up and fixed-scope launches from $1,200.",
  keywords:
    "performance ads landing pages, performance marketing agency Coimbatore, Google Ads agency Coimbatore, Meta ads agency Tamil Nadu, landing page development, high-converting landing pages, lead generation campaigns, ad funnel development, PPC landing page design India",
  h1: "Performance Ads & Landing Pages",
  directAnswer:
    "THERUINS builds performance ad campaigns and conversion-focused landing pages for Meta and Google. We combine offer strategy, ad copy, creative testing, landing page design, conversion tracking, and lead follow-up so every rupee of ad spend works toward qualified enquiries. Fixed-scope launches start at $1,200 and ship in 7–10 days.",
  chatPrompt:
    "Hi THERUINS, I need performance ads and a landing page for lead generation. Can you share scope and pricing?",
  deliverables: [
    "Offer and campaign strategy mapped to your target customer and budget",
    "Meta (Facebook and Instagram) and Google Ads account setup and tracking",
    "High-speed landing page with one clear offer and WhatsApp or lead form CTA",
    "Ad copy and 5–10 creative variants for structured testing",
    "Pixel, Conversions API and analytics setup with a simple reporting dashboard",
    "Lead routing to WhatsApp, email, CRM or spreadsheet with response templates",
  ],
  tiers: [
    {
      tier: "Starter",
      bestFor: "Businesses running their first focused lead-generation campaign.",
      includes:
        "One offer, one landing page, one ad platform (Meta or Google), 5 ad creatives, pixel and lead form setup, and WhatsApp routing.",
      turnaround: "7 days",
      investment: "$1,200",
    },
    {
      tier: "Growth",
      bestFor: "Service businesses that need a tested multi-angle funnel.",
      includes:
        "Two platforms or two offers, two landing pages, 10 ad variants, Conversions API tracking, A/B test plan, 14-day optimisation guide and CRM/WhatsApp routing.",
      turnaround: "10 days",
      investment: "$1,800–$2,200",
    },
    {
      tier: "Custom",
      bestFor: "Multi-location brands and companies running several campaigns.",
      includes:
        "Multi-market or multi-funnel campaign, landing page suite, creative production, call tracking and CRM automation, reporting dashboard and optional optimisation retainer.",
      turnaround: "2–3 weeks",
      investment: "$3,000+",
    },
  ],
  process: [
    {
      title: "Discovery",
      description:
        "We review your offer, margins, sales process and target customer, then define one measurable campaign goal and a realistic cost-per-enquiry target.",
    },
    {
      title: "Build",
      description:
        "We write ad angles, build the landing page, set up tracking and lead routing, and prepare creatives for structured testing before any spend goes live.",
    },
    {
      title: "Launch",
      description:
        "Campaigns go live with clean tracking. We check forms, WhatsApp handoff, conversion events and lead notifications within the first 48 hours and fix issues fast.",
    },
    {
      title: "Support",
      description:
        "You receive a test plan, a reporting dashboard and guidance on cutting losing variants and scaling winners. Ongoing optimisation is optional, never locked in.",
    },
  ],
  faqs: [
    {
      question: "How much do performance ads and landing pages cost?",
      answer:
        "THERUINS launches start at $1,200 for one platform and one landing page, $1,800–$2,200 for multi-platform funnels, and $3,000+ for custom multi-market campaigns. Media spend is paid directly to Meta or Google and is not included in the setup fee.",
    },
    {
      question: "How fast can you launch a campaign?",
      answer:
        "Starter campaigns usually go live within 7 days, Growth funnels within 10 days, and custom multi-funnel builds in 2–3 weeks. The timeline assumes your ad account, business verification and offer details are ready when we start.",
    },
    {
      question: "Do you guarantee a specific cost per lead?",
      answer:
        "No honest agency can guarantee a fixed cost per lead before testing. We set up clean tracking, a strong landing page and a structured creative test, then judge performance against your target cost per qualified enquiry and your actual sales follow-up data.",
    },
    {
      question: "Who owns the ad accounts, landing page and creative?",
      answer:
        "You do. Ad accounts, pixels, landing page source code, copy and creative files are created under your ownership and handed over with documentation at the end of the engagement.",
    },
    {
      question: "Do you run campaigns for businesses outside Coimbatore?",
      answer:
        "Yes. We work with businesses across Coimbatore, Erode, Gobichettipalayam and Tamil Nadu, as well as remote clients across India and international markets. Campaign calls happen over video or WhatsApp, with reports shared on a fixed schedule.",
    },
  ],
  related: [
    {
      label: "Global Performance Ads & Landing Pages",
      to: "/performance-ads",
      description:
        "International performance marketing for brands targeting customers in the US, UK, Canada, Australia, UAE, Singapore, Europe and beyond.",
    },
    {
      label: "Ads & Growth Funnel Engineering",
      to: "/services/ai-ads",
      description:
        "Our ads service page covering Meta and Google campaigns, creative systems and recruitment or lead funnels.",
    },
    {
      label: "How to Build an Ad Campaign in 2026",
      to: "/blog/how-to-build-ai-ad-campaign-2026-meta-google",
      description:
        "Step-by-step guide to offers, creative testing, tracking and scaling Meta and Google campaigns profitably.",
    },
    {
      label: "Transparent Pricing & Packages",
      to: "/pricing",
      description:
        "Compare website, app, ads and automation investments side by side, with what each package includes.",
    },
  ],
  defaultPillar: "ads",
  serviceName: "Performance Ads & Landing Page Development",
  serviceType: "Meta & Google Performance Advertising, Landing Pages & Lead Generation",
  priceLow: "1200",
  priceHigh: "3000",
  deliveryWindow: "7 to 10 day",
};

export const Route = createFileRoute("/performance-ads-landing-pages")({
  head: () => pillarHead(CONFIG),
  component: () => <ServicePillarPage config={CONFIG} />,
});
