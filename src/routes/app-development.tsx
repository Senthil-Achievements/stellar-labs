import { createFileRoute } from "@tanstack/react-router";
import {
  ServicePillarPage,
  pillarHead,
  type PillarConfig,
} from "@/components/ServicePillarPage";

const CONFIG: PillarConfig = {
  path: "/app-development",
  breadcrumbLabel: "App Development",
  eyebrow: "Global App Development · Flutter, React Native & Web Apps",
  metaTitle: "Custom App Development Company for Global Teams | THERUINS",
  metaDescription:
    "THERUINS builds custom iOS, Android and web apps for startups and businesses worldwide. Fixed-scope projects start at $2,500 and ship in 3–6 weeks.",
  keywords:
    "custom app development company, mobile app development agency for international clients, Flutter app development company, iOS Android app developers, hire app developers worldwide, startup MVP app development, React web app development, cross-platform app development, remote app development team, THERUINS app development",
  h1: "Custom App Development for Global Startups & Businesses",
  directAnswer:
    "THERUINS is a remote-first app development company building custom iOS, Android and web applications for startups and businesses worldwide. We handle scoping, UI/UX, Flutter and React development, APIs, payments, testing and store launch, with fixed-scope projects from $2,500 delivered in 3–6 weeks.",
  chatPrompt:
    "Hi THERUINS, I need a custom app built for iOS, Android or the web. Can you share scope, pricing and timelines?",
  deliverables: [
    "Product discovery, user flows, feature prioritisation and a clickable prototype",
    "Cross-platform Flutter app for iOS and Android, or a responsive React and Next.js web app",
    "Secure authentication, user roles, payments, notifications and admin dashboard where required",
    "API, database, CRM and third-party integrations with documented endpoints",
    "QA testing, App Store and Google Play submission support, analytics and crash monitoring",
    "Full source code, CI/CD setup, documentation and 30 days of post-launch fixes",
  ],
  tiers: [
    {
      tier: "Starter",
      bestFor: "Founders validating a focused app idea with an MVP.",
      includes:
        "One focused mobile or web app MVP, up to 5 core screens, authentication, basic backend, one integration and store-ready builds.",
      turnaround: "3 weeks",
      investment: "$2,500",
    },
    {
      tier: "Growth",
      bestFor: "Businesses launching a production app with accounts and payments.",
      includes:
        "Flutter app or full-stack web app, up to 12 screens, admin dashboard, payments or notifications, analytics and API integrations.",
      turnaround: "4–5 weeks",
      investment: "$4,000–$5,500",
    },
    {
      tier: "Custom",
      bestFor: "Companies needing a multi-role platform or complex integrations.",
      includes:
        "Multi-role platform, real-time features, custom APIs, legacy migration, advanced QA, security review and dedicated launch support.",
      turnaround: "6+ weeks",
      investment: "$7,500+",
    },
  ],
  process: [
    {
      title: "Discovery",
      description:
        "We map user roles, core journeys, must-have features and technical risks, then send a fixed-scope proposal with milestones within 24 hours.",
    },
    {
      title: "Build",
      description:
        "You review progress on a staging link or test build every week. Design, development and QA run in short milestones so feedback stays early.",
    },
    {
      title: "Launch",
      description:
        "We prepare production builds, store assets and compliance checks, submit to the App Store and Google Play where needed, and verify analytics.",
    },
    {
      title: "Support",
      description:
        "You receive the repository, documentation and credentials, plus 30 days of bug fixes and optional ongoing maintenance without lock-in.",
    },
  ],
  faqs: [
    {
      question: "How much does it cost to build a custom app?",
      answer:
        "THERUINS app projects start at $2,500 for a focused MVP, $4,000–$5,500 for a Flutter app or full-stack web app with an admin dashboard, and $7,500+ for complex multi-role platforms. Every proposal is fixed-scope after discovery; app store fees and third-party services are separate.",
    },
    {
      question: "How long does it take to build an iOS and Android app?",
      answer:
        "Starter MVPs usually ship in about 3 weeks, Growth apps in 4–5 weeks, and custom platforms in 6 weeks or more. A single Flutter codebase covers both iOS and Android, which keeps delivery faster than building two separate native apps.",
    },
    {
      question: "Do you work with international startups and businesses?",
      answer:
        "Yes. We work remotely with founders and teams across the United States, United Kingdom, Canada, Australia, UAE, Singapore and Europe, with scheduled calls in your time zone, async progress updates and USD invoicing from our studio in Coimbatore, India.",
    },
    {
      question: "Who owns the app source code and app store accounts?",
      answer:
        "You do. The complete source code, design files and credentials are handed over in your repository, and the App Store and Google Play accounts stay in your name, so there is no vendor lock-in.",
    },
    {
      question: "Can you add AI features or modernise an existing app?",
      answer:
        "Yes. We build practical AI features such as document search, support assistants and workflow automation using your own data, and we can take over or modernise an existing Flutter, React or React Native codebase after a technical review.",
    },
  ],
  related: [
    {
      label: "App Development in Coimbatore",
      to: "/app-development-coimbatore",
      description:
        "Local app development for businesses in Coimbatore, Erode and Gobichettipalayam, with the same fixed-scope process.",
    },
    {
      label: "Mobile & SaaS Apps Service",
      to: "/services/ai-mobile-apps",
      description:
        "Technical details on Flutter iOS and Android builds, backend APIs, authentication and store submission.",
    },
    {
      label: "How to Build a Mobile App in 2026",
      to: "/blog/how-to-build-an-ai-mobile-app-2026-step-by-step",
      description:
        "A step-by-step guide to validating, designing, building and launching a mobile app.",
    },
  ],
  defaultPillar: "apps",
  serviceName: "Custom App Development",
  serviceType: "iOS, Android and Web App Development — Flutter, React and Next.js",
  priceLow: "2500",
  priceHigh: "7500",
  deliveryWindow: "3 to 6 week",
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

export const Route = createFileRoute("/app-development")({
  head: () => pillarHead(CONFIG),
  component: () => <ServicePillarPage config={CONFIG} />,
});
