import { createFileRoute } from "@tanstack/react-router";
import {
  ServicePillarPage,
  pillarHead,
  type PillarConfig,
} from "@/components/ServicePillarPage";

const CONFIG: PillarConfig = {
  path: "/whatsapp-automation-for-real-estate-uae",
  breadcrumbLabel: "WhatsApp Automation for UAE Real Estate",
  eyebrow: "Real Estate Lead Automation · Dubai, Abu Dhabi & UAE",
  metaTitle: "WhatsApp Automation for UAE Real Estate | THERUINS",
  metaDescription:
    "THERUINS builds official WhatsApp Cloud API automation for Dubai and UAE real estate teams — instant lead replies, viewing bookings and CRM sync from $800.",
  keywords:
    "WhatsApp automation for real estate UAE, WhatsApp lead automation Dubai, real estate WhatsApp bot Dubai, WhatsApp Business automation Abu Dhabi, property viewing booking WhatsApp, real estate CRM automation UAE, Meta Cloud API real estate, THERUINS UAE real estate automation",
  h1: "WhatsApp Automation for Real Estate Teams in the UAE",
  directAnswer:
    "THERUINS builds official WhatsApp Cloud API automation for real estate teams in Dubai, Abu Dhabi and across the UAE. We automate instant lead replies, property enquiry qualification, viewing bookings, reminders and CRM sync so agents respond faster and follow up consistently. Fixed-scope projects start at $800 and launch in 1–3 weeks.",
  chatPrompt:
    "Hi THERUINS, I run a real estate team in the UAE and need WhatsApp automation for leads and viewings. Can you share scope and pricing?",
  deliverables: [
    "Official WhatsApp Business Platform (Meta Cloud API) setup with opt-in flows and approved templates",
    "Instant replies for property portal, website, ad and click-to-WhatsApp enquiries",
    "Enquiry qualification flow for budget, area, property type, timeline and buyer/tenant intent",
    "Property viewing booking, confirmation and reminder flows",
    "Automatic routing to the right agent with lead summary and conversation context",
    "CRM sync with HubSpot, Zoho, Pipedrive, Salesforce, Google Sheets or your database, plus documentation",
  ],
  tiers: [
    {
      tier: "Starter",
      bestFor: "Agents and small teams who need instant first replies and lead capture.",
      includes:
        "One lead-capture workflow, welcome and FAQ replies, agent notification, Google Sheets or email sync and one approved message template.",
      turnaround: "1 week",
      investment: "$800",
    },
    {
      tier: "Growth",
      bestFor: "Real estate teams handling regular enquiries and viewings.",
      includes:
        "Lead qualification questions, viewing booking and reminders, CRM integration, agent routing, three message templates, logging and a 30-day check-in.",
      turnaround: "2 weeks",
      investment: "$1,500–$2,000",
    },
    {
      tier: "Custom",
      bestFor: "Multi-agent brokerages and developers with larger enquiry volumes.",
      includes:
        "Multi-agent routing, bilingual English/Arabic flow content, portal and CRM integrations, AI-assisted replies grounded in your listings, reporting and team training.",
      turnaround: "3+ weeks",
      investment: "$3,500+",
    },
  ],
  process: [
    {
      title: "Discovery",
      description:
        "We map your lead sources, enquiry types, viewing process, agents and CRM, then send a fixed-scope plan and template list within 24 hours.",
    },
    {
      title: "Build",
      description:
        "We configure the official Meta Cloud API, write and submit approved message templates, build the workflows and connect your CRM in a staging flow.",
    },
    {
      title: "Launch",
      description:
        "We test lead capture, qualification, viewing bookings, reminders, agent alerts and CRM sync, then switch on your live WhatsApp number.",
    },
    {
      title: "Support",
      description:
        "Your team receives workflow documentation, admin training and 30 days of post-launch fixes. The WhatsApp account, templates and workflows stay in your name.",
    },
  ],
  faqs: [
    {
      question: "How much does WhatsApp automation cost for a UAE real estate team?",
      answer:
        "THERUINS real estate automation starts at $800 for one lead-capture workflow, $1,500–$2,000 for qualification, viewing booking and CRM sync, and $3,500+ for multi-agent or bilingual systems. Meta conversation fees and third-party software are billed separately.",
    },
    {
      question: "Will WhatsApp automation get our business number banned?",
      answer:
        "Not when built on the official WhatsApp Business Platform (Meta Cloud API) with opt-in contacts, approved templates and compliant messaging. We do not use browser scrapers or unofficial sender bots that put your number at risk.",
    },
    {
      question: "Can the automation book property viewings and send reminders?",
      answer:
        "Yes. The workflow can collect preferred dates and property interests, check availability in your calendar or CRM, confirm the viewing, route it to the right agent and send automated reminders to reduce no-shows.",
    },
    {
      question: "Can you handle English and Arabic enquiries?",
      answer:
        "Yes. We can build bilingual English and Arabic flow content using approved WhatsApp templates and structured reply options, with clear handoff to a human agent when a conversation needs a person. Arabic quality should be reviewed by your team before launch.",
    },
    {
      question: "Do you work in Gulf Standard Time and who owns the accounts?",
      answer:
        "Yes. Our studio in Coimbatore, India is 1.5 hours ahead of GST, making same-day collaboration easy. Your WhatsApp Business account, Meta app, templates, workflows and CRM data remain in your company's name.",
    },
  ],
  related: [
    {
      label: "Business & WhatsApp Automation",
      to: "/business-automation",
      description:
        "Our full global automation service covering WhatsApp Cloud API, n8n workflows, CRM sync and lead management.",
    },
    {
      label: "UAE & Dubai Client Desk",
      to: "/locations/uae-dubai",
      description:
        "How THERUINS works with Dubai and UAE businesses, including GST overlap, USD/AED invoicing and ownership terms.",
    },
    {
      label: "WhatsApp Business Automation",
      to: "/whatsapp-business-automation",
      description:
        "Scope, pricing tiers and FAQs for official Meta Cloud API WhatsApp automation.",
    },
  ],
  defaultPillar: "automations",
  serviceName: "WhatsApp Automation for UAE Real Estate",
  serviceType: "Real Estate Lead Qualification, Viewing Booking and CRM Automation on WhatsApp Cloud API",
  priceLow: "800",
  priceHigh: "3500",
  deliveryWindow: "1 to 3 week",
  areaServed: ["United Arab Emirates", "Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Worldwide"],
  ctaNote:
    "Fixed-scope quote within 24 hours · 1.5-hour Gulf Standard Time overlap · Serving Dubai, Abu Dhabi & UAE",
};

export const Route = createFileRoute("/whatsapp-automation-for-real-estate-uae")({
  head: () => pillarHead(CONFIG),
  component: () => <ServicePillarPage config={CONFIG} />,
});
