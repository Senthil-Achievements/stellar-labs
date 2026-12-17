import { createFileRoute } from "@tanstack/react-router";
import Portfolio, { FAQ } from "@/components/Portfolio";
import { HOW_TO_GUIDE_SLUGS } from "@/components/GrowthBlocks";
import { BLOG_POSTS } from "@/data/blog-posts";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildItemListSchema,
  buildPageHead,
  buildWebPageSchema,
} from "@/lib/seo";

const HOME_TITLE = "THERUINS | Custom Websites, Apps, Ads & Automation";
const HOME_DESCRIPTION =
  "THERUINS builds custom websites, apps, performance ads, landing pages and WhatsApp automation for businesses in Coimbatore, Tamil Nadu and worldwide.";
const HOME_KEYWORDS =
  "THERUINS, The Ruins AI, theruins.in, website development Coimbatore, website developer Coimbatore, app development Coimbatore, WhatsApp business automation, performance ads, landing pages, business automation Tamil Nadu, custom websites, web apps, mobile apps, lead management systems, Erode, Gobichettipalayam";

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

  const guidesSchema = buildItemListSchema({
    name: "How to Build Websites, Automation, AI Ads & Apps — 2026 Guides",
    description:
      "Step-by-step guides for building a website, business automation, AI ad campaigns, and AI mobile apps in 2026.",
    path: "/",
    items: HOW_TO_GUIDE_SLUGS.map((slug) => {
      const post = BLOG_POSTS.find((p) => p.slug === slug);
      return {
        name: post?.title ?? slug,
        url: `https://theruins.in/blog/${slug}`,
        description: post?.excerpt,
      };
    }),
  });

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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(guidesSchema) }}
      />
      <Portfolio />
    </>
  );
}
