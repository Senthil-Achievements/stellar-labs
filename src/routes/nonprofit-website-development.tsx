import { createFileRoute } from "@tanstack/react-router";
import {
  ServicePillarPage,
  pillarHead,
  type PillarConfig,
} from "@/components/ServicePillarPage";

const CONFIG: PillarConfig = {
  path: "/nonprofit-website-development",
  breadcrumbLabel: "Nonprofit Website Development",
  eyebrow: "Nonprofit Websites · Donations, Volunteer Signup & Mission Storytelling",
  metaTitle: "Nonprofit Website Development for Donations | THERUINS",
  metaDescription:
    "THERUINS builds donation-focused websites for nonprofits in the US, UK, Canada, Australia and beyond. Fixed-scope projects start at $1,500 in 2–4 weeks.",
  keywords:
    "nonprofit website development, donation website design, charity website development, nonprofit web designer for US nonprofits, Givebutter website integration, Stripe PayPal donation website, volunteer signup website, nonprofit website cost, THERUINS nonprofit websites",
  h1: "Nonprofit Website Development That Drives Donations",
  directAnswer:
    "THERUINS builds donation-focused websites for nonprofits in the US, UK, Canada, Australia, Singapore and beyond. We combine mission storytelling, tiered giving options, secure donation checkout, volunteer forms and mobile-first performance, with fixed-scope projects starting at $1,500 and launching in 2–4 weeks.",
  chatPrompt:
    "Hi THERUINS, I need a donation-focused website for my nonprofit. Can you share scope, pricing and timelines?",
  deliverables: [
    "Mission and impact narrative structured for trust and clarity",
    "Tiered donation options with Givebutter, Stripe, PayPal or your preferred checkout",
    "Volunteer roles, contact forms and campaign or event landing pages",
    "Mobile-first responsive design with accessible headings, contrast and forms",
    "SEO foundations, donation/contact event tracking and analytics",
    "Partial and full source-code handover with domain and content ownership",
  ],
  tiers: [
    {
      tier: "Starter",
      bestFor: "Small nonprofits that need a trustworthy donation website live fast.",
      includes:
        "Up to 6 custom pages, mission story, donation button or checkout integration, volunteer/contact form, on-page SEO, analytics and mobile responsive design.",
      turnaround: "2 weeks",
      investment: "$1,500",
    },
    {
      tier: "Growth",
      bestFor: "Nonprofits running campaigns, events and volunteer programmes.",
      includes:
        "Up to 15 pages, campaign and event pages, tiered donation options, volunteer role listings, blog or updates section, technical SEO, lead routing and 30 days of fixes.",
      turnaround: "3 weeks",
      investment: "$2,500–$3,000",
    },
    {
      tier: "Custom",
      bestFor: "Larger nonprofits that need migrations or custom donor journeys.",
      includes:
        "Custom design system, multilingual content, donor or member portal features, CRM and payment integrations, content migration, analytics and QA.",
      turnaround: "4–6 weeks",
      investment: "$4,500+",
    },
  ],
  process: [
    {
      title: "Discovery",
      description:
        "We review your mission, programmes, donation options, payment provider and volunteer needs, then send a fixed-scope plan within 24 hours.",
    },
    {
      title: "Build",
      description:
        "We structure the story and donation journey, build the responsive pages, connect the checkout and share a staging link for weekly review.",
    },
    {
      title: "Launch",
      description:
        "We test donation links, forms, mobile layouts, speed, analytics and accessibility basics, then connect your domain and go live.",
    },
    {
      title: "Support",
      description:
        "You receive documentation, account access and 30 days of post-launch fixes. Domain, content and source code remain yours.",
    },
  ],
  faqs: [
    {
      question: "How much does a nonprofit website cost?",
      answer:
        "THERUINS nonprofit websites start at $1,500 for a focused six-page donation site, $2,500–$3,000 for campaign and volunteer features, and $4,500+ for custom integrations or migrations. Fixed scope is agreed before work starts; payment processing fees and third-party tools are separate.",
    },
    {
      question: "Can you integrate Givebutter, Stripe or PayPal donations?",
      answer:
        "Yes. We connect the checkout or donation form you already use, or integrate a provider that fits your organisation, and test the full donation path on desktop and mobile before launch. Donor payment data stays with the payment provider you choose.",
    },
    {
      question: "Do you work with nonprofit clients in the US, UK, Canada and Australia?",
      answer:
        "Yes. THERUINS works remotely with nonprofits across the United States, United Kingdom, Canada, Australia, Singapore and Europe from our studio in Coimbatore, India, with scheduled calls in your time zone, async updates and USD invoicing.",
    },
    {
      question: "Will the website work for volunteers and supporters on mobile?",
      answer:
        "Yes. Every site is built mobile-first with clear headings, readable contrast, large tap targets and simple forms. We run accessibility-aware checks on the core journeys and can work from your brand guidelines or existing accessibility requirements.",
    },
    {
      question: "Who owns our website, content and donor data?",
      answer:
        "Your organisation owns the domain, source code, content and project accounts. Donor data remains with your chosen payment processor and CRM, and we provide access and documentation at handover.",
    },
  ],
  related: [
    {
      label: "Sweet Golden Giving Case Study",
      to: "/case-studies/sweet-golden-giving",
      description:
        "See the live donation website THERUINS built for a North Carolina nonprofit, including Givebutter checkout and volunteer listings.",
    },
    {
      label: "Custom Website Development",
      to: "/website-development",
      description:
        "Global website development for businesses and organisations, from $1,500 in 2–4 weeks.",
    },
    {
      label: "US Client Desk",
      to: "/locations/united-states",
      description:
        "Remote delivery for US nonprofits and businesses, with USD invoicing and EST/PST call overlap.",
    },
  ],
  defaultPillar: "websites",
  serviceName: "Nonprofit Website Development",
  serviceType: "Nonprofit and Charity Website Design, Donation Integration and Volunteer Signup",
  priceLow: "1500",
  priceHigh: "4500",
  deliveryWindow: "2 to 6 week",
  areaServed: [
    "United States",
    "United Kingdom",
    "Canada",
    "Australia",
    "Singapore",
    "Europe",
    "India",
    "Worldwide",
  ],
  ctaNote:
    "Fixed-scope quote within 24 hours · Serving nonprofits in the US, UK, Canada, Australia, Singapore & worldwide",
};

export const Route = createFileRoute("/nonprofit-website-development")({
  head: () => pillarHead(CONFIG),
  component: () => <ServicePillarPage config={CONFIG} />,
});
