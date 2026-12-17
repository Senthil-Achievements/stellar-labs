import { createFileRoute } from "@tanstack/react-router";
import {
  CaseStudyPage,
  caseStudyHead,
  type CaseStudyConfig,
} from "@/components/CaseStudyPage";

const CONFIG: CaseStudyConfig = {
  path: "/case-studies/sweet-golden-giving",
  clientName: "Sweet Golden Giving",
  metaTitle: "Sweet Golden Giving Case Study — Nonprofit Site | THERUINS",
  metaDescription:
    "See how THERUINS built the live Sweet Golden Giving donation website for a North Carolina nonprofit, with Givebutter checkout and volunteer role listings.",
  keywords:
    "Sweet Golden Giving case study, nonprofit website development case study, donation website design, Givebutter website integration, nonprofit website for US clients, THERUINS portfolio, custom nonprofit website India, remote web design for US nonprofits",
  h1: "Sweet Golden Giving: Nonprofit Donation Website Case Study",
  directAnswer:
    "THERUINS designed and built the live Sweet Golden Giving website for a Wake County, North Carolina nonprofit. The responsive donation site explains the mission, presents tiered giving options from $25 to $250 plus custom amounts, connects to Givebutter checkout and lists volunteer roles — giving the nonprofit a trustworthy public home for fundraising.",
  sector: "Nonprofit & Senior Care",
  location: "Wake County, North Carolina, United States",
  liveUrl: "https://sweetgoldengiving.org/",
  liveLabel: "sweetgoldengiving.org",
  services: [
    { title: "Website Development", to: "/website-development" },
    { title: "Nonprofit Websites", to: "/nonprofit-website-development" },
    { title: "US Client Desk", to: "/locations/united-states" },
  ],
  challenge:
    "Sweet Golden Giving is a Wake County, North Carolina nonprofit using community events to fund nursing-home and memory-care beds for seniors in the 'forgotten middle'. The organization needed a trustworthy public website that could clearly explain its mission, accept donations online and give volunteers a way to get involved.",
  approach:
    "We structured the site around the nonprofit's mission and donation journey: a clear story of who the funds help, tiered giving options with transparent amounts, a reliable donation checkout through Givebutter, and volunteer role information. The layout was built to work cleanly on mobile, where most supporters first encounter a nonprofit link.",
  built: [
    "Nonprofit mission storytelling and clear donation sections",
    "Tiered donation options from $25 to $250 plus custom amounts",
    "Givebutter donation checkout integration",
    "Volunteer role listings and inquiry paths",
    "Mobile-responsive layout and accessible reading structure",
    "Live production deployment at sweetgoldengiving.org",
  ],
  stack: ["Responsive Web Design", "Givebutter Donation Checkout", "Nonprofit CMS-ready structure"],
  outcomes: [
    "Live public website at sweetgoldengiving.org",
    "Online donations enabled through Givebutter",
    "Clear nonprofit mission, founder information and volunteer paths",
  ],
  verificationNote:
    "This case study describes only features and outcomes that are publicly visible on the live website. No traffic, revenue, conversion-rate or fundraising totals are claimed.",
  faqs: [
    {
      question: "What did THERUINS build for Sweet Golden Giving?",
      answer:
        "THERUINS designed and built a responsive donation website for Sweet Golden Giving, a Wake County, North Carolina nonprofit. The live site at sweetgoldengiving.org explains the mission, offers tiered donation amounts, connects to Givebutter checkout and lists volunteer roles.",
    },
    {
      question: "Is the Sweet Golden Giving website live?",
      answer:
        "Yes. You can visit and verify the live site at https://sweetgoldengiving.org/. It is a public production website built for a US nonprofit by THERUINS.",
    },
    {
      question: "Can THERUINS build a donation website for our nonprofit?",
      answer:
        "Yes. Our website development service covers nonprofit and donation websites with mission storytelling, donation tier design, checkout integration, volunteer forms and mobile-responsive layouts. Fixed-scope website projects start at $1,500 and launch in 2–4 weeks.",
    },
    {
      question: "Does THERUINS work with US nonprofits remotely?",
      answer:
        "Yes. THERUINS works with US nonprofits and businesses from its studio in Coimbatore, India, using scheduled calls in US time zones, async updates and USD invoicing. You own the website source code, domain and content.",
    },
  ],
  related: [
    {
      label: "Custom Website Development",
      to: "/website-development",
      description:
        "Global website development for businesses and organizations, from $1,500 in 2–4 weeks.",
    },
    {
      label: "Nonprofit Website Development",
      to: "/nonprofit-website-development",
      description:
        "Donation-focused websites for nonprofits in the US, UK, Canada, Australia, Singapore and beyond.",
    },
    {
      label: "Website Development in Coimbatore",
      to: "/website-development-coimbatore",
      description:
        "Local website development for businesses and organizations in Coimbatore, Erode and Tamil Nadu.",
    },
  ],
  chatPrompt:
    "Hi THERUINS, I saw the Sweet Golden Giving case study and need a website for my nonprofit or organization. Can you share scope and pricing?",
};

export const Route = createFileRoute("/case-studies/sweet-golden-giving")({
  head: () => caseStudyHead(CONFIG),
  component: () => <CaseStudyPage config={CONFIG} />,
});
