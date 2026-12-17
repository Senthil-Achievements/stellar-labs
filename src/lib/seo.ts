export const SITE_URL = "https://theruins.in";
export const OG_IMAGE_URL = `${SITE_URL}/og-image.png`;
export const OG_IMAGE_WIDTH = "1200";
export const OG_IMAGE_HEIGHT = "630";
export const OG_IMAGE_TYPE = "image/png";
export const LOGO_URL = `${SITE_URL}/brand/theruins-logo-512.png`;
export const RSS_FEED_URL = `${SITE_URL}/feed.xml`;

export const STUDIO_INFO = {
  name: "THERUINS",
  shortName: "THERUINS",
  legalName: "THERUINS",
  alternateName: "The Ruins AI",
  tagline: "Custom Websites, Apps, Performance Ads & Business Automation",
  locality: "Coimbatore",
  region: "Tamil Nadu",
  country: "India",
  email: "senthiln386@gmail.com",
  telephone: "+919003863723",
  displayPhone: "+91 9003863723",
  whatsappNumber: "919003863723",
  url: `${SITE_URL}/`,
  ogImage: OG_IMAGE_URL,
  logo: LOGO_URL,
  rss: RSS_FEED_URL,
} as const;

export type PageHeadOptions = {
  title: string;
  description: string;
  keywords: string;
  path: string;
  type?: "website" | "article";
  imageAlt?: string;
  publishedTime?: string;
  modifiedTime?: string;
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
  publishedTime,
  modifiedTime,
}: PageHeadOptions) {
  const url = canonicalUrl(path);
  const alt = imageAlt ?? `${title} | ${STUDIO_INFO.name}`;

  const articleMeta =
    type === "article"
      ? [
          ...(publishedTime
            ? [{ property: "article:published_time", content: publishedTime }]
            : []),
          ...(modifiedTime
            ? [{ property: "article:modified_time", content: modifiedTime }]
            : []),
          { property: "article:publisher", content: `${SITE_URL}/` },
        ]
      : [];

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "keywords", content: keywords },
      {
        name: "robots",
        content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      { property: "og:site_name", content: `${STUDIO_INFO.name} — ${STUDIO_INFO.tagline}` },
      { property: "og:locale", content: "en_US" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: url },
      { property: "og:image", content: OG_IMAGE_URL },
      { property: "og:image:secure_url", content: OG_IMAGE_URL },
      { property: "og:image:type", content: OG_IMAGE_TYPE },
      { property: "og:image:width", content: OG_IMAGE_WIDTH },
      { property: "og:image:height", content: OG_IMAGE_HEIGHT },
      { property: "og:image:alt", content: alt },
      ...articleMeta,
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: OG_IMAGE_URL },
      { name: "twitter:image:alt", content: alt },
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
    inLanguage: "en",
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
  areaServed = [
    "Coimbatore",
    "Erode",
    "Gobichettipalayam",
    "Tamil Nadu",
    "India",
    "Worldwide",
    "United States",
    "United Kingdom",
    "United Arab Emirates",
  ],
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
        minPrice: Number(priceLow),
        maxPrice: Number(priceHigh),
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
  type = "WebPage",
  speakableSelectors = ["h1", ".aeo-direct-answer"],
}: {
  title: string;
  description: string;
  path: string;
  type?:
    | "WebPage"
    | "AboutPage"
    | "ContactPage"
    | "CollectionPage"
    | "ItemPage"
    | "FAQPage";
  speakableSelectors?: string[];
}) {
  const url = canonicalUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: "en",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: speakableSelectors,
    },
  };
}

export function buildHowToSchema({
  name,
  description,
  path,
  totalTime,
  steps,
  estimatedCost,
  datePublished,
  dateModified,
}: {
  name: string;
  description: string;
  path: string;
  totalTime: string;
  steps: Array<{ name: string; text: string }>;
  estimatedCost?: string;
  datePublished?: string;
  dateModified?: string;
}) {
  const url = canonicalUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "@id": `${url}#howto`,
    name,
    description,
    url,
    inLanguage: "en",
    totalTime,
    ...(estimatedCost
      ? {
          estimatedCost: {
            "@type": "MonetaryAmount",
            currency: "USD",
            value: estimatedCost,
          },
        }
      : {}),
    ...(datePublished ? { datePublished } : {}),
    ...(dateModified ? { dateModified } : {}),
    step: steps.map((step, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: step.name,
      text: step.text,
      url: `${url}#step-${idx + 1}`,
    })),
  };
}

export function buildItemListSchema({
  name,
  description,
  path,
  items,
}: {
  name: string;
  description: string;
  path: string;
  items: Array<{ name: string; url: string; description?: string }>;
}) {
  const url = canonicalUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${url}#itemlist`,
    name,
    description,
    url,
    inLanguage: "en",
    numberOfItems: items.length,
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      url: item.url,
      ...(item.description ? { description: item.description } : {}),
    })),
  };
}
