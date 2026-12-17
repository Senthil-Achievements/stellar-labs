/**
 * Centralised structured-data (JSON-LD) source of truth for THERUINS.
 *
 * Brand truth:
 * - Brand: THERUINS (formerly known publicly as "The Ruins AI")
 * - Domain: https://theruins.in
 * - Founder & Director: Senthil
 * - Primary locations: Coimbatore, Erode, Gobichettipalayam (Tamil Nadu, India)
 * - Delivery: On-site across Tamil Nadu + remote worldwide
 * - Services: Custom Websites, Web & Mobile Apps, Performance Ads & Landing
 *   Pages, Business & WhatsApp Automation, Lead Management Systems
 *
 * Never label THERUINS as an "AI agency" in public copy or schema.
 * Do not add ratings, reviews, prices, addresses or client names that are not
 * verifiable. Street address is intentionally omitted — we publish only the
 * real city/region/country NAP until a verified street address is supplied.
 */

import { LOGO_URL, OG_IMAGE_URL, SITE_URL } from "./seo";

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const SERVICE_ID = `${SITE_URL}/#service`;
export const FOUNDER_ID = `${SITE_URL}/#senthil`;

/** Verified external entity profiles. Append live directory URLs as they go live. */
export const PROFILE_SAME_AS: string[] = [
  "https://github.com/Senthil-Achievements",
  "https://theruins.in/",
];

export const VERIFIED_CLIENTS = [
  {
    name: "Sweet Golden Giving",
    url: "https://sweetgoldengiving.org/",
    description:
      "Live donation website for a Wake County, North Carolina nonprofit funding nursing-home and memory-care beds for seniors.",
  },
  {
    name: "CitizenShift",
    url: "https://citizenshift-rebuild.vercel.app/",
    description:
      "Live civic platform that translates US federal and state legislation into plain-language summaries with one-tap constituent advocacy.",
  },
] as const;

export const PRIMARY_LOCATIONS = [
  "Coimbatore",
  "Erode",
  "Gobichettipalayam",
  "Tamil Nadu",
  "India",
] as const;

export const GLOBAL_AREAS = [
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "United Arab Emirates",
  "Singapore",
  "Europe",
  "Worldwide",
] as const;

export const AREA_SERVED = [...PRIMARY_LOCATIONS, ...GLOBAL_AREAS];

