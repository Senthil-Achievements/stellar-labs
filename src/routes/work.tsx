import { createFileRoute } from "@tanstack/react-router";
import { SiteChrome, Work, Testimonials } from "@/components/Portfolio";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      {
        title: "Featured Apps, Websites & AI Case Studies — The Ruins AI (THERUINS)",
      },
      {
        name: "description",
        content:
          "Explore shipped digital products, custom AI mobile apps, web platforms, and automated systems by The Ruins AI: BloodLink, MeetingStack, ResumeScan, Faculty Mark Register, and Vastra & Co.",
      },
      {
        name: "keywords",
        content:
          "The Ruins AI work, THERUINS portfolio, AI software case studies, shipped Flutter apps, custom web platforms, BloodLink, MeetingStack, ResumeScan",
      },
      {
        property: "og:title",
        content: "Featured Apps, Websites & AI Case Studies — The Ruins AI",
      },
      {
        property: "og:description",
        content:
          "Featured case studies: BloodLink, MeetingStack, ResumeScan, Faculty Mark Register, Vastra & Co. Shipped by The Ruins AI (theruins.in).",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://theruins.in/work" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Featured Apps, Websites & AI Case Studies — The Ruins AI",
      },
      {
        name: "twitter:description",
        content:
          "Featured case studies: BloodLink, MeetingStack, ResumeScan, Faculty Mark Register, Vastra & Co. Shipped by The Ruins AI (theruins.in).",
      },
    ],
    links: [{ rel: "canonical", href: "https://theruins.in/work" }],
  }),
  component: WorkPage,
});

function WorkPage() {
  return (
    <SiteChrome>
      <div className="pt-32">
        <Work />
        <Testimonials />
      </div>
    </SiteChrome>
  );
}
