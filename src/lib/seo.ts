export const SITE_URL = "https://theruins.in";
export const OG_IMAGE_URL = `${SITE_URL}/og-image.svg`;

export const STUDIO_INFO = {
  name: "The Ruins AI",
  shortName: "THERUINS",
  legalName: "The Ruins AI Software Studio",
  email: "hello@theruins.in",
  telephone: "+919003863723",
  displayPhone: "+91 90038 63723",
  whatsappNumber: "919003863723",
  url: `${SITE_URL}/`,
  ogImage: OG_IMAGE_URL,
} as const;

export type PageHeadOptions = {
  title: string;
  description: string;
  keywords: string;
  path: string;
  type?: "website" | "article";
  imageAlt?: string;
};

export function canonicalUrl(path: string): string {
  if (!path || path === "/") return `${SITE_URL}/`;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized.replace(/\/+$/, "")}`;
}

export function buildPageHead({
  title,
  description,
  keywords,
  path,
  type = "website",
  imageAlt,
}: PageHeadOptions) {
  const url = canonicalUrl(path);
  const alt = imageAlt ?? `${title} | ${STUDIO_INFO.name}`;

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "keywords", content: keywords },
      {
        name: "robots",
        content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      { property: "og:site_name", content: `${STUDIO_INFO.name} (${STUDIO_INFO.shortName})` },
      { property: "og:locale", content: "en_US" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: url },
      { property: "og:image", content: OG_IMAGE_URL },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: alt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@theruins" },
      { name: "twitter:creator", content: "@theruins" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: OG_IMAGE_URL },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export function buildBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function buildFaqSchema(
  faqs: Array<{ question: string; answer: string }>,
  path = "/",
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${canonicalUrl(path)}#faq`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildServiceSchema({
  name,
  serviceType,
  description,
  path,
  priceLow,
  priceHigh,
  deliveryWindow,
  features,
  areaServed = ["Worldwide", "United States", "United Kingdom", "United Arab Emirates", "India"],
}: {
  name: string;
  serviceType: string;
  description: string;
  path: string;
  priceLow: string;
  priceHigh: string;
  deliveryWindow: string;
  features: string[];
  areaServed?: string[];
}) {
  const url = canonicalUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    serviceType,
    description,
    url,
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
    areaServed,
    termsOfService: `${SITE_URL}/process`,
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: "USD",
      priceSpecification: {
        "@type": "PriceSpecification",
        minPrice: priceLow,
        maxPrice: priceHigh,
        priceCurrency: "USD",
      },
      description: `${deliveryWindow} delivery sprint with 100% client IP ownership`,
      availability: "https://schema.org/InStock",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${name} Deliverables`,
      itemListElement: features.map((f) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: f,
        },
      })),
    },
  };
}

export function buildWebPageSchema({
  title,
  description,
  path,
  speakableSelectors = ["h1", ".aeo-direct-answer"],
}: {
  title: string;
  description: string;
  path: string;
  speakableSelectors?: string[];
}) {
  const url = canonicalUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: speakableSelectors,
    },
  };
}
