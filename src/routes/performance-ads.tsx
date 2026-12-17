import { createFileRoute } from "@tanstack/react-router";
import {
  ServicePillarPage,
  pillarHead,
  type PillarConfig,
} from "@/components/ServicePillarPage";

const CONFIG: PillarConfig = {
  path: "/performance-ads",
  breadcrumbLabel: "Performance Ads & Landing Pages",
  eyebrow: "Global Performance Marketing · Meta Ads, Google Ads & Landing Pages",
  metaTitle: "Performance Marketing & Landing Pages for Growth | THERUINS",
  metaDescription:
    "THERUINS builds Meta and Google performance campaigns, landing pages and conversion tracking for brands worldwide. Launches start at $1,200 in 7–10 days.",
  keywords:
    "performance marketing agency, performance ads agency for international clients, Meta ads agency, Google Ads agency, Facebook Instagram ads management, high-converting landing page design, PPC landing pages, lead generation campaigns, conversion rate optimisation, remote performance marketing team, THERUINS performance ads",
  h1: "Performance Marketing & Landing Pages for Global Growth",
  directAnswer:
    "THERUINS is a remote-first performance marketing studio building Meta and Google ad campaigns, high-converting landing pages and conversion tracking for businesses worldwide. We combine offer strategy, ad creative, landing page development and lead follow-up so every dollar of ad spend works toward qualified enquiries. Launches start at $1,200 in 7–10 days.",
  chatPrompt:
    "Hi THERUINS, I need performance ads and landing pages for lead generation. Can you share scope and pricing?",
  deliverables: [
    "Offer, audience and campaign strategy mapped to your target customer and budget",
    "Meta (Facebook and Instagram) and Google Ads setup, structure and tracking",
    "High-speed landing page with one clear offer and a WhatsApp, form or booking CTA",
    "Ad copy and 5–10 creative variants for structured angle testing",
    "Pixel, Conversions API, GA4 and UTM attribution with a simple reporting dashboard",
    "Lead routing to email, CRM or spreadsheet with response templates and handover",
  ],
  tiers: [
    {
      tier: "Starter",
      bestFor: "Businesses launching their first focused lead-generation campaign.",
      includes:
        "One offer, one landing page, one ad platform (Meta or Google), 5 ad creatives, pixel and lead form setup, and WhatsApp or email routing.",
      turnaround: "7 days",
      investment: "$1,200",
    },
    {
      tier: "Growth",
      bestFor: "Service businesses that need a tested multi-angle funnel.",
      includes:
        "Two platforms or two offers, two landing pages, 10 ad variants, Conversions API tracking, A/B test plan, 14-day optimisation guide and CRM routing.",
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
      question: "Do you work with businesses outside India and in other time zones?",
      answer:
        "Yes. We work remotely with businesses across the United States, United Kingdom, Canada, Australia, UAE, Singapore, Europe and India. Campaign calls happen over video in your time zone, updates are shared async, and invoices are issued in USD.",
    },
    {
      question: "Who owns the ad accounts, landing page and creative?",
      answer:
        "You do. Ad accounts, pixels, landing page source code, copy and creative files are created under your ownership and handed over with documentation at the end of the engagement.",
    },
  ],
  related: [
    {
      label: "Performance Ads & Landing Pages (Coimbatore)",
      to: "/performance-ads-landing-pages",
      description:
        "The local version of this service for businesses in Coimbatore, Erode, Gobichettipalayam and Tamil Nadu.",
    },
    {
      label: "Performance Ad Systems Service",
      to: "/services/ai-ads",
      description:
        "Technical details on Meta and Google campaign structures, creative testing, tracking and lead routing.",
    },
    {
      label: "How to Build an Ad Campaign in 2026",
      to: "/blog/how-to-build-ai-ad-campaign-2026-meta-google",
      description:
        "A step-by-step guide to offers, creative testing, tracking and scaling Meta and Google campaigns.",
    },
  ],
  defaultPillar: "ads",
  serviceName: "Performance Marketing, Ads & Landing Pages",
  serviceType: "Meta and Google Performance Advertising, Landing Pages and Conversion Tracking",
  priceLow: "1200",
  priceHigh: "3000",
  deliveryWindow: "7 to 10 day",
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

export const Route = createFileRoute("/performance-ads")({
  head: () => pillarHead(CONFIG),
  component: () => <ServicePillarPage config={CONFIG} />,
});
