import { createFileRoute } from "@tanstack/react-router";
import {
  InternationalLocationPage,
  internationalLocationHead,
  type InternationalLocationConfig,
} from "@/components/InternationalLocationPage";

const CONFIG: InternationalLocationConfig = {
  path: "/locations/united-states",
  breadcrumbLabel: "United States",
  metaTitle: "Websites, Apps, Ads & Automation for US Teams | THERUINS",
  metaDescription:
    "THERUINS partners remotely with US startups and businesses on custom websites, apps, performance ads and automation. Fixed-scope projects start at $1,500.",
  keywords:
    "remote software studio for US businesses, website development company for US startups, app development agency United States, Flutter app developers USA, performance ads agency USA, business automation company for US teams, hire remote developers India for US, fixed scope web development USA, THERUINS United States",
  badge: "North America Client Desk · US Startups & Businesses",
  h1: "Websites, Apps, Ads & Automation for US Businesses",
  directAnswer:
    "THERUINS is a remote software studio in Coimbatore, India working with US startups and businesses on custom websites, iOS and Android apps, performance ads and business automation. We provide USD invoicing, US business-hours overlap, fixed-scope pricing from $1,500 and 100% source-code ownership.",
  intro:
    "Our team works directly with founders and marketing leads across New York, San Francisco, Austin, Miami and remote US teams. Discovery calls are scheduled in EST/PST, progress is shared asynchronously, and every project is quoted in USD with fixed milestones.",
  features: [
    {
      title: "US Business-Hours Overlap",
      desc: "Scheduled calls across EST and PST, plus async updates on Slack, email or WhatsApp so decisions do not wait for a time-zone window.",
    },
    {
      title: "USD Invoicing & Fixed Scope",
      desc: "Every proposal is quoted in USD with clear deliverables, milestones and delivery dates. No hourly surprises or scope creep.",
    },
    {
      title: "100% US IP Ownership",
      desc: "Source code, design files and project accounts are handed over to your US entity at milestone sign-off, with no vendor lock-in.",
    },
    {
      title: "Senior Delivery, No Middle Layer",
      desc: "You work directly with the people building your product. Weekly staging previews keep feedback early and launch predictable.",
    },
  ],
  faqs: [
    {
      question: "How much does a website or app cost for US clients?",
      answer:
        "THERUINS projects are priced in USD: websites $1,500–$4,500 (2–4 weeks), mobile and web apps $2,500–$7,500 (3–6 weeks), performance ads and landing pages $1,200–$3,000 setup (7–10 days), and business automation $800–$3,500 (1–3 weeks). Every quote is fixed after discovery.",
    },
    {
      question: "Do you work in US time zones?",
      answer:
        "Yes. We schedule discovery, reviews and training calls in EST or PST, share progress asynchronously, and deliver weekly staging previews. Our studio is in Coimbatore, India, which gives us an overlapping morning window with US teams.",
    },
    {
      question: "Who owns the source code and project accounts?",
      answer:
        "You do. Source code, design assets, documentation and credentials are handed over in your repository and accounts. App Store, Google Play, ad accounts and WhatsApp or CRM setups stay in your name.",
    },
    {
      question: "Do you sign NDAs and work with early-stage startups?",
      answer:
        "Yes. We can sign an NDA before discussing product details, and we regularly scope focused MVPs for startups. If a full build is not the right next step, we will say so and propose a smaller fixed-scope phase.",
    },
    {
      question: "What happens after launch?",
      answer:
        "Every project includes 30 days of post-launch fixes, a handover walkthrough and documentation. Ongoing maintenance or marketing support is optional and never locked into a mandatory retainer.",
    },
  ],
  areaServed: ["United States", "New York", "San Francisco", "Austin", "Miami"],
  schemaName: "Websites, Apps, Performance Ads & Business Automation for US Clients",
  schemaServiceType: "Remote Website, App, Performance Ads and Business Automation Services (United States)",
  priceLow: "1500",
  priceHigh: "7500",
  ctaHeading: "Scope your project with a US-focused fixed-price proposal",
  ctaText:
    "Share your goal, timeline and budget. You will receive a fixed-scope plan with deliverables, price and delivery date within 24 hours.",
  chatPrompt:
    "Hi THERUINS, I am based in the US and need help with a website, app, ads or automation project. Can you share scope and pricing?",
};

export const Route = createFileRoute("/locations/united-states")({
  head: () => internationalLocationHead(CONFIG),
  component: () => <InternationalLocationPage config={CONFIG} />,
});
