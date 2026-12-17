import { createFileRoute, Link as RouterLink, useNavigate } from "@tanstack/react-router";
import { SiteChrome, SectionLabel, FadeUp, MagneticButton } from "@/components/Portfolio";
import { PageBreadcrumb } from "@/components/GrowthBlocks";
import { buildBreadcrumbSchema, buildFaqSchema, buildItemListSchema, buildPageHead } from "@/lib/seo";
import { BLOG_POSTS } from "@/data/blog-posts";
import { ArrowUpRight, BookOpen, Clock, Calendar, Search, Sparkles } from "lucide-react";

const BLOG_HUB_TITLE = "The Ruins AI Blog — Build Websites, Apps, Ads & Automations";
const BLOG_HUB_DESC =
  "Step-by-step guides from The Ruins AI on how to build websites, apps, AI ads, and business automations — with pricing, tools, and architecture.";

const BLOG_CATEGORIES = [
  "All",
  "The Ruins AI & Engineering",
  "Mobile App Development",
  "Web Development",
  "AI Ads & Growth",
  "AI & Automation",
  "Hiring Tech & SaaS",
  "Small Business & Growth",
];

const BLOG_HUB_FAQS = [
  {
    question: "What is The Ruins AI website?",
    answer:
      "The official website is https://theruins.in/. The Ruins AI is an engineering studio building custom AI mobile apps, websites, AI ad systems, and enterprise workflow automations.",
  },
  {
    question: "What are the 4 core pillars of The Ruins AI?",
    answer:
      "The four pillars are (1) Custom AI Mobile & Web Apps, (2) High-Performance AI Websites, (3) Automated AI Ads & Growth Funnels, and (4) Intelligent Workflow Automations & Autonomous 24/7 AI Agents.",
  },
  {
    question: "How much does it cost to build a small business website?",
    answer:
      "Under-$500 freelance sites use slow templates with hidden fees. The Ruins AI delivers custom production-ready React & Next.js platforms from $1,500 to $4,500 with sub-second speeds, built-in SEO/AEO, and 100% code ownership.",
  },
  {
    question: "Can AI really build a website or web app from scratch?",
    answer:
      "AI builders generate simple static mockups, but fail at production databases, authentication, and state management. The Ruins AI pairs AI acceleration with senior software engineers to ship production-grade software you own completely.",
  },
  {
    question: "Can you actually hire an autonomous AI agent in 2026?",
    answer:
      "Yes. The Ruins AI builds 24/7 autonomous agents that qualify incoming leads, schedule appointments into calendars, triage 80%+ of customer support tickets, and score job applicant resumes for a 10x ROI.",
  },
  {
    question: "How can businesses automate WhatsApp without getting banned?",
    answer:
      "Never use unauthorized browser scrapers. The Ruins AI configures official Meta Cloud API pipelines with n8n and CRM integrations, enabling 24/7 customer support, bookings, and alerts with 100% compliance.",
  },
  {
    question: "How do I build a website, automation, or ad campaign in 2026?",
    answer:
      "Start with our step-by-step guides: How to Build a Website in 2026, How to Build Business Automation with n8n and AI agents, How to Build an AI Ad Campaign on Meta and Google, and How to Build an AI Mobile App. Each guide includes costs, tools, and a launch checklist.",
  },
  {
    question: "How much does business automation cost in 2026?",
    answer:
      "DIY no-code tools cost $20–$100 per month. Freelancers charge $500–$2,000 per workflow. The Ruins AI builds production automation sprints — n8n workflows, AI agents, WhatsApp Cloud API, and ATS screening — from $800 to $3,500 in 1–3 weeks.",
  },
  {
    question: "How much do AI ads cost to set up and run in 2026?",
    answer:
      "Plan on $500–$2,000 per month in ad spend for a focused campaign. Setup is DIY, freelancer ($500–$1,500), or a complete AI ad system from The Ruins AI for $1,200–$3,000 one-time, delivered in 7–10 days with 50+ copy and creative angles.",
  },
];

export const Route = createFileRoute("/blog/")({
  validateSearch: (search: Record<string, unknown>): { q?: string; category?: string } => ({
    q: typeof search.q === "string" && search.q.length > 0 ? search.q : undefined,
    category:
      typeof search.category === "string" && BLOG_CATEGORIES.includes(search.category)
        ? search.category
        : undefined,
  }),
  head: () =>
    buildPageHead({
      title: BLOG_HUB_TITLE,
      description: BLOG_HUB_DESC,
      keywords:
        "The Ruins AI blog, how to build a website, how to build business automation, how to build ads, how to build an app, AI apps development guides, custom AI websites, AI ads automation, enterprise automations, Flutter engineering, Meta recruitment ads, ATS screening AI, theruins.in insights",
      path: "/blog",
    }),
  component: BlogHubPage,
});

