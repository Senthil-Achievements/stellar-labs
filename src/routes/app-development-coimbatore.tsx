import { createFileRoute } from "@tanstack/react-router";
import {
  ServicePillarPage,
  pillarHead,
  type PillarConfig,
} from "@/components/ServicePillarPage";

const CONFIG: PillarConfig = {
  path: "/app-development-coimbatore",
  breadcrumbLabel: "App Development Coimbatore",
  eyebrow: "Web & Mobile Apps · Coimbatore · Tamil Nadu",
  metaTitle: "Custom App Development Company in Coimbatore | THERUINS",
  metaDescription:
    "App development company in Coimbatore building custom web and mobile apps for iOS, Android and browser with full source-code ownership and fixed pricing.",
  keywords:
    "app development company in Coimbatore, mobile app development Coimbatore, custom app developers Coimbatore, Flutter app development Tamil Nadu, web app development Coimbatore, iOS Android app developers Erode, Gobichettipalayam app developer, custom software development Tamil Nadu",
  h1: "Custom App Development Company in Coimbatore",
  directAnswer:
    "THERUINS is an app development company in Coimbatore that designs and builds custom web and mobile applications for iOS, Android, and the browser. We handle product scoping, UI/UX, development, testing, API integrations, and store-ready deployment for clients across Tamil Nadu and worldwide, with fixed pricing and full source-code ownership.",
  chatPrompt:
    "Hi THERUINS, I need a custom web or mobile app. Can you share scope, pricing and timeline?",
  deliverables: [
    "Product scoping, user flows and clickable prototype before development",
    "Cross-platform iOS and Android mobile app built with Flutter",
    "Responsive web application with secure authentication and admin dashboard",
    "Backend APIs, database design, payments and third-party integrations",
    "Quality assurance across devices, plus App Store and Google Play submission support",
    "Full source code, store accounts and deployment documentation handed over to you",
  ],
  tiers: [
    {
      tier: "Starter",
      bestFor: "Founders validating a focused app idea or replacing a manual process.",
      includes:
        "Single-purpose mobile or web app MVP with up to 5 core screens, authentication, basic backend and one third-party integration.",
      turnaround: "3 weeks",
      investment: "$2,500",
    },
    {
      tier: "Growth",
      bestFor: "Businesses launching a customer-facing app or internal operations tool.",
      includes:
        "Cross-platform Flutter app or full-stack web app with up to 12 screens, admin dashboard, payments or notifications, analytics and API integrations.",
      turnaround: "4–5 weeks",
      investment: "$4,000–$5,500",
    },
    {
      tier: "Custom",
      bestFor: "Companies building multi-role SaaS platforms or complex workflows.",
      includes:
        "Multi-role web/mobile platform, real-time features, custom APIs, legacy data migration, advanced permissions, dedicated QA and phased release.",
      turnaround: "6+ weeks",
      investment: "$7,500+",
    },
  ],
  process: [
    {
      title: "Discovery",
      description:
        "We define users, must-have features, platforms and the smallest launchable version. You get a fixed-scope proposal, screen list and milestone plan within 24 hours.",
    },
    {
      title: "Build",
      description:
        "UI/UX first, then app and backend development in two-week milestones. You test working builds on your phone or browser and give feedback early.",
    },
    {
      title: "Launch",
      description:
        "We run device, security and performance checks, prepare store listings if needed, connect your domain and production environment, and support submission.",
    },
    {
      title: "Support",
      description:
        "Launch includes 30 days of bug fixes. You receive repository access, environment notes and a walkthrough so your team or any future developer can maintain the app.",
    },
  ],
  faqs: [
    {
      question: "How much does app development cost in Coimbatore?",
      answer:
        "THERUINS app builds start at $2,500 for a focused mobile or web app MVP, $4,000–$5,500 for a cross-platform Flutter app with an admin dashboard, and $7,500+ for complex multi-role SaaS platforms. You receive a fixed quote after a discovery call; third-party fees such as Apple and Google developer accounts and hosting are billed at cost.",
    },
    {
      question: "How long does it take to build a custom app?",
      answer:
        "A Starter MVP typically takes about 3 weeks, Growth apps 4–5 weeks, and custom platforms 6 weeks or more. Timelines depend mainly on the number of screens, integrations and how quickly feedback and content are provided during milestones.",
    },
    {
      question: "Will I own the app source code and store accounts?",
      answer:
        "Yes. You own 100% of the source code, designs and documentation, and the App Store and Google Play accounts are created in your name. At handover you receive the repository, credentials and deployment notes, with no lock-in or mandatory retainer.",
    },
    {
      question: "Do you maintain and update apps after launch?",
      answer:
        "Yes. Every launch includes 30 days of post-launch bug fixes. After that, optional monthly maintenance can cover OS updates, dependency upgrades, store releases, monitoring and new feature requests. It is priced separately and never mandatory.",
    },
    {
      question: "Can you build remotely for clients outside Coimbatore?",
      answer:
        "Yes. We meet clients in person in Coimbatore, Erode and Gobichettipalayam, and deliver remotely across Tamil Nadu, India and international markets. You get weekly demo builds, a shared task board, WhatsApp updates and video calls so remote projects stay transparent.",
    },
  ],
  related: [
    {
      label: "Global App Development (US, UK, UAE & Worldwide)",
      to: "/app-development",
      description:
        "International version of this service for startups and businesses in the US, UK, Canada, Australia, UAE, Singapore, Europe and worldwide.",
    },
    {
      label: "Mobile & SaaS App Engineering",
      to: "/services/ai-mobile-apps",
      description:
        "Our detailed app service page covering Flutter engineering, SaaS architecture, integrations and pricing.",
    },
    {
      label: "How to Build an App in 2026",
      to: "/blog/how-to-build-an-ai-mobile-app-2026-step-by-step",
      description:
        "Step-by-step guide to scoping, designing, building and launching a mobile app, including cost tables and platform choices.",
    },
    {
      label: "App Pricing & Packages",
      to: "/pricing",
      description:
        "Transparent ranges for websites, apps, ads and automation, with what is included at each investment level.",
    },
  ],
  defaultPillar: "apps",
  serviceName: "Custom Web & Mobile App Development in Coimbatore",
  serviceType: "Custom Web Application & Cross-Platform Mobile App Development",
  priceLow: "2500",
  priceHigh: "7500",
  deliveryWindow: "3 to 6 week",
};

export const Route = createFileRoute("/app-development-coimbatore")({
  head: () => pillarHead(CONFIG),
  component: () => <ServicePillarPage config={CONFIG} />,
});
