import { createFileRoute } from "@tanstack/react-router";
import {
  CaseStudyPage,
  caseStudyHead,
  type CaseStudyConfig,
} from "@/components/CaseStudyPage";

const CONFIG: CaseStudyConfig = {
  path: "/case-studies/citizenshift",
  clientName: "CitizenShift",
  metaTitle: "CitizenShift Case Study — Civic Tech Web Platform | THERUINS",
  metaDescription:
    "See how THERUINS built CitizenShift, a live civic platform turning US federal and state legislation into plain-language summaries with one-tap advocacy.",
  keywords:
    "CitizenShift case study, civic tech web platform case study, legislation plain language app, LegiScan data integration, React civic platform, US civic technology web app, THERUINS portfolio, custom web application development",
  h1: "CitizenShift: Civic Tech Legislation Platform Case Study",
  directAnswer:
    "THERUINS built CitizenShift, a live civic-tech web platform that translates US federal and state legislation into plain-language, social-style summaries. The platform includes federal and 50-state feeds, topic filters, legislator lookup and one-tap constituent advocacy, making dense bills easier for residents to read and act on.",
  sector: "Civic Tech & Legislation",
  location: "United States",
  liveUrl: "https://citizenshift-rebuild.vercel.app/",
  liveLabel: "citizenshift-rebuild.vercel.app",
  services: [
    { title: "App Development", to: "/app-development" },
    { title: "Website Development", to: "/website-development" },
    { title: "US Client Desk", to: "/locations/united-states" },
  ],
  challenge:
    "Legislation is written in dense legal language that most residents do not have time to read or understand. CitizenShift needed a public platform that could turn bills from the US Congress and all 50 state legislatures into readable, social-media-style summaries and make it easy for constituents to contact their representatives.",
  approach:
    "We built CitizenShift as a focused civic web application: a plain-language feed with federal and state filters, topic categories and bill data from LegiScan. Each bill is presented as an approachable summary, and residents can look up their legislators and take one-tap advocacy action without navigating government websites.",
  built: [
    "Plain-language bill summaries presented in a social-style feed",
    "Federal and 50-state legislation feeds using LegiScan data",
    "Topic filters and state-level browsing",
    "Legislator lookup by location",
    "One-tap constituent advocacy tools",
    "Responsive web application deployed on Vercel",
  ],
  stack: ["React", "Vercel", "LegiScan Bill Data", "Civic Tech UX"],
  outcomes: [
    "Live public platform at citizenshift-rebuild.vercel.app",
    "Bills from federal and state feeds readable in a social-style feed",
    "Residents can find legislators and take advocacy action in one place",
  ],
  verificationNote:
    "This case study describes only capabilities and outcomes that are publicly visible on the live CitizenShift platform. No traffic, user-count, legislative-outcome or engagement statistics are claimed.",
  faqs: [
    {
      question: "What did THERUINS build for CitizenShift?",
      answer:
        "THERUINS built a live civic-tech web platform that translates US federal and state legislation into plain-language, social-style summaries. It includes federal and 50-state feeds, topic filters, legislator lookup and one-tap constituent advocacy, available at https://citizenshift-rebuild.vercel.app/.",
    },
    {
      question: "Is CitizenShift live and publicly accessible?",
      answer:
        "Yes. CitizenShift is live at https://citizenshift-rebuild.vercel.app/. You can open the site to review the federal and state feeds, plain-language summaries and legislator lookup.",
    },
    {
      question: "Can THERUINS build custom civic-tech or data-driven web apps?",
      answer:
        "Yes. Our app development service covers full-stack React and Next.js web applications, third-party data integrations, filters, dashboards, user roles and public-facing platforms. Fixed-scope app projects start at $2,500 and ship in 3–6 weeks.",
    },
    {
      question: "Does THERUINS work with US civic organizations and startups remotely?",
      answer:
        "Yes. THERUINS works with US teams from its studio in Coimbatore, India, with scheduled calls in EST/PST, async progress updates, USD invoicing and full source-code ownership at handover.",
    },
  ],
  related: [
    {
      label: "Custom App Development",
      to: "/app-development",
      description:
        "Full-stack web apps and mobile apps for startups and organizations, from $2,500 in 3–6 weeks.",
    },
    {
      label: "Custom Website Development",
      to: "/website-development",
      description:
        "Conversion-focused websites and web platforms for businesses and organizations worldwide.",
    },
    {
      label: "US Client Desk",
      to: "/locations/united-states",
      description:
        "How THERUINS works with US startups, nonprofits and organizations, with USD invoicing and US-hours overlap.",
    },
  ],
  chatPrompt:
    "Hi THERUINS, I saw the CitizenShift case study and need a custom web app or civic platform built. Can you share scope and pricing?",
};

export const Route = createFileRoute("/case-studies/citizenshift")({
  head: () => caseStudyHead(CONFIG),
  component: () => <CaseStudyPage config={CONFIG} />,
});
