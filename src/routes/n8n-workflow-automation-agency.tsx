import { createFileRoute } from "@tanstack/react-router";
import {
  ServicePillarPage,
  pillarHead,
  type PillarConfig,
} from "@/components/ServicePillarPage";

const CONFIG: PillarConfig = {
  path: "/n8n-workflow-automation-agency",
  breadcrumbLabel: "n8n Workflow Automation",
  eyebrow: "n8n Automation · Self-Hosted Workflows, CRM & API Integrations",
  metaTitle: "n8n Workflow Automation Agency for Teams | THERUINS",
  metaDescription:
    "THERUINS builds self-hosted n8n workflows for lead routing, CRM sync, WhatsApp alerts and back-office tasks. Fixed-scope builds start at $800 in 1–3 weeks.",
  keywords:
    "n8n workflow automation agency, self-hosted n8n consultant, n8n developer for hire, n8n CRM integration, n8n lead routing workflow, n8n WhatsApp automation, business process automation n8n, n8n Make Zapier alternative, THERUINS n8n automation",
  h1: "n8n Workflow Automation for Growing Teams",
  directAnswer:
    "THERUINS builds production n8n workflows that connect your forms, CRM, email, WhatsApp, spreadsheets and internal APIs. We handle workflow design, self-hosted deployment, error handling, monitoring, documentation and team handover, with fixed-scope automation projects starting at $800 and going live in 1–3 weeks.",
  chatPrompt:
    "Hi THERUINS, I need n8n workflow automation for my team. Can you share scope, pricing and timelines?",
  deliverables: [
    "Workflow discovery and automation map tied to one measurable operational outcome",
    "Self-hosted n8n setup on your VPS, cloud account or container, with credentials in your control",
    "API, webhook and app integrations across forms, CRM, email, WhatsApp, Slack and spreadsheets",
    "Error handling, retries, execution logging and alerting for failed runs",
    "Documentation, a walkthrough for your team and 30 days of post-launch fixes",
    "Full ownership of workflows, credentials and deployment configuration",
  ],
  tiers: [
    {
      tier: "Starter",
      bestFor: "Teams automating one high-volume manual workflow.",
      includes:
        "One n8n workflow, two or three integrations, self-hosted setup or handover, error alerts, basic documentation and a walkthrough.",
      turnaround: "1 week",
      investment: "$800",
    },
    {
      tier: "Growth",
      bestFor: "Sales or operations teams connecting multiple tools.",
      includes:
        "Two or three connected workflows, CRM and spreadsheet sync, conditional branching, retries and logging, monitoring alerts and team training.",
      turnaround: "2 weeks",
      investment: "$1,500–$2,000",
    },
    {
      tier: "Custom",
      bestFor: "Businesses replacing several manual processes or legacy scripts.",
      includes:
        "Multi-workflow system, custom API endpoints, AI-assisted classification or drafting where useful, dashboards, role-based alerts, testing and team handover.",
      turnaround: "3+ weeks",
      investment: "$3,500+",
    },
  ],
  process: [
    {
      title: "Discovery",
      description:
        "We map the current process, triggers, systems, owners and failure points, then send a fixed-scope plan with workflow diagrams and milestones within 24 hours.",
    },
    {
      title: "Build",
      description:
        "We configure n8n and integrations in a staging environment, test normal and failure paths, and refine the workflow with your team before going live.",
    },
    {
      title: "Launch",
      description:
        "We deploy to your chosen infrastructure, connect live credentials, enable logging and alerts, and monitor the first runs with your team.",
    },
    {
      title: "Support",
      description:
        "You receive workflow documentation, access and a training walkthrough, plus 30 days of bug fixes. Workflows and credentials stay in your accounts.",
    },
  ],
  faqs: [
    {
      question: "How much does an n8n workflow automation project cost?",
      answer:
        "THERUINS n8n sprints start at $800 for one workflow, $1,500–$2,000 for connected workflows with CRM sync and monitoring, and $3,500+ for multi-workflow systems. Server hosting, API usage and third-party subscriptions are billed separately.",
    },
    {
      question: "Do you set up self-hosted n8n or n8n Cloud?",
      answer:
        "Both are possible. Most clients prefer self-hosted n8n on their own VPS or cloud account so they own the workflows, credentials and execution data. If n8n Cloud fits your team better, we can build there and hand over the workspace.",
    },
    {
      question: "What processes can n8n automate for a small or growing business?",
      answer:
        "Common projects include lead routing from forms and ads, CRM and Google Sheets sync, WhatsApp or email alerts, appointment booking and reminders, order and invoice updates, data cleanup, internal task handoffs and reporting digests.",
    },
    {
      question: "How do you prevent workflows from failing silently?",
      answer:
        "We build explicit error branches, retries and logging, configure alerts for failed executions, validate inputs before writes, and test edge cases before launch. Every workflow is documented so your team can trace what ran and where.",
    },
    {
      question: "Do you work with international teams and who owns the workflows?",
      answer:
        "Yes. We work remotely with teams in the US, UK, Canada, Australia, UAE, Singapore, Europe and India, with scheduled calls in your time zone and USD invoicing. Your n8n instance, workflows, credentials and documentation belong to you.",
    },
  ],
  related: [
    {
      label: "Business & WhatsApp Automation",
      to: "/business-automation",
      description:
        "Our global automation service combining n8n workflows, official WhatsApp Cloud API flows, CRM sync and lead management.",
    },
    {
      label: "n8n Automation Services",
      to: "/services/n8n-automation",
      description:
        "Technical scope, integration details and pricing for self-hosted n8n workflow builds.",
    },
    {
      label: "How to Build Business Automation in 2026",
      to: "/blog/how-to-build-business-automation-2026-n8n-ai-agents",
      description:
        "A practical guide to selecting processes, designing workflows and launching automation without adding complexity.",
    },
  ],
  defaultPillar: "automations",
  serviceName: "n8n Workflow Automation",
  serviceType: "Self-Hosted n8n Workflow Design, API Integrations, CRM Sync and Monitoring",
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

export const Route = createFileRoute("/n8n-workflow-automation-agency")({
  head: () => pillarHead(CONFIG),
  component: () => <ServicePillarPage config={CONFIG} />,
});
