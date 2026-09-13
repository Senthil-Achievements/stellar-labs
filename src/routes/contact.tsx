import { createFileRoute } from "@tanstack/react-router";
import { SiteChrome, FinalCta, FaqSection } from "@/components/Portfolio";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      {
        title: "Contact The Ruins AI — Book Strategy Call",
      },
      {
        name: "description",
        content:
          "Contact The Ruins AI at hello@theruins.in or book a strategy call with our engineering team to build your next market advantage.",
      },
      {
        name: "keywords",
        content:
          "contact The Ruins AI, hire AI software studio, book strategy call, contact hello@theruins.in, hire Flutter mobile developers, custom AI website agency, AI ads consultation",
      },
      {
        property: "og:title",
        content: "Contact The Ruins AI — Book Strategy Call",
      },
      {
        property: "og:description",
        content:
          "Let's discuss your next app, website, ad campaign, or automation. Book a strategy call with The Ruins AI.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://theruins.in/contact" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://theruins.in/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteChrome showGlitter={false}>
      <div className="pt-24 sm:pt-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 pt-4 sm:pt-8 pb-4 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-mono text-[#F5C76A]">
            <span>Direct Consultation</span>
          </div>
          <h1 className="mt-4 font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white">
            Contact The Ruins AI — <span className="text-gradient-accent">Book Strategy Call</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
            Connect directly with our senior engineering team to architect, estimate, and build your next digital product.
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
                Studio Headquarters & Global Client Channels
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 font-mono text-xs">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[rgba(20,24,32,0.8)] p-4">
                <div className="text-[10px] text-[var(--text-muted)] uppercase">Business Entity</div>
                <div className="mt-1 font-semibold text-white">The Ruins AI</div>
                <div className="mt-0.5 text-[11px] text-[var(--text-secondary)]">The Ruins AI Software Studio</div>
              </div>

              <div className="rounded-xl border border-[var(--border-subtle)] bg-[rgba(20,24,32,0.8)] p-4">
                <div className="text-[10px] text-[var(--text-muted)] uppercase">Physical Headquarters</div>
                <div className="mt-1 font-semibold text-[#F5C76A]">Chennai, Tamil Nadu</div>
                <div className="mt-0.5 text-[11px] text-[var(--text-secondary)]">PIN 600001 · India</div>
              </div>

              <div className="rounded-xl border border-[var(--border-subtle)] bg-[rgba(20,24,32,0.8)] p-4">
                <div className="text-[10px] text-[var(--text-muted)] uppercase">Direct Telephone</div>
                <div className="mt-1 font-semibold text-white">
                  <a href="tel:+919003863723" className="hover:text-[#F5C76A] transition-colors">
                    +91 90038 63723
                  </a>
                </div>
                <div className="mt-0.5 text-[11px] text-[var(--text-secondary)]">Voice & WhatsApp Available</div>
              </div>

              <div className="rounded-xl border border-[var(--border-subtle)] bg-[rgba(20,24,32,0.8)] p-4">
                <div className="text-[10px] text-[var(--text-muted)] uppercase">Official Email</div>
                <div className="mt-1 font-semibold text-[#F5C76A]">
                  <a href="mailto:hello@theruins.in" className="hover:underline">
                    hello@theruins.in
                  </a>
                </div>
                <div className="mt-0.5 text-[11px] text-[var(--text-secondary)]">Under 24h Response SLA</div>
              </div>
            </div>
          </div>
        </div>

        <FinalCta />
        <FaqSection />
      </div>
    </SiteChrome>
  );
}
