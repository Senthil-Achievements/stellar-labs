import { createFileRoute } from "@tanstack/react-router";
import {
  ServicePillarPage,
  pillarHead,
  type PillarConfig,
} from "@/components/ServicePillarPage";

const CONFIG: PillarConfig = {
  path: "/whatsapp-business-automation",
  breadcrumbLabel: "WhatsApp Business Automation",
  eyebrow: "WhatsApp Automation · CRM · Lead Management",
  metaTitle: "WhatsApp Business Automation & Lead Bots | THERUINS",
  metaDescription:
    "THERUINS builds WhatsApp Business automation with the official Meta Cloud API for instant lead replies, appointment booking, order updates and CRM sync.",
  keywords:
    "WhatsApp business automation, WhatsApp automation agency India, WhatsApp Cloud API automation, WhatsApp lead bot, WhatsApp CRM integration, WhatsApp booking automation, business automation Coimbatore, WhatsApp automation Tamil Nadu, lead management system",
  h1: "WhatsApp Business Automation Services",
  directAnswer:
    "THERUINS builds WhatsApp Business automation using the official Meta Cloud API for instant lead replies, appointment booking, order updates, and CRM sync. We connect WhatsApp to your website forms, spreadsheets, and databases through n8n or custom workflows, delivering compliant, ban-safe automation for businesses in Coimbatore, Tamil Nadu, and worldwide.",
  chatPrompt:
    "Hi THERUINS, I want WhatsApp Business automation for leads, booking and CRM. Can you share scope and pricing?",
  deliverables: [
    "Official WhatsApp Business Platform (Meta Cloud API) setup and number verification support",
    "Automated replies for enquiries, pricing, availability and after-hours support",
    "Lead qualification flow that captures name, need, budget and location",
    "Appointment booking, reminders, order updates and follow-up sequences",
    "Two-way sync with Google Sheets, CRM, email and your internal database",
    "Message templates, opt-in/opt-out handling, monitoring and team training",
  ],
  tiers: [
    {
      tier: "Starter",
      bestFor: "Local businesses that want instant replies and no missed enquiries.",
      includes:
        "Click-to-WhatsApp welcome flow, FAQ auto-replies, lead capture form, notification to your team and Google Sheets sync.",
      turnaround: "1 week",
      investment: "$800",
    },
    {
      tier: "Growth",
      bestFor: "Service businesses and clinics booking appointments at volume.",
      includes:
        "Lead qualification bot, appointment booking and reminders, order updates, CRM integration, conversation logging and three message templates.",
      turnaround: "2 weeks",
      investment: "$1,500–$2,000",
    },
    {
      tier: "Custom",
      bestFor: "Multi-branch, multi-team or AI-assisted customer support operations.",
      includes:
        "Multi-agent handover, AI answers grounded in your documents, branch routing, payment links, CRM/ERP integration, SLA rules and monitoring.",
      turnaround: "3+ weeks",
      investment: "$3,500+",
    },
  ],
  process: [
    {
      title: "Discovery",
      description:
        "We map your enquiry journey, common questions, booking or order flow, team handover rules and the CRM or sheet you already use.",
    },
    {
      title: "Build",
      description:
        "We set up the official Meta Cloud API, write approved message templates, build the automation workflow and connect your lead management tools.",
    },
    {
      title: "Launch",
      description:
        "We test message flows on real phones, check opt-in/opt-out handling, connect your website and ads, and switch the bot live with your team ready.",
    },
    {
      title: "Support",
      description:
        "You get 30 days of fixes, a workflow walkthrough, template and workflow documentation, plus optional monitoring and optimisation after launch.",
    },
  ],
  faqs: [
    {
      question: "How much does WhatsApp Business automation cost?",
      answer:
        "THERUINS plans start at $800 for a lead-capture and auto-reply flow, $1,500–$2,000 for booking and CRM automation, and $3,500+ for multi-agent or AI-assisted systems. Meta's own conversation fees and any third-party tool subscriptions are billed separately at actual cost.",
    },
    {
      question: "Will automation get my WhatsApp number banned?",
      answer:
        "Not when built on the official WhatsApp Business Platform (Meta Cloud API). We do not use browser scrapers or unauthorized automation. We use approved templates, opt-in flows and Meta's official API so your number remains compliant and ban-safe.",
    },
    {
      question: "How long does it take to launch WhatsApp automation?",
      answer:
        "A Starter flow goes live in about 1 week once your WhatsApp Business account and phone number are verified. Growth workflows take about 2 weeks, and custom multi-branch or AI-assisted systems take 3 weeks or more depending on integrations.",
    },
    {
      question: "Which tools and systems can you connect to WhatsApp?",
      answer:
        "We connect WhatsApp to Google Sheets, HubSpot, Zoho, Salesforce, custom databases, n8n, Make, calendars, payment links and your website forms via webhooks. If a tool has an API, we can usually connect it.",
    },
    {
      question: "Who owns the WhatsApp setup and automation workflows?",
      answer:
        "You do. The WhatsApp Business account, Meta developer app, message templates, automation workflows and connected accounts remain in your name. We hand over admin access and document every workflow at launch so you are not dependent on us.",
    },
  ],
  related: [
    {
      label: "Global Business & WhatsApp Automation",
      to: "/business-automation",
      description:
        "International business automation for teams in the US, UK, Canada, Australia, UAE, Singapore, Europe and worldwide.",
    },
    {
      label: "WhatsApp Cloud API Engineering",
      to: "/services/whatsapp-automation",
      description:
        "Technical service page covering official Meta Cloud API builds, AI support, booking, notifications and lead qualification.",
    },
    {
      label: "n8n Automation Services",
      to: "/services/n8n-automation",
      description:
        "Self-hosted n8n workflows that connect WhatsApp to CRMs, databases, calendars and internal tools with full ownership.",
    },
    {
      label: "AI Chatbot vs n8n WhatsApp Automation",
      to: "/blog/ai-chatbot-vs-n8n-whatsapp-automation-2026",
      description:
        "When you need a conversational bot, when you need a workflow engine, and how to combine both without getting banned.",
    },
  ],
  defaultPillar: "automations",
  serviceName: "WhatsApp Business Automation (Official Meta Cloud API)",
  serviceType: "WhatsApp Business Automation, Lead Management Systems & CRM Workflows",
  priceLow: "800",
  priceHigh: "3500",
  deliveryWindow: "1 to 3 week",
};

export const Route = createFileRoute("/whatsapp-business-automation")({
  head: () => pillarHead(CONFIG),
  component: () => <ServicePillarPage config={CONFIG} />,
});
