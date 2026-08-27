import { createFileRoute } from "@tanstack/react-router";
import { SiteChrome, FinalCta, FaqSection } from "@/components/Portfolio";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      {
        title: "Contact The Ruins AI — Book Strategy Call for Apps, Websites, Ads & Automations",
      },
      {
        name: "description",
        content:
          "Ready to build your next market advantage? Contact The Ruins AI at hello@theruins.in, call +91 90038 63723, or book a 30-minute strategy call with our engineering team.",
      },
      {
        name: "keywords",
        content:
          "contact The Ruins AI, hire AI software studio, book strategy call, contact hello@theruins.in, hire Flutter mobile developers, custom AI website agency, AI ads consultation",
      },
      {
        property: "og:title",
        content: "Contact The Ruins AI (THERUINS) — Book Discovery Call",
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
      <div className="pt-32">
        <FinalCta />
        <FaqSection />
      </div>
    </SiteChrome>
  );
}