export const SERVICE_CATALOG = [
  {
    name: "Custom Website Development (Global)",
    url: `${SITE_URL}/website-development`,
    description:
      "Custom business websites, e-commerce stores, and high-speed React and Next.js builds for clients across the United States, United Kingdom, Canada, Australia, UAE, Singapore, Europe, India, and worldwide.",
  },
  {
    name: "Custom App Development (Global)",
    url: `${SITE_URL}/app-development`,
    description:
      "Custom iOS, Android, and web applications built with Flutter, React, and Next.js for startups and businesses across the United States, United Kingdom, Canada, Australia, UAE, Singapore, Europe, India, and worldwide.",
  },
  {
    name: "Performance Ads & Landing Pages (Global)",
    url: `${SITE_URL}/performance-ads`,
    description:
      "Meta and Google performance ad campaigns paired with conversion-focused landing pages, conversion tracking, and lead follow-up for international businesses.",
  },
  {
    name: "Business Process & WhatsApp Automation (Global)",
    url: `${SITE_URL}/business-automation`,
    description:
      "Business process automation, official WhatsApp Cloud API workflows, n8n pipelines, CRM synchronization, and lead management for international teams.",
  },
  {
    name: "Nonprofit Website Development",
    url: `${SITE_URL}/nonprofit-website-development`,
    description:
      "Donation-focused websites for nonprofits with mission storytelling, tiered giving options, Givebutter or payment checkout, volunteer forms and mobile-first performance.",
  },
  {
    name: "WhatsApp Automation for UAE Real Estate",
    url: `${SITE_URL}/whatsapp-automation-for-real-estate-uae`,
    description:
      "Official WhatsApp Cloud API automation for Dubai and UAE real estate teams: lead qualification, viewing bookings, reminders, agent routing and CRM sync.",
  },
  {
    name: "Next.js Website Rebuilds & Migrations",
    url: `${SITE_URL}/nextjs-website-rebuild-agency`,
    description:
      "Next.js rebuilds and migrations from slow WordPress, Wix or legacy websites, including content migration, 301 redirects, performance and technical SEO.",
  },
  {
    name: "n8n Workflow Automation",
    url: `${SITE_URL}/n8n-workflow-automation-agency`,
    description:
      "Self-hosted n8n workflow automation for lead routing, CRM sync, WhatsApp alerts, back-office tasks, monitoring and documentation.",
  },
  {
    name: "Custom Websites & High-Speed Web Design",
    url: `${SITE_URL}/website-development-coimbatore`,
    description:
      "Custom business websites, e-commerce stores, and high-speed web design for Coimbatore, Erode, Gobichettipalayam, Tamil Nadu, and remote clients worldwide.",
  },
  {
    name: "Custom Web & Mobile App Development",
    url: `${SITE_URL}/app-development-coimbatore`,
    description:
      "Custom web applications and cross-platform iOS and Android mobile apps, engineered with modern JavaScript/TypeScript backends and Flutter.",
  },
  {
    name: "WhatsApp Business Automation & Lead Management",
    url: `${SITE_URL}/whatsapp-business-automation`,
    description:
      "Official Meta Cloud API WhatsApp automation for instant lead replies, appointment booking, order updates, lead qualification, and CRM synchronization.",
  },
  {
    name: "Performance Ads & Landing Pages",
    url: `${SITE_URL}/performance-ads-landing-pages`,
    description:
      "Meta and Google performance ad campaigns paired with conversion-focused landing pages, tracking, and lead follow-up for measurable cost per enquiry.",
  },
  {
    name: "Custom AI Websites & Web Platforms",
    url: `${SITE_URL}/services/ai-websites`,
    description:
      "Production React and Next.js websites with built-in SEO, answer-engine optimization, and 100% source-code ownership.",
  },
  {
    name: "Mobile & SaaS Applications",
    url: `${SITE_URL}/services/ai-mobile-apps`,
    description:
      "Flutter iOS and Android apps and scalable SaaS platforms with authentication, payments, dashboards, and API integrations.",
  },
  {
    name: "Performance Ad Systems",
    url: `${SITE_URL}/services/ai-ads`,
    description:
      "Meta and Google ad systems with structured creative testing, landing pages, and conversion tracking.",
  },
  {
    name: "Business Workflow Automation",
    url: `${SITE_URL}/services/ai-automations`,
    description:
      "n8n, Make, and custom API pipelines that automate lead qualification, support triage, CRM sync, and back-office operations.",
  },
  {
    name: "WhatsApp Business Automation (Meta Cloud API)",
    url: `${SITE_URL}/services/whatsapp-automation`,
    description:
      "Official Meta Cloud API automation for support, booking, notifications, and CRM sync.",
  },
  {
    name: "n8n Automation Services",
    url: `${SITE_URL}/services/n8n-automation`,
    description:
      "Self-hosted n8n workflows, API integrations, error handling, monitoring, and full workflow ownership.",
  },
  {
    name: "Custom AI Agents",
    url: `${SITE_URL}/services/ai-agents`,
    description:
      "Retrieval-grounded AI agents for support, lead qualification, and back-office operations with human escalation.",
  },
] as const;

/**
 * Root JSON-LD graph injected once in the document shell.
 */
