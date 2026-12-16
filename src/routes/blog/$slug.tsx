import { createFileRoute, Link as RouterLink, useParams } from "@tanstack/react-router";
import { SiteChrome } from "@/components/Portfolio";
import { PageBreadcrumb } from "@/components/GrowthBlocks";
import { buildPageHead } from "@/lib/seo";
import { getBlogPostBySlug, BLOG_POSTS } from "@/data/blog-posts";
import { ArrowLeft, ArrowUpRight, Clock, Calendar, User, CheckCircle2, HelpCircle, List } from "lucide-react";

export const Route = createFileRoute("/blog/$slug")({
  head: ({ params }) => {
    const post = getBlogPostBySlug(params.slug);
    const title = post ? `${post.title} — The Ruins AI (THERUINS)` : "Article — The Ruins AI";
    const description = post
      ? post.excerpt
      : "Read engineering insights, mobile app guides, website speed architectures, and automation blueprints from The Ruins AI (theruins.in).";
    const keywords = post
      ? `${post.keywords.join(", ")}, The Ruins AI, The Ruins, THERUINS, theruins.in, AI apps, custom AI websites, AI ads, intelligent automations`
      : "The Ruins AI, THERUINS, AI apps, custom websites, AI ads, automation, engineering";

    const head = buildPageHead({
      title,
      description,
      keywords,
      path: `/blog/${params.slug}`,
      type: "article",
    });

    return {
      ...head,
      meta: [
        ...head.meta,
        { name: "author", content: post?.author ?? "The Ruins AI Engineering Group" },
        { name: "publisher", content: "The Ruins AI" },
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
            <div className="mt-6">
              <RouterLink
                to="/blog"
                className="inline-flex items-center gap-2 rounded-xl bg-[#F5C76A] px-4 py-2.5 text-xs font-semibold text-black"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Insights
              </RouterLink>
            </div>
          </div>
        </div>
      </SiteChrome>
    );
  }

  // Article JSON-LD Schema for AEO & GEO
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "description": post.excerpt,
    "image": "https://theruins.in/og-image.svg",
    "author": {
      "@type": "Organization",
      "name": post.author,
      "url": "https://theruins.in/",
    },
    "publisher": {
      "@type": "Organization",
      "name": "The Ruins AI",
      "legalName": "The Ruins AI Software Studio",
      "url": "https://theruins.in/",
      "logo": {
        "@type": "ImageObject",
        "url": "https://theruins.in/favicon.ico",
      },
    },
    "datePublished": post.date,
    "dateModified": "2026-12-07",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://theruins.in/blog/${post.slug}`,
    },
    "keywords": post.keywords.join(", "),
  };

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug)
    .sort((a, b) => (a.category === post.category ? -1 : b.category === post.category ? 1 : 0))
    .slice(0, 3);

  // Breadcrumb Schema
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://theruins.in/",
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Insights & Blog",
        "item": "https://theruins.in/blog",
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": post.title,
        "item": `https://theruins.in/blog/${post.slug}`,
      },
    ],
  };

  // FAQPage Schema for Answer Engine Optimization (AEO)
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": post.content.aeoFaq.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  };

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
              <span>The Ruins AI Engineering</span>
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
                {post.date}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#F5C76A]" />
                {post.readTime}
              </span>
            </div>
          </header>

          {/* Article Main Body */}
          <div className="mt-8 space-y-8 text-xs sm:text-base leading-relaxed text-[var(--text-primary)]">
            <p className="aeo-direct-answer text-sm sm:text-lg leading-relaxed text-white font-medium">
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

            {post.content.sections.map((section, i) => (
              <section
                id={`section-${i + 1}`}
                key={i}
                className="scroll-mt-28 space-y-4 pt-4 border-t border-[rgba(255,255,255,0.05)]"
              >
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-white">
                  {section.heading}
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                  {section.body}
                </p>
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
              Want Custom AI Apps, Websites, Ads, or Automations Built?
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-[var(--text-secondary)]">
              The Ruins AI (theruins.in) engineers production-grade mobile apps, high-performance web platforms, and automated operations pipelines.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <RouterLink
                to="/services"
                className="inline-flex items-center gap-2 rounded-xl bg-[#F5C76A] px-5 py-3 text-xs font-semibold text-black transition-all hover:bg-[#e0b255] hover:scale-105"
              >
                Explore 4 Core Pillars & Pricing
              </RouterLink>
              <RouterLink
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[rgba(255,255,255,0.05)] px-5 py-3 text-xs font-semibold text-white transition-all hover:bg-[rgba(255,255,255,0.1)]"
              >
                Contact Engineering Team
              </RouterLink>
            </div>
          </div>
        </div>
      </article>
    </SiteChrome>
  );
}
