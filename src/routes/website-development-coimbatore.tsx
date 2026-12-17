import { createFileRoute } from "@tanstack/react-router";
import {
  ServicePillarPage,
  pillarHead,
  type PillarConfig,
} from "@/components/ServicePillarPage";

const CONFIG: PillarConfig = {
  path: "/website-development-coimbatore",
  breadcrumbLabel: "Website Development Coimbatore",
  eyebrow: "Websites · Coimbatore · Erode · Tamil Nadu",
  metaTitle: "Website Development Company in Coimbatore | THERUINS",
  metaDescription:
    "Website development company in Coimbatore building custom business websites, e-commerce stores and high-speed web design with SEO and full code ownership.",
  keywords:
    "website development company in Coimbatore, website developers in Coimbatore, best web design company in Coimbatore, custom website development Coimbatore, e-commerce website development, high-speed web design, website design Erode, website developer Gobichettipalayam, business website Tamil Nadu",
  h1: "Website Development Company in Coimbatore",
  directAnswer:
    "THERUINS is a website development company in Coimbatore building custom business websites, e-commerce stores, and high-speed web design for companies across Erode, Gobichettipalayam, and Tamil Nadu. Every project includes responsive design, SEO, analytics, and full source-code ownership, delivered in 2–4 weeks at transparent fixed prices.",
  chatPrompt:
    "Hi THERUINS, I need a website for my business. Can you share scope, pricing and timeline?",
  deliverables: [
    "Custom business website designed around your offer and enquiry flow",
    "E-commerce store with product catalogue, cart, payments and order notifications",
    "High-speed responsive front end built for Core Web Vitals and mobile",
    "On-page SEO, schema markup, sitemaps and Google Business Profile-ready pages",
    "Lead forms routed to WhatsApp, email and your CRM or spreadsheet",
    "Domain, hosting and source-code handover with a walkthrough session",
  ],
  tiers: [
    {
      tier: "Starter",
      bestFor: "Small businesses and local service brands getting online quickly.",
      includes:
        "Up to 6 custom pages, responsive design, enquiry form, WhatsApp button, basic on-page SEO, Google Analytics and contact map.",
      turnaround: "2 weeks",
      investment: "$1,500",
    },
    {
      tier: "Growth",
      bestFor: "Growing businesses that need a content-managed or selling website.",
      includes:
        "Up to 15 pages or an e-commerce store, CMS/blog, technical SEO and schema, speed optimisation, analytics events, lead routing and 30 days of post-launch fixes.",
      turnaround: "3 weeks",
      investment: "$2,500–$3,000",
    },
    {
      tier: "Custom",
      bestFor: "Brands with custom workflows, portals or multi-location needs.",
      includes:
        "Bespoke design system, e-commerce or web app features, third-party API/ERP/CRM integrations, multi-language or multi-location setup, migration, performance and accessibility testing.",
      turnaround: "4–6 weeks",
      investment: "$4,500+",
    },
  ],
  process: [
    {
      title: "Discovery",
      description:
        "A 30-minute call to map your goals, audience, pages, reference sites, content and success metrics. You receive a fixed-scope proposal within 24 hours.",
    },
    {
      title: "Build",
      description:
        "We design and develop in weekly milestones on a staging link. You review layout, copy and mobile views, and we handle SEO, schema and analytics during the build.",
    },
    {
      title: "Launch",
      description:
        "We connect your domain, run speed, mobile, form, link and schema checks, submit your sitemap to Google Search Console, and take the site live.",
    },
    {
      title: "Support",
      description:
        "Every launch includes 30 days of fixes. You receive a handover walkthrough, repository access and a plain-English guide to updating content.",
    },
  ],
  faqs: [
    {
      question: "How much does a website cost in Coimbatore?",
      answer:
        "THERUINS websites start at $1,500 (about ₹1.25 lakh) for a six-page custom business site and range to $4,500+ for e-commerce or custom web applications. The quote is fixed after a free discovery call, so there are no surprise development charges; domain and hosting are billed separately at cost.",
    },
    {
      question: "How long does website development take?",
      answer:
        "Most Starter business websites launch in 2 weeks, Growth websites or e-commerce stores in about 3 weeks, and custom platforms in 4–6 weeks. Timelines start once content and brand assets are ready; we share a milestone schedule before work begins.",
    },
    {
      question: "Will I own my website code and domain?",
      answer:
        "Yes. You own 100% of the source code, design files, content and domain. We develop in your repository or transfer it at handover, register or keep the domain in your name, and hand over hosting and analytics accounts so you are never locked to us.",
    },
    {
      question: "Do you maintain the website after launch?",
      answer:
        "Yes. Every launch includes 30 days of post-launch fixes. After that you can manage the site yourself using the handover guide, or request an optional monthly care plan for updates, backups, security and content changes, priced separately and never mandatory.",
    },
    {
      question: "Do you work with clients outside Coimbatore or internationally?",
      answer:
        "Yes. We meet clients in person across Coimbatore, Erode and Gobichettipalayam, and work remotely with clients across Tamil Nadu, India, the US, UK, UAE and beyond using video calls, shared milestones and WhatsApp updates.",
    },
  ],
  related: [
    {
      label: "Global Website Development (US, UK, UAE & Worldwide)",
      to: "/website-development",
      description:
        "International version of this service for clients in the US, UK, Canada, Australia, UAE, Singapore, Europe and worldwide.",
    },
    {
      label: "Custom Web Platforms & Web Apps",
      to: "/services/ai-websites",
      description:
        "Full-stack React and Next.js builds for companies that need custom dashboards, portals or web applications beyond a marketing site.",
    },
    {
      label: "How Much Does a Website Cost in India?",
      to: "/blog/how-much-does-an-ai-website-cost-in-india-2026",
      description:
        "2026 price comparison of freelancers, DIY builders and studios with INR and USD ranges and the hidden costs to watch for.",
    },
    {
      label: "See Websites We Have Shipped",
      to: "/work",
      description:
        "Live client websites and platforms, including Sweet Golden Giving (nonprofit donations) and CitizenShift (plain-language legislation).",
    },
  ],
  defaultPillar: "websites",
  serviceName: "Custom Website Development in Coimbatore",
  serviceType: "Custom Business Websites, E-commerce & High-Speed Web Design",
  priceLow: "1500",
  priceHigh: "4500",
  deliveryWindow: "2 to 4 week",
};

export const Route = createFileRoute("/website-development-coimbatore")({
  head: () => pillarHead(CONFIG),
  component: () => <ServicePillarPage config={CONFIG} />,
});
