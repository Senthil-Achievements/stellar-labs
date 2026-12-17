import { createFileRoute } from "@tanstack/react-router";
import {
  InternationalLocationPage,
  internationalLocationHead,
  type InternationalLocationConfig,
} from "@/components/InternationalLocationPage";

const CONFIG: InternationalLocationConfig = {
  path: "/locations/uae-dubai",
  breadcrumbLabel: "UAE & Dubai",
  metaTitle: "Websites, Apps, Ads & Automation in Dubai & UAE | THERUINS",
  metaDescription:
    "THERUINS works remotely with Dubai and UAE businesses on custom websites, apps, performance ads and WhatsApp automation. Projects start at $1,500.",
  keywords:
    "remote software studio for UAE businesses, website development company Dubai, app development agency Dubai, Flutter app developers UAE, performance ads agency Dubai, WhatsApp automation company UAE, business automation Dubai, hire remote developers India for UAE, THERUINS Dubai",
  badge: "MENA Client Desk · Dubai, Abu Dhabi & UAE",
  h1: "Websites, Apps, Ads & Automation for UAE Businesses",
  directAnswer:
    "THERUINS is a remote software studio in Coimbatore, India working with Dubai and UAE businesses on custom websites, iOS and Android apps, performance ads and business automation. Our studio is 1.5 hours ahead of GST, making real-time collaboration easy, with fixed-scope pricing from $1,500, USD or AED invoicing and full source-code ownership.",
  intro:
    "From Dubai and Abu Dhabi to remote teams across the Gulf, we combine close time-zone alignment with clear English communication, Friday-friendly scheduling and fixed-scope delivery. Every sprint ends with a review, documentation and handover in your accounts.",
  features: [
    {
      title: "1.5-Hour GST Overlap",
      desc: "Coimbatore is only 1.5 hours ahead of Gulf Standard Time, so same-day calls, reviews and quick fixes are easy to schedule around your working week.",
    },
    {
      title: "USD or AED Invoicing",
      desc: "Fixed-scope proposals and milestone invoices in USD or AED, suitable for UAE mainland and free-zone entities working with an international studio.",
    },
    {
      title: "WhatsApp-First Customer Journeys",
      desc: "We connect websites, ads and landing pages to official WhatsApp Cloud API flows for faster lead replies, bookings and follow-ups.",
    },
    {
      title: "Full Code & Account Ownership",
      desc: "Source code, designs, documentation and credentials are handed over to your company. Ad, app store, WhatsApp and CRM accounts remain in your name.",
    },
  ],
  faqs: [
    {
      question: "How much does a website or app cost for UAE clients?",
      answer:
        "THERUINS projects start at $1,500 for websites (2–4 weeks), $2,500 for apps (3–6 weeks), $1,200 for performance ads and landing pages (7–10 days), and $800 for business automation (1–3 weeks). We invoice in USD or AED, and every scope is fixed after discovery.",
    },
    {
      question: "Do you work in Gulf Standard Time?",
      answer:
        "Yes. Our studio in Coimbatore, India is only 1.5 hours ahead of GST, so most of our working day overlaps with Dubai and Abu Dhabi. We schedule reviews and training around your team's hours, including Friday-friendly arrangements.",
    },
    {
      question: "Can you build WhatsApp automation for UAE businesses?",
      answer:
        "Yes. We build on the official WhatsApp Business Platform (Meta Cloud API) with opt-in contacts, approved message templates, lead qualification, booking and CRM sync, and can support English and Arabic customer flows where required.",
    },
    {
      question: "Who owns the code, accounts and customer data?",
      answer:
        "You do. Source code, design files, workflow definitions and documentation are handed over to your company, and WhatsApp, CRM, ad and app store accounts stay in your name with admin access for your team.",
    },
    {
      question: "Can you work with UAE free-zone or mainland entities?",
      answer:
        "Yes. We work with companies in both free zones and mainland UAE under standard fixed-scope agreements and international invoices. We do not claim a local office or street address in the UAE.",
    },
  ],
  areaServed: ["United Arab Emirates", "Dubai", "Abu Dhabi", "Sharjah"],
  schemaName: "Websites, Apps, Performance Ads & Business Automation for UAE Clients",
  schemaServiceType: "Remote Website, App, Performance Ads and Business Automation Services (United Arab Emirates)",
  priceLow: "1500",
  priceHigh: "7500",
  ctaHeading: "Scope your project with a UAE-friendly fixed-price proposal",
  ctaText:
    "Share your requirement and timeline. You will receive a fixed-scope plan with deliverables, USD or AED pricing and a delivery date within 24 hours.",
  chatPrompt:
    "Hi THERUINS, I am based in Dubai or the UAE and need help with a website, app, ads or automation project. Can you share scope and pricing?",
};

export const Route = createFileRoute("/locations/uae-dubai")({
  head: () => internationalLocationHead(CONFIG),
  component: () => <InternationalLocationPage config={CONFIG} />,
});
