import { createFileRoute, Link as RouterLink, useParams } from "@tanstack/react-router";
import { SiteChrome } from "@/components/Portfolio";
import { PageBreadcrumb } from "@/components/GrowthBlocks";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildHowToSchema,
  buildPageHead,
  LOGO_URL,
  OG_IMAGE_URL,
  SITE_URL,
} from "@/lib/seo";
import { getBlogPostBySlug, BLOG_POSTS } from "@/data/blog-posts";
import {
  ArrowLeft,
  ArrowUpRight,
  Clock,
  Calendar,
  User,
  CheckCircle2,
  HelpCircle,
  List,
  Sparkles,
  Zap,
  RefreshCw,
} from "lucide-react";

const SERVICE_CTA: Record<
  string,
  { label: string; price: string; timeline: string; blurb: string }
> = {
  "/services": {
    label: "The 4 Core Service Pillars",
    price: "$800 – $7,500",
    timeline: "1–6 weeks",
    blurb:
      "Compare custom websites, app development, performance ads and business automation from THERUINS.",
  },
  "/services/ai-websites": {
    label: "Custom Website Development",
    price: "$1,500 – $4,500",
    timeline: "2–4 weeks",
    blurb:
      "Custom React and Next.js build with fast load times, SEO/AEO/GEO foundations and 100% code ownership.",
  },
  "/services/ai-automations": {
    label: "Business & WhatsApp Automation",
    price: "$800 – $3,500",
    timeline: "1–3 weeks",
    blurb:
      "n8n and API workflows, official WhatsApp Cloud API flows, CRM sync and lead management.",
  },
  "/services/ai-ads": {
    label: "Performance Ads & Landing Pages",
    price: "$1,200 – $3,000",
    timeline: "7–10 days",
    blurb:
      "Meta and Google campaigns, converting landing pages, creative testing and conversion tracking.",
  },
  "/services/ai-mobile-apps": {
    label: "App Development (Flutter & Web)",
    price: "$2,500 – $7,500",
    timeline: "3–6 weeks",
    blurb:
      "Flutter iOS and Android app, or full-stack web app, with API integrations and store launch.",
  },
  "/website-development": {
    label: "Custom Website Development",
    price: "$1,500 – $4,500",
    timeline: "2–4 weeks",
    blurb:
      "Custom React and Next.js build with fast load times, SEO/AEO/GEO foundations and 100% code ownership.",
  },
  "/app-development": {
    label: "App Development (Flutter & Web)",
    price: "$2,500 – $7,500",
    timeline: "3–6 weeks",
    blurb:
      "Flutter iOS and Android app, or full-stack web app, with API integrations and store launch.",
  },
  "/performance-ads": {
    label: "Performance Ads & Landing Pages",
    price: "$1,200 – $3,000",
    timeline: "7–10 days",
    blurb:
      "Meta and Google campaigns, converting landing pages, creative testing and conversion tracking.",
  },
  "/business-automation": {
    label: "Business & WhatsApp Automation",
    price: "$800 – $3,500",
    timeline: "1–3 weeks",
    blurb:
      "n8n and API workflows, official WhatsApp Cloud API flows, CRM sync and lead management.",
  },
};