function BlogHubPage() {
  const { q: query = "", category: selectedCategory = "All" } = Route.useSearch();
  const navigate = useNavigate({ from: "/blog/" });
  const categories = BLOG_CATEGORIES;

  const setQuery = (nextQ: string) => {
    navigate({
      search: (prev) => ({ ...prev, q: nextQ }),
      replace: true,
    });
  };

  const setSelectedCategory = (nextCat: string) => {
    navigate({
      search: (prev) => ({ ...prev, category: nextCat }),
      replace: true,
    });
  };

  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    const lowerQ = query.trim().toLowerCase();
    const matchesQuery =
      !lowerQ ||
      post.title.toLowerCase().includes(lowerQ) ||
      post.excerpt.toLowerCase().includes(lowerQ) ||
      post.keywords.some((k) => k.toLowerCase().includes(lowerQ));
    return matchesCategory && matchesQuery;
  }).sort((a, b) => b.date.localeCompare(a.date));

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": "https://theruins.in/blog#blog",
    name: BLOG_HUB_TITLE,
    description: BLOG_HUB_DESC,
    url: "https://theruins.in/blog",
    inLanguage: "en",
    publisher: { "@id": "https://theruins.in/#organization" },
    blogPost: BLOG_POSTS.map((p) => ({
      "@type": "BlogPosting",
      headline: p.metaTitle ?? p.title,
      url: `https://theruins.in/blog/${p.slug}`,
      datePublished: p.date,
      dateModified: p.updated ?? p.date,
      articleSection: p.category,
      description: p.metaDescription ?? p.excerpt,
    })),
  };
  const itemListSchema = buildItemListSchema({
    name: "The Ruins AI — Engineering Guides & How-to Articles",
    description: BLOG_HUB_DESC,
    path: "/blog",
    items: BLOG_POSTS.map((p) => ({
      name: p.title,
      url: `https://theruins.in/blog/${p.slug}`,
      description: p.metaDescription ?? p.excerpt,
    })),
  });
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Insights & Blog", path: "/blog" },
  ]);
  const faqSchema = buildFaqSchema(BLOG_HUB_FAQS, "/blog");

  return (
    <SiteChrome>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="relative pt-32 pb-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <PageBreadcrumb items={[{ label: "Home", to: "/" }, { label: "Insights & Blog" }]} />
          {/* Header */}
          <div className="max-w-3xl">
            <FadeUp>
              <SectionLabel>The Ruins AI Insights & Knowledge Hub</SectionLabel>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h1 className="mt-4 sm:mt-6 font-display text-3xl sm:text-5xl font-semibold leading-[1.08] text-white">
                Engineering <span className="text-gradient-accent">Insights</span>: Apps, Websites, Ads & Automations.
              </h1>
            </FadeUp>
            <FadeUp delay={0.15}>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                Authoritative research, step-by-step technical guides, and architectural blueprints from the engineering team at <strong className="text-white">The Ruins AI (<a href="https://theruins.in/" className="text-[#F5C76A] underline">theruins.in</a>)</strong>.
              </p>
            </FadeUp>
          </div>

          {/* Search and Filters */}
          <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-6">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]" />
              <input
                type="text"
                placeholder="Search articles, topics, or keywords (e.g. Flutter, Ads, Next.js, n8n)..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.6)] pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder-[var(--text-muted)] outline-none transition-colors focus:border-[#F5C76A]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto pb-2 sm:pb-0">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${selectedCategory === cat
                      ? "bg-[#F5C76A] text-black shadow-sm"
                      : "bg-[rgba(255,255,255,0.05)] text-[var(--text-secondary)] hover:bg-[rgba(255,255,255,0.1)] hover:text-white"
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Featured Article Banner */}
          {BLOG_POSTS[0] && selectedCategory === "All" && !query && (
            <FadeUp delay={0.2} className="mt-10">
              <div className="group relative overflow-hidden rounded-2xl border border-[rgba(245,199,106,0.25)] bg-[radial-gradient(ellipse_at_top,rgba(245,199,106,0.08),rgba(15,18,24,0.95))] p-6 sm:p-10 shadow-2xl transition-all hover:border-[rgba(245,199,106,0.5)]">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="max-w-2xl">
                    <div className="flex items-center gap-2 text-xs font-mono text-[#F5C76A]">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Pillar Overview Guide</span>
                      <span>•</span>
                      <span>{BLOG_POSTS[0].category}</span>
                    </div>
                    <h2 className="mt-3 font-display text-2xl sm:text-3xl font-semibold leading-tight text-white group-hover:text-[#F5C76A] transition-colors">
                      <RouterLink to="/blog/$slug" params={{ slug: BLOG_POSTS[0].slug }}>
                        {BLOG_POSTS[0].title}
                      </RouterLink>
                    </h2>
                    <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                      {BLOG_POSTS[0].excerpt}
                    </p>
                    <div className="mt-5 flex items-center gap-4 text-xs text-[var(--text-muted)]">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {BLOG_POSTS[0].date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {BLOG_POSTS[0].readTime}
                      </span>
                    </div>
                  </div>
                  <div className="shrink-0">
                    <RouterLink
                      to="/blog/$slug"
                      params={{ slug: BLOG_POSTS[0].slug }}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#F5C76A] px-5 py-3 text-xs font-semibold text-black transition-all hover:bg-[#e0b255] hover:scale-105"
                    >
                      Read Full Guide
                      <ArrowUpRight className="h-4 w-4" />
                    </RouterLink>
                  </div>
                </div>
              </div>
            </FadeUp>
          )}

          {/* Grid of Articles */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post, idx) => (
              <FadeUp key={post.slug} delay={0.05 * (idx + 1)}>
                <article className="group flex h-full flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.7)] p-6 transition-all hover:border-[rgba(245,199,106,0.4)] hover:bg-[rgba(20,24,32,0.9)]">
                  <div>
                    <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                      <span className="rounded-md bg-[rgba(245,199,106,0.1)] px-2.5 py-1 text-[11px] font-mono text-[#F5C76A]">
                        {post.category}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-white group-hover:text-[#F5C76A] transition-colors">
                      <RouterLink to="/blog/$slug" params={{ slug: post.slug }}>
                        {post.title}
                      </RouterLink>
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)] line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[var(--border-subtle)] pt-4 flex items-center justify-between">
                    <span className="text-[11px] text-[var(--text-muted)]">{post.date}</span>
                    <RouterLink
                      to="/blog/$slug"
                      params={{ slug: post.slug }}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#F5C76A] group-hover:translate-x-0.5 transition-transform"
                    >
                      Read Article
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </RouterLink>
                  </div>
                </article>
              </FadeUp>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="mt-16 text-center py-12 rounded-xl border border-dashed border-[var(--border-subtle)]">
              <BookOpen className="mx-auto h-8 w-8 text-[var(--text-muted)]" />
              <p className="mt-3 text-sm text-[var(--text-secondary)]">No articles found matching "{query}".</p>
              <button
                onClick={() => {
                  setQuery("");
                  setSelectedCategory("All");
                }}
                className="mt-4 text-xs font-semibold text-[#F5C76A] underline"
              >
                Reset search & filters
              </button>
            </div>
          )}

          {/* AEO Quick FAQ Section */}
          <div className="mt-20 rounded-2xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.5)] p-6 sm:p-10">
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-white">
              The Ruins AI Direct Knowledge & AEO FAQ
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[var(--text-secondary)]">
              Direct, authoritative answers to high-intent questions on The Ruins AI, mobile apps, websites, ads, and automations.
            </p>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              {BLOG_HUB_FAQS.map((faq) => (
                <div
                  key={faq.question}
                  className="aeo-direct-answer rounded-xl border border-[var(--border-subtle)] bg-[rgba(20,24,32,0.6)] p-5"
                >
                  <h3 className="text-sm font-semibold text-white">{faq.question}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Banner */}
          <div className="mt-16 text-center">
            <h2 className="font-display text-2xl font-semibold text-white">Need Custom AI Apps, Websites, Ads, or Automations Built?</h2>
            <p className="mt-2 text-xs sm:text-sm text-[var(--text-secondary)]">
              The Ruins AI designs, engineers, and ships production software for businesses worldwide.
            </p>
            <div className="mt-6 flex justify-center">
              <MagneticButton href="mailto:senthiln386@gmail.com" primary>
                Talk to Our Engineering Team
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </SiteChrome>
  );
}
