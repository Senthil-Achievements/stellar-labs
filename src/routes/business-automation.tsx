import { createFileRoute } from "@tanstack/react-router";
import {
  ServicePillarPage,
  pillarHead,
  type PillarConfig,
} from "@/components/ServicePillarPage";

const CONFIG: PillarConfig = {
  path: "/business-automation",
  breadcrumbLabel: "Business Automation",
  eyebrow: "Global Business Automation · WhatsApp, n8n, CRM & Lead Management",
  metaTitle: "Business Automation & WhatsApp Workflows | THERUINS",
  metaDescription:
    "THERUINS automates lead management, WhatsApp replies, CRM updates and back-office workflows worldwide. Fixed-scope builds start at $800 in 1–3 weeks.",
  keywords:
    "business automation agency, business process automation services, WhatsApp business automation, WhatsApp Cloud API agency, n8n workflow automation, CRM automation, lead management automation, AI workflow automation for business, remote automation team, THERUINS business automation",
  h1: "Business Automation & WhatsApp Workflows for Global Teams",
  directAnswer:
    "THERUINS builds business automation for companies worldwide, connecting WhatsApp, email, forms, CRMs and back-office tools through official APIs and n8n workflows. We automate lead capture, qualification, appointment booking, follow-ups and reporting so teams respond faster without adding headcount. Fixed-scope projects start at $800 and ship in 1–3 weeks.",
  chatPrompt:
    "Hi THERUINS, I need business or WhatsApp automation for my team. Can you share scope, pricing and timelines?",
  deliverables: [
    "Workflow audit and automation map covering leads, enquiries, bookings and internal handoffs",
    "Official WhatsApp Business Platform (Meta Cloud API) setup with opt-in flows and approved templates",
    "Lead capture, qualification and routing from website forms, ads, email and WhatsApp",
    "Appointment booking, reminders, order updates and follow-up sequences",
    "Two-way sync with HubSpot, Zoho, Salesforce, Pipedrive, Google Sheets, email or your database",
    "n8n or custom workflow deployment in your accounts, with documentation, monitoring and handover",
  ],
  tiers: [
    {
      tier: "Starter",
      bestFor: "Teams that want to stop missing enquiries and speed up first replies.",
      includes:
        "One automated workflow, WhatsApp welcome and FAQ replies, lead capture, team notification, Google Sheets or email sync and one integration.",
      turnaround: "1 week",
      investment: "$800",
    },
    {
      tier: "Growth",
      bestFor: "Sales and service teams handling bookings, qualification and follow-ups.",
      includes:
        "Lead qualification flow, appointment booking and reminders, CRM integration, three message templates, logging and a 30-day check-in.",
      turnaround: "2 weeks",
      investment: "$1,500–$2,000",
    },
    {
      tier: "Custom",
      bestFor: "Multi-team operations that need connected workflows and reporting.",
      includes:
        "Multiple workflows, AI-assisted replies grounded in your documents, quoting or ERP integration, dashboards, human handoff and team training.",
      turnaround: "3+ weeks",
      investment: "$3,500+",
    },
  ],
  process: [
    {
      title: "Discovery",
      description:
        "We map your current lead and service process, identify repetitive steps, confirm tools and approvals, and send a fixed-scope plan within 24 hours.",
    },
    {
      title: "Build",
      description:
        "We configure the official WhatsApp Cloud API, templates and n8n or API workflows in a staging environment, then test every path with your team.",
    },
    {
      title: "Launch",
      description:
        "We connect your live accounts, verify message templates, check notifications and handoff rules, and monitor the first week for failed runs.",
    },
    {
      title: "Support",
      description:
        "You receive workflow documentation, admin training and 30 days of post-launch fixes. Workflows live in your accounts, with no mandatory retainer.",
    },
  ],
  faqs: [
    {
      question: "What business processes can THERUINS automate?",
      answer:
        "We automate lead capture and qualification, WhatsApp replies and follow-ups, appointment booking and reminders, order updates, CRM or spreadsheet sync, internal task handoffs and simple reporting dashboards. We start with the process causing the biggest delay or lost enquiries.",
    },
    {
      question: "How much does business automation cost?",
      answer:
        "THERUINS automation sprints start at $800 for a focused workflow, $1,500–$2,000 for a qualification or booking system with CRM sync, and $3,500+ for multi-workflow automation. Meta conversation fees, hosting and third-party software are billed separately.",
    },
    {
      question: "Is WhatsApp automation safe for my business number?",
      answer:
        "Yes, when built on the official WhatsApp Business Platform (Meta Cloud API) with opt-in contacts, approved templates and compliant messaging. We do not use browser scrapers or unofficial bots that put your number at risk.",
    },
    {
      question: "Do you work with international teams in different time zones?",
      answer:
        "Yes. We work remotely with teams across the United States, United Kingdom, Canada, Australia, UAE, Singapore, Europe and India. Discovery, testing and training happen on scheduled calls in your time zone, with async updates and USD invoicing.",
    },
    {
      question: "Who owns the WhatsApp account, workflows and data?",
      answer:
        "You do. The WhatsApp Business account, Meta app, templates, n8n workflows, credentials and customer data stay in accounts you control, and we provide documentation and training at handover.",
    },
  ],
  related: [
    {
      label: "WhatsApp Business Automation",
      to: "/whatsapp-business-automation",
      description:
        "Dedicated WhatsApp automation scope for lead replies, booking, order updates and lead management.",
    },
    {
      label: "Business Automation & AI Agents Service",
      to: "/services/ai-automations",
      description:
        "Technical details on n8n, API pipelines, CRM sync and AI-assisted workflows.",
    },
    {
      label: "How to Build Business Automation in 2026",
      to: "/blog/how-to-build-business-automation-2026-n8n-ai-agents",
      description:
        "A practical guide to choosing processes, tools and architecture for business automation.",
    },
    {
      label: "n8n Workflow Automation",
      to: "/n8n-workflow-automation-agency",
      description:
        "Self-hosted n8n workflows for lead routing, CRM sync, alerts and back-office operations.",
    },
    {
      label: "WhatsApp Automation for UAE Real Estate",
      to: "/whatsapp-automation-for-real-estate-uae",
      description:
        "Lead qualification, viewing bookings and CRM sync on the official WhatsApp Cloud API for Dubai and UAE real estate teams.",
    },
  ],
  defaultPillar: "automations",
  serviceName: "Business Process & WhatsApp Automation",
  serviceType: "Business Process Automation, WhatsApp Cloud API, n8n Workflows and Lead Management",
  priceLow: "800",
  priceHigh: "3500",
  deliveryWindow: "1 to 3 week",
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

export const Route = createFileRoute("/business-automation")({
  head: () => pillarHead(CONFIG),
  component: () => <ServicePillarPage config={CONFIG} />,
});