function countWords(text?: string): number {
  if (!text) return 0;
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function articleWordCount(post: NonNullable<ReturnType<typeof getBlogPostBySlug>>): number {
  let words = countWords(post.excerpt) + countWords(post.content.intro);
  if (post.content.quickAnswer) words += countWords(post.content.quickAnswer);
  for (const s of post.content.sections) {
    words += countWords(s.heading) + countWords(s.body);
    if (s.bullets) words += s.bullets.reduce((acc, b) => acc + countWords(b), 0);
    if (s.table) {
      words += s.table.headers.reduce((acc, h) => acc + countWords(h), 0);
      words += s.table.rows.reduce(
        (acc, row) => acc + row.reduce((r, c) => r + countWords(c), 0),
        0,
      );
    }
  }
  if (post.howTo) {
    words += countWords(post.howTo.name) + countWords(post.howTo.description);
    words += post.howTo.steps.reduce((acc, st) => acc + countWords(st.name) + countWords(st.text), 0);
  }
  words += post.content.aeoFaq.reduce(
    (acc, f) => acc + countWords(f.question) + countWords(f.answer),
    0,
  );
  words += countWords(post.content.conclusion);
  return words;
}

export const Route = createFileRoute("/blog/$slug")({
  head: ({ params }) => {
    const post = getBlogPostBySlug(params.slug);
    const title = post
      ? (post.metaTitle ?? post.title)
      : "Engineering Insights — THERUINS (THERUINS)";
    const description = post
      ? (post.metaDescription ?? post.excerpt)
      : "Read engineering insights, mobile app guides, website speed architectures, and automation blueprints from THERUINS (theruins.in).";
    const keywords = post
      ? `${post.keywords.join(", ")}, THERUINS, The Ruins AI, theruins.in, custom websites, app development, performance ads, business automation`
      : "THERUINS, THERUINS, websites, apps, performance ads, automation, engineering";

    const head = buildPageHead({
      title,
      description,
      keywords,
      path: `/blog/${params.slug}`,
      type: "article",
      imageAlt: post ? `${post.title} — THERUINS` : undefined,
      publishedTime: post?.date,
      modifiedTime: post?.updated ?? post?.date,
    });

    return {
      ...head,
      meta: [
        ...head.meta,
        { name: "author", content: post?.author ?? "THERUINS Engineering Group" },
        { name: "publisher", content: "THERUINS" },
      ],
    };
  },
  component: BlogPostDetailPage,
});

function BlogPostDetailPage() {
  const { slug } = useParams({ from: "/blog/$slug" });
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return (
      <SiteChrome>
        <div className="flex min-h-[60vh] items-center justify-center px-4 pt-32">
          <div className="max-w-md text-center">
            <h1 className="text-4xl font-bold text-white">Article Not Found</h1>
            <p className="mt-2 text-xs sm:text-sm text-[var(--text-secondary)]">
              The article you're looking for doesn't exist or has been moved.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <RouterLink
                to="/blog"
                className="inline-flex items-center gap-2 rounded-xl bg-[#F5C76A] px-4 py-2.5 text-xs font-semibold text-black"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Insights
              </RouterLink>
              <RouterLink
                to="/services"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] px-4 py-2.5 text-xs font-semibold text-white"
              >
                Explore Services
              </RouterLink>
            </div>
          </div>
        </div>
      </SiteChrome>
    );
  }

  const articleUrl = `${SITE_URL}/blog/${post.slug}`;
  const modifiedDate = post.updated ?? post.date;
  const serviceCta = post.servicePath ? SERVICE_CTA[post.servicePath] : undefined;

  // Article JSON-LD Schema for SEO, AEO & GEO
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${articleUrl}#article`,
    "headline": post.title,
    "description": post.metaDescription ?? post.excerpt,
    "image": [OG_IMAGE_URL],
    "author": {
      "@type": "Organization",
      "name": post.author,
      "url": `${SITE_URL}/`,
      "logo": {
        "@type": "ImageObject",
        "url": LOGO_URL,
        "width": 512,
        "height": 512,
      },
    },
    "publisher": {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      "name": "THERUINS",
      "legalName": "THERUINS Software Studio",
      "url": `${SITE_URL}/`,
      "logo": {
        "@type": "ImageObject",
        "url": LOGO_URL,
        "width": 512,
        "height": 512,
      },
    },
    "datePublished": post.date,
    "dateModified": modifiedDate,
    "inLanguage": "en",
    "articleSection": post.category,
    "wordCount": articleWordCount(post),
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    "isPartOf": {
      "@type": "Blog",
      "@id": `${SITE_URL}/blog#blog`,
      "name": "THERUINS — Engineering Insights",
      "url": `${SITE_URL}/blog`,
    },
    "about": { "@id": `${SITE_URL}/#organization` },
    "keywords": post.keywords.join(", "),
    "speakable": {
      "@type": "SpeakableSpecification",
      "cssSelector": ["h1", ".aeo-direct-answer", ".aeo-quick-answer"],
    },
  };

  const breadcrumbJsonLd = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Insights & Blog", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ]);

  const faqJsonLd = buildFaqSchema(post.content.aeoFaq, `/blog/${post.slug}`);

  const howToJsonLd = post.howTo
    ? buildHowToSchema({
        name: post.howTo.name,
        description: post.howTo.description,
        path: `/blog/${post.slug}`,
        totalTime: post.howTo.totalTime,
        steps: post.howTo.steps,
        estimatedCost: post.howTo.estimatedCost,
        datePublished: post.date,
        dateModified: modifiedDate,
      })
    : null;

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug)
    .map((p) => ({
      post: p,
      score:
        (p.category === post.category ? 3 : 0) +
        p.keywords.filter((k) => post.keywords.includes(k)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((r) => r.post);

  return (
    <SiteChrome>
      {/* Dynamic JSON-LD structured data for search engines & LLMs */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {howToJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }}
        />
      )}

      <article className="relative pt-32 pb-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-6">
          <PageBreadcrumb
            items={[
              { label: "Home", to: "/" },
              { label: "Insights", to: "/blog" },
              { label: post.title },
            ]}
          />
          {/* Back button */}
          <RouterLink
            to="/blog"
            className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text-muted)] hover:text-[#F5C76A] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Insights
          </RouterLink>

          {/* Article Header */}
          <header className="mt-6 border-b border-[var(--border-subtle)] pb-8">
            <div className="flex items-center gap-2 text-xs font-mono text-[#F5C76A]">
              <span>{post.category}</span>
              <span>•</span>
              <span>THERUINS Engineering</span>
            </div>
            <h1 className="mt-3 font-display text-2xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-white">
              {post.title}
            </h1>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
              {post.excerpt}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-[var(--text-muted)]">
              <span className="flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-[#F5C76A]" />
                {post.author}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#F5C76A]" />
                <time dateTime={post.date}>{post.date}</time>
              </span>
              {post.updated && post.updated !== post.date && (
                <>
                  <span>•</span>
                  <span className="flex items-center gap-1.5">
                    <RefreshCw className="h-3.5 w-3.5 text-[#F5C76A]" />
                    <span>
                      Updated <time dateTime={post.updated}>{post.updated}</time>
                    </span>
                  </span>
                </>
              )}
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#F5C76A]" />
                {post.readTime}
              </span>
            </div>
          </header>

          {/* Article Main Body */}
          <div className="mt-8 space-y-8 text-xs sm:text-base leading-relaxed text-[var(--text-primary)]">
            {/* Direct Answer — optimized for AI Overviews, answer engines & voice */}
            {post.content.quickAnswer && (
              <div className="aeo-quick-answer rounded-2xl border border-[rgba(245,199,106,0.35)] bg-[radial-gradient(ellipse_at_top_left,rgba(245,199,106,0.12),rgba(15,18,24,0.9))] p-5 sm:p-6">
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#F5C76A]">
                  <Zap className="h-3.5 w-3.5" />
                  <span>Quick Answer</span>
                </div>
                <p className="aeo-direct-answer mt-2 text-sm sm:text-base leading-relaxed text-white font-medium">
                  {post.content.quickAnswer}
                </p>
              </div>
            )}

            <p className="text-sm sm:text-lg leading-relaxed text-white font-medium">
              {post.content.intro}
            </p>

            {/* SXO Table of Contents */}
            <nav
              aria-label="Article contents"
              className="rounded-xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.65)] p-4 sm:p-5"
            >
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#F5C76A]">
                <List className="h-3.5 w-3.5" />
                <span>In This Engineering Guide</span>
              </div>
              <ul className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2 text-xs">
                {post.howTo && (
                  <li>
                    <a
                      href="#how-to-steps"
                      className="text-[#F5C76A] font-medium hover:underline transition-colors"
                    >
                      Step-by-step playbook ({post.howTo.steps.length} steps)
                    </a>
                  </li>
                )}
                {post.content.sections.map((s, idx) => (
                  <li key={idx}>
                    <a
                      href={`#section-${idx + 1}`}
                      className="text-[var(--text-secondary)] hover:text-[#F5C76A] transition-colors"
                    >
                      {idx + 1}. {s.heading}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#aeo-faq"
                    className="text-[#F5C76A]/90 hover:text-[#F5C76A] transition-colors"
                  >
                    Direct Answers & AEO FAQ →
                  </a>
                </li>
              </ul>
            </nav>

            {/* Step-by-step playbook (visible counterpart to HowTo schema) */}
            {post.howTo && (
              <section
                id="how-to-steps"
                className="scroll-mt-28 rounded-2xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.65)] p-5 sm:p-8"
              >
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#F5C76A]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Step-by-Step Playbook</span>
                </div>
                <h2 className="mt-2 font-display text-xl sm:text-2xl font-semibold text-white">
                  {post.howTo.name}
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-[var(--text-secondary)]">
                  {post.howTo.description}
                </p>
                <ol className="mt-6 space-y-5">
                  {post.howTo.steps.map((step, idx) => (
                    <li
                      key={idx}
                      id={`step-${idx + 1}`}
                      className="scroll-mt-28 flex gap-4"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[rgba(245,199,106,0.35)] bg-[rgba(245,199,106,0.1)] font-mono text-xs font-bold text-[#F5C76A]">
                        {idx + 1}
                      </span>
                      <div>
                        <h3 className="font-display text-sm sm:text-base font-semibold text-white">
                          {step.name}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                          {step.text}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {post.content.sections.map((section, i) => (
              <section
                id={`section-${i + 1}`}
                key={i}
                className="scroll-mt-28 space-y-4 pt-4 border-t border-[rgba(255,255,255,0.05)]"
              >
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-white">
                  {section.heading}
                </h2>
                {section.body && (
                  <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                    {section.body}
                  </p>
                )}
                {section.table && (
                  <div className="overflow-x-auto rounded-xl border border-[var(--border-subtle)]">
                    <table className="w-full min-w-[560px] border-collapse text-left text-xs sm:text-sm">
                      <thead className="bg-[rgba(245,199,106,0.08)]">
                        <tr>
                          {section.table.headers.map((header) => (
                            <th
                              key={header}
                              scope="col"
                              className="px-3.5 py-3 font-mono text-[11px] uppercase tracking-wider text-[#F5C76A]"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row, rIdx) => (
                          <tr
                            key={rIdx}
                            className="border-t border-[var(--border-subtle)] align-top"
                          >
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-3.5 py-3 text-xs sm:text-sm leading-relaxed ${
                                  cIdx === 0
                                    ? "font-medium text-white"
                                    : "text-[var(--text-secondary)]"
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {section.bullets && (
                  <ul className="mt-3 space-y-2 pl-2">
                    {section.bullets.map((b, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-secondary)]">
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#F5C76A]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* AEO / Answer Engine Q&A Block */}
            <div
              id="aeo-faq"
              className="scroll-mt-28 mt-12 rounded-2xl border border-[rgba(245,199,106,0.3)] bg-[radial-gradient(ellipse_at_top,rgba(245,199,106,0.08),rgba(15,18,24,0.9))] p-6 sm:p-8"
            >
              <div className="flex items-center gap-2 text-xs font-mono text-[#F5C76A]">
                <HelpCircle className="h-4 w-4" />
                <span>Answer Engine Optimization (AEO) · Direct Key Answers</span>
              </div>
              <h3 className="mt-2 font-display text-lg sm:text-xl font-semibold text-white">
                Key Answers & Expert Takeaways
              </h3>

              <div className="mt-6 space-y-6">
                {post.content.aeoFaq.map((faq, idx) => (
                  <div key={idx} className="rounded-xl border border-[var(--border-subtle)] bg-[rgba(20,24,32,0.8)] p-5">
                    <h4 className="font-semibold text-sm sm:text-base text-white">Q: {faq.question}</h4>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Conclusion */}
            <div className="mt-8 pt-6 border-t border-[var(--border-subtle)]">
              <h3 className="font-display text-lg font-semibold text-white">Summary & Recommendation</h3>
              <p className="mt-2 text-sm sm:text-base text-[var(--text-secondary)]">
                {post.content.conclusion}
              </p>
            </div>
          </div>

          {/* Pillar service callout — contextual internal link + conversion path */}
          {post.servicePath && serviceCta && (
            <div className="mt-12 rounded-2xl border border-[rgba(245,199,106,0.3)] bg-[rgba(15,18,24,0.85)] p-6 sm:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="max-w-xl">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#F5C76A]">
                    Want this done for you?
                  </div>
                  <h3 className="mt-2 font-display text-xl sm:text-2xl font-semibold text-white">
                    {serviceCta.label}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                    {serviceCta.blurb}
                  </p>
                </div>
                <div className="shrink-0 sm:text-right">
                  <div className="font-mono text-lg font-bold text-[#F5C76A]">
                    {serviceCta.price}
                  </div>
                  <div className="mt-0.5 text-xs text-[var(--text-muted)]">
                    {serviceCta.timeline} delivery
                  </div>
                  <RouterLink
                    to={post.servicePath}
                    className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#F5C76A] px-4 py-2.5 text-xs font-semibold text-black transition-all hover:bg-[#e0b255]"
                  >
                    View Service & Pricing
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </RouterLink>
                </div>
              </div>
            </div>
          )}

          {/* Related Guides */}
          <div className="mt-12">
            <h3 className="font-display text-lg font-semibold text-white">
              Related Engineering Guides
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {relatedPosts.map((rel) => (
                <RouterLink
                  key={rel.slug}
                  to="/blog/$slug"
                  params={{ slug: rel.slug }}
                  className="group flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.7)] p-4 transition-colors hover:border-[#F5C76A]/50"
                >
                  <div>
                    <div className="text-[10px] font-mono text-[#F5C76A]">{rel.category}</div>
                    <div className="mt-1.5 text-xs font-semibold text-white group-hover:text-[#F5C76A] transition-colors line-clamp-2">
                      {rel.title}
                    </div>
                  </div>
                  <div className="mt-3 inline-flex items-center gap-1 text-[11px] font-mono text-[var(--text-muted)] group-hover:text-[#F5C76A]">
                    <span>Read guide</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </div>
                </RouterLink>
              ))}
            </div>
          </div>

          {/* Footer CTA */}
          <div className="mt-16 rounded-2xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.8)] p-6 sm:p-10 text-center">
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
              Need a Website, App, Performance Ads or Automation Built?
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-[var(--text-secondary)]">
              THERUINS (theruins.in) builds custom websites, mobile and web apps, performance ads and business automation for clients in India and internationally.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <RouterLink
                to="/services"
                className="inline-flex items-center gap-2 rounded-xl bg-[#F5C76A] px-5 py-3 text-xs font-semibold text-black transition-all hover:bg-[#e0b255] hover:scale-105"
              >
                Explore Services & Pricing
              </RouterLink>
              <RouterLink
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[rgba(255,255,255,0.05)] px-5 py-3 text-xs font-semibold text-white transition-all hover:bg-[rgba(255,255,255,0.1)]"
              >
                Contact THERUINS
              </RouterLink>
            </div>
          </div>
        </div>
      </article>
    </SiteChrome>
  );
}
