import { createFileRoute } from "@tanstack/react-router";
import Portfolio, { FAQ } from "@/components/Portfolio";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageHead,
  buildWebPageSchema,
} from "@/lib/seo";

const HOME_TITLE =
  "The Ruins AI — Custom AI Websites, Mobile Apps, AI Ads & Automation Studio";
const HOME_DESCRIPTION =
  "Need an AI website, custom iOS/Android mobile app, automated Meta & Google AI ads, or 24/7 business workflow automation? The Ruins AI engineers production-grade digital systems with 100% code ownership.";
const HOME_KEYWORDS =
  "The Ruins AI, THERUINS, theruins.in, I need a website, build AI website, custom AI mobile app, AI ads agency, AI automation agency, n8n workflow automation, WhatsApp Cloud API automation, Flutter app development, Next.js web agency, autonomous AI agents";

export const Route = createFileRoute("/")({
  head: () =>
    buildPageHead({
      title: HOME_TITLE,
      description: HOME_DESCRIPTION,
      keywords: HOME_KEYWORDS,
      path: "/",
    }),
  component: HomePage,
});

function HomePage() {
  const webPageSchema = buildWebPageSchema({
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    path: "/",
    speakableSelectors: ["h1", "#about-entity p", ".faq-answer"],
  });

  const faqSchema = buildFaqSchema(
    FAQ.map((item) => ({ question: item.q, answer: item.a })),
    "/",
  );

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services (Websites, Apps, Ads, Automations)", path: "/services" },
    { name: "Work & Case Studies", path: "/work" },
    { name: "Engineering Insights Blog", path: "/blog" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Portfolio />
    </>
  );
}
