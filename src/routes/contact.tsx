import { createFileRoute } from "@tanstack/react-router";
import { SiteChrome, FaqSection } from "@/components/Portfolio";
import { PageBreadcrumb, ProjectBriefForm, type PillarKey } from "@/components/GrowthBlocks";
import { buildBreadcrumbSchema, buildPageHead, buildWebPageSchema } from "@/lib/seo";

const PAGE_TITLE = "Contact THERUINS — Websites, Apps, Ads & Automation";
const PAGE_DESC =
  "Tell THERUINS what you need built. Get a fixed-scope plan for a custom website, app, performance ads or WhatsApp automation within 24 hours.";

const VALID_PILLARS: PillarKey[] = ["websites", "apps", "ads", "automations"];

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): { service?: PillarKey } => {
    const raw = typeof search.service === "string" ? search.service : undefined;
    return {
      service: raw && VALID_PILLARS.includes(raw as PillarKey) ? (raw as PillarKey) : undefined,
    };
  },
  head: () =>
    buildPageHead({
      title: PAGE_TITLE,
      description: PAGE_DESC,
      keywords:
        "contact THERUINS, website development Coimbatore, app development Coimbatore, WhatsApp automation, performance ads, senthiln386@gmail.com, book strategy call",
      path: "/contact",
    }),
  component: ContactPage,
});

function ContactPage() {
  const { service = "websites" } = Route.useSearch();
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);
  const webPageSchema = buildWebPageSchema({
    title: PAGE_TITLE,
    description: PAGE_DESC,
    path: "/contact",
    type: "ContactPage",
  });

  return (
    <SiteChrome showGlitter={false}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <div className="pt-24 sm:pt-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 pt-4 sm:pt-8 pb-4 text-center">
          <div className="flex justify-center">
            <PageBreadcrumb items={[{ label: "Home", to: "/" }, { label: "Contact" }]} />
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-mono text-[#F5C76A]">
            <span>Direct Consultation</span>
          </div>
          <h1 className="mt-4 font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white">
            Contact THERUINS — <span className="text-gradient-accent">Book Strategy Call</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
            Share your requirement and get a fixed-scope proposal within 24 hours. We serve clients in Coimbatore, Erode and Gobichettipalayam in person, and remote clients across India and worldwide.
          </p>
        </div>

        {/* Verified NAP Details Card */}
        <div className="mx-auto max-w-6xl px-5 sm:px-6 my-8">
          <div className="rounded-3xl border border-[rgba(245,199,106,0.25)] bg-[rgba(15,18,24,0.85)] p-6 sm:p-10 shadow-xl">
            <div className="text-center sm:text-left">
              <span className="text-xs font-mono uppercase tracking-widest text-[#F5C76A]">
                Official NAP Ground Truth · Contact Directory
              </span>
              <h2 className="mt-2 font-display text-2xl font-semibold text-white">
                Coimbatore Studio &amp; Global Client Channels
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 font-mono text-xs">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[rgba(20,24,32,0.8)] p-4">
                <div className="text-[10px] text-[var(--text-muted)] uppercase">Business Entity</div>
                <div className="mt-1 font-semibold text-white">THERUINS</div>
                <div className="mt-0.5 text-[11px] text-[var(--text-secondary)]">Founder &amp; Director: Senthil</div>
              </div>

              <div className="rounded-xl border border-[var(--border-subtle)] bg-[rgba(20,24,32,0.8)] p-4">
                <div className="text-[10px] text-[var(--text-muted)] uppercase">Primary Location</div>
                <div className="mt-1 font-semibold text-[#F5C76A]">Coimbatore, Tamil Nadu</div>
                <div className="mt-0.5 text-[11px] text-[var(--text-secondary)]">Erode · Gobichettipalayam · Remote</div>
              </div>

              <div className="rounded-xl border border-[var(--border-subtle)] bg-[rgba(20,24,32,0.8)] p-4">
                <div className="text-[10px] text-[var(--text-muted)] uppercase">Direct Telephone</div>
                <div className="mt-1 font-semibold text-white">
                  <a href="tel:+919003863723" className="hover:text-[#F5C76A] transition-colors">
                    +91 9003863723
                  </a>
                </div>
                <div className="mt-0.5 text-[11px] text-[var(--text-secondary)]">Voice & WhatsApp Available</div>
              </div>

              <div className="rounded-xl border border-[var(--border-subtle)] bg-[rgba(20,24,32,0.8)] p-4">
                <div className="text-[10px] text-[var(--text-muted)] uppercase">Official Email</div>
                <div className="mt-1 font-semibold text-[#F5C76A]">
                  <a href="mailto:senthiln386@gmail.com" className="hover:underline">
                    senthiln386@gmail.com
                  </a>
                </div>
                <div className="mt-0.5 text-[11px] text-[var(--text-secondary)]">Under 24h Response SLA</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-6xl px-5 sm:px-6 my-8">
          <ProjectBriefForm defaultPillar={service} />
        </div>

        <FaqSection />
      </div>
    </SiteChrome>
  );
}