export const ROOT_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "THERUINS",
      legalName: "THERUINS",
      alternateName: ["The Ruins AI", "The Ruins", "Ruins AI", "theruins.in"],
      url: `${SITE_URL}/`,
      logo: {
        "@type": "ImageObject",
        url: LOGO_URL,
        width: 512,
        height: 512,
        caption: "THERUINS emblem",
      },
      image: OG_IMAGE_URL,
      email: "senthiln386@gmail.com",
      telephone: "+919003863723",
      founder: {
        "@id": FOUNDER_ID,
      },
      foundingLocation: {
        "@type": "Place",
        name: "Coimbatore, Tamil Nadu, India",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Coimbatore",
        addressRegion: "Tamil Nadu",
        addressCountry: "IN",
      },
      areaServed: AREA_SERVED,
      knowsLanguage: ["English", "Tamil"],
      sameAs: PROFILE_SAME_AS,
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+919003863723",
          email: "senthiln386@gmail.com",
          contactType: "sales",
          areaServed: "Worldwide",
          availableLanguage: ["English", "Tamil"],
        },
      ],
      description:
        "THERUINS is a software studio in Coimbatore, Tamil Nadu, India that designs and builds custom websites, web and mobile apps, performance ads and landing pages, and business and WhatsApp automation for clients across Erode, Gobichettipalayam, Tamil Nadu, India, and worldwide.",
      slogan: "Websites, Apps, Ads & Automation — engineered end-to-end.",
      disambiguatingDescription:
        "THERUINS (theruins.in) is a commercial website, app, advertising, and automation studio based in Coimbatore, Tamil Nadu, India. It was previously known publicly as The Ruins AI. It is not an image generator or a website about archaeological ruins, and it does not market itself as an AI agency.",
      knowsAbout: [
        "Website Development",
        "Custom Business Websites",
        "E-Commerce Website Development",
        "High-Speed Web Design",
        "Web Application Development",
        "Mobile App Development",
        "Flutter App Development",
        "Performance Ads",
        "Landing Page Development",
        "Meta Ads",
        "Google Ads",
        "WhatsApp Business Automation",
        "WhatsApp Cloud API",
        "Business Process Automation",
        "n8n Workflow Automation",
        "Lead Management Systems",
        "CRM Integration",
        "International Software Delivery",
        "Remote App Development",
        "Remote Performance Marketing",
        "Search Engine Optimization",
        "Answer Engine Optimization",
        "Generative Engine Optimization",
      ],
    },
    {
      "@type": "Person",
      "@id": FOUNDER_ID,
      name: "Senthil",
      jobTitle: "Founder & Director",
      worksFor: { "@id": ORG_ID },
      url: `${SITE_URL}/about`,
      sameAs: ["https://github.com/Senthil-Achievements"],
      knowsAbout: [
        "Website Development",
        "App Development",
        "Performance Advertising",
        "Business Automation",
      ],
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: `${SITE_URL}/`,
      name: "THERUINS",
      alternateName: ["The Ruins AI", "theruins.in"],
      description:
        "Official website of THERUINS, a Coimbatore-based software studio building custom websites, web and mobile apps, performance ads, landing pages, and business and WhatsApp automation.",
      inLanguage: "en",
      publisher: { "@id": ORG_ID },
      copyrightHolder: { "@id": ORG_ID },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${SITE_URL}/blog?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "ProfessionalService",
      "@id": SERVICE_ID,
      name: "THERUINS — Websites, Apps, Ads & Automation Studio",
      legalName: "THERUINS",
      url: `${SITE_URL}/`,
      image: OG_IMAGE_URL,
      logo: LOGO_URL,
      priceRange: "$$",
      email: "senthiln386@gmail.com",
      telephone: "+919003863723",
      founder: { "@id": FOUNDER_ID },
      sameAs: PROFILE_SAME_AS,
      currenciesAccepted: "INR, USD, GBP, AED, EUR",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Coimbatore",
        addressRegion: "Tamil Nadu",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: "11.0168",
        longitude: "76.9558",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          opens: "09:00",
          closes: "19:00",
        },
      ],
      areaServed: AREA_SERVED,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "THERUINS Services — Websites, Apps, Ads & Automation",
        itemListElement: SERVICE_CATALOG.map((service) => ({
          "@type": "Offer",
          url: service.url,
          itemOffered: {
            "@type": "Service",
            name: service.name,
            url: service.url,
            description: service.description,
          },
        })),
      },
    },
  ],
} as const;

/** Compact NAP block reused by page-level About/Contact schema where needed. */
export const NAP = {
  name: "THERUINS",
  legalName: "THERUINS",
  email: "senthiln386@gmail.com",
  telephone: "+919003863723",
  displayPhone: "+91 9003863723",
  locality: "Coimbatore",
  region: "Tamil Nadu",
  country: "IN",
  url: SITE_URL,
} as const;
