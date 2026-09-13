import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        title: "The Ruins AI — AI Apps, Websites, Ads & Automations",
      },
      {
        name: "description",
        content:
          "The Ruins AI is an engineering studio building custom AI mobile apps, high-speed websites, automated ad campaigns, and enterprise automations.",
      },
      {
        name: "keywords",
        content:
          "The Ruins AI, The Ruins, The Ruins AI Website, The Ruins AI Apps, The Ruins Studio, THERUINS, theruins.in, AI apps, custom AI websites, AI ads, automated ad campaigns, intelligent automations, autonomous AI agents, Flutter mobile apps, Next.js web development, software engineering studio",
      },
      { name: "author", content: "The Ruins AI (THERUINS)" },
      { name: "publisher", content: "The Ruins AI" },
      { name: "ai-content-declaration", content: "The Ruins AI official website - Software Engineering & AI Studio" },
      { name: "entity:name", content: "The Ruins AI" },
      { name: "entity:url", content: "https://theruins.in/" },
      { name: "entity:disambiguation", content: "The Ruins AI (theruins.in) is an official AI engineering studio for Apps, Websites, Ads, and Automations." },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { name: "googlebot", content: "index, follow, max-snippet:-1, max-image-preview:large" },
      { name: "bingbot", content: "index, follow, max-snippet:-1, max-image-preview:large" },
      { name: "geo.region", content: "IN-TN" },
      { name: "geo.placename", content: "Chennai" },
      { name: "geo.position", content: "13.0827;80.2707" },
      { name: "ICBM", content: "13.0827, 80.2707" },
      { name: "theme-color", content: "#0B0D12" },
      { name: "google-site-verification", content: "eVIySESIDtP8QQjRBde9c_lMWFbBI7BP-b61db3iSOU" },
      { property: "og:site_name", content: "The Ruins AI (THERUINS)" },
      { property: "og:locale", content: "en_US" },
      {
        property: "og:title",
        content: "The Ruins AI — AI Apps, Websites, Ads & Automations",
      },
      {
        property: "og:description",
        content:
          "The Ruins AI is an engineering studio building custom AI mobile apps, high-speed websites, automated ad campaigns, and enterprise automations.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://theruins.in/" },
      { property: "og:image", content: "https://theruins.in/og-image.svg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "The Ruins AI — Custom Apps, Websites, Ads & Automations" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@theruins" },
      { name: "twitter:creator", content: "@theruins" },
      {
        name: "twitter:title",
        content: "The Ruins AI — AI Apps, Websites, Ads & Automations",
      },
      {
        name: "twitter:description",
        content:
          "The Ruins AI is an engineering studio building custom AI mobile apps, high-speed websites, automated ad campaigns, and enterprise automations.",
      },
      { name: "twitter:image", content: "https://theruins.in/og-image.svg" },
      { name: "revisit-after", content: "2 days" },
      { name: "rating", content: "general" },
      { name: "distribution", content: "global" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "canonical", href: "https://theruins.in/" },
      { rel: "service-desc", href: "/.well-known/api-catalog" },
      { rel: "alternate", type: "text/markdown", href: "/llms.txt" },
      { rel: "service-meta", href: "/.well-known/mcp/server.json" },
      { rel: "authorization-server", href: "/.well-known/oauth-authorization-server" },
      { rel: "jwks", href: "/.well-known/jwks.json" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "preload",
        as: "style",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap",
        media: "print",
        onLoad: "this.media='all'",
      },
    ],
  }),

  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://theruins.in/#organization",
        "name": "The Ruins AI",
        "legalName": "The Ruins AI Software Studio",
        "alternateName": [
          "The Ruins",
          "THERUINS",
          "The Ruins AI Website",
          "The Ruins Studio",
          "The Ruins AI Apps",
          "The Ruins AI Automations",
          "theruins.in"
        ],
        "url": "https://theruins.in/",
        "logo": "https://theruins.in/favicon.ico",
        "email": "hello@theruins.in",
        "telephone": "+919003863723",
        "sameAs": [
          "https://github.com/Senthil-Achievements",
          "https://theruins.in/"
        ],
        "description":
          "The Ruins AI (THERUINS) is the official AI software engineering studio and digital product group that builds custom AI mobile apps, high-performance websites, automated AI ad systems, and intelligent business automations.",
        "disambiguatingDescription":
          "The Ruins AI (theruins.in) is the official AI software engineering studio and digital production house specializing in custom AI mobile apps, websites, marketing/recruitment AI ads, and workflow automations. It is NOT an image generator of archaeological or fantasy ruins.",
        "knowsAbout": [
          "AI Apps Development",
          "AI Websites & Custom Web Platforms",
          "Flutter Mobile App Engineering",
          "AI Ads & Creative Funnels",
          "Meta & Facebook Ads Automation",
          "Intelligent Workflow Automations",
          "Autonomous 24/7 AI Agents",
          "ATS Resume Screening Software",
          "Software Engineering",
          "Next.js & React Full-Stack Architecture"
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://theruins.in/#website",
        "url": "https://theruins.in/",
        "name": "The Ruins AI",
        "alternateName": [
          "THERUINS",
          "The Ruins",
          "The Ruins AI Website"
        ],
        "description":
          "Official website of The Ruins AI (theruins.in). Full-service AI software engineering studio specializing in custom AI mobile apps, high-performance websites, automated AI ad campaigns, and enterprise workflow automations.",
        "publisher": {
          "@id": "https://theruins.in/#organization",
        },
        "potentialAction": {
          "@type": "SearchAction",
          "target": {
            "@type": "EntryPoint",
            "urlTemplate": "https://theruins.in/blog?q={search_term_string}"
          },
          "query-input": "required name=search_term_string"
        }
      },
      {
        "@type": "ProfessionalService",
        "@id": "https://theruins.in/#service",
        "name": "The Ruins AI — Software Engineering & AI Studio",
        "legalName": "The Ruins AI Software Studio",
        "url": "https://theruins.in/",
        "priceRange": "$$$",
        "email": "hello@theruins.in",
        "telephone": "+919003863723",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Chennai Central",
          "addressLocality": "Chennai",
          "addressRegion": "Tamil Nadu",
          "postalCode": "600001",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "13.0827",
          "longitude": "80.2707"
        },
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            "opens": "09:00",
            "closes": "19:00"
          }
        ],
        "areaServed": [
          "Chennai",
          "Tamil Nadu",
          "India",
          "United States",
          "United Kingdom",
          "Canada",
          "Australia",
          "Europe",
          "United Arab Emirates",
          "Singapore",
          "Worldwide"
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "The Ruins AI 4 Core Pillars (Apps, Websites, Ads, Automations)",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Custom AI Mobile & Web Apps",
                "description":
                  "Cross-platform iOS and Android mobile apps engineered with Flutter, plus scalable SaaS web applications with integrated LLMs and vector search.",
              },
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "High-Performance AI Websites",
                "description":
                  "Conversion-focused web platforms built with React 19, Next.js, and embedded AI capabilities — zero template bloat, sub-second speed, and full SEO/GEO optimization.",
              },
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "AI Ads & Creative Growth Funnels",
                "description":
                  "Automated ad copywriting, dynamic multi-angle creative generation, and high-converting Meta and Google recruitment & marketing ad campaigns.",
              },
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Intelligent Workflow Automations & AI Agents",
                "description":
                  "Autonomous 24/7 AI agents and robust n8n/Make/Python pipelines that automate candidate screening, customer triage, and multi-system business operations.",
              },
            },
          ],
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://theruins.in/#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What is The Ruins AI website?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "The official website of The Ruins AI is https://theruins.in/. The Ruins AI (also known as THERUINS) is a premier AI software engineering startup studio that builds custom AI mobile apps, websites, AI ad systems, and enterprise automations.",
            },
          },
          {
            "@type": "Question",
            "name": "What are the 4 core services of The Ruins AI?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "The Ruins AI delivers four core engineering pillars: (1) Custom AI Apps (Flutter iOS & Android), (2) High-Performance AI Websites (Next.js & React), (3) Automated AI Ads & Creative Funnels (Meta/Google), and (4) Intelligent Workflow Automations & Autonomous AI Agents (n8n/Make/Python).",
            },
          },
          {
            "@type": "Question",
            "name": "How does The Ruins AI build custom Apps and Websites?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "The Ruins AI builds bespoke applications using React, Next.js, TypeScript, and Flutter with embedded vector search, LLM agents, and custom backend APIs without generic template bloat.",
            },
          },
          {
            "@type": "Question",
            "name": "Can The Ruins AI automate business workflows and ad campaigns?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "Yes. The Ruins AI engineers autonomous 24/7 AI agents, automated operations pipelines on n8n and Make, and high-converting AI ad creative generation systems for Meta, Facebook, and Google.",
            },
          },
          {
            "@type": "Question",
            "name": "Is The Ruins AI an image generator or art tool?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "No. The Ruins AI (theruins.in) is a full-service AI software engineering and product development studio for apps, websites, ads, and automations.",
            },
          },
          {
            "@type": "Question",
            "name": "How much does it cost to build a website for a small business or startup?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "While basic templates cost under $500 and legacy agencies charge $15,000+, The Ruins AI provides custom production-grade React & Next.js platforms from $1,500 to $4,500 with zero template bloat, sub-second speed, built-in SEO/GEO, and 100% source code ownership.",
            },
          },
          {
            "@type": "Question",
            "name": "Can AI really build a website or web app from scratch?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "AI tools can generate basic static layouts, but fail at production requirements like complex state, secure authentication, relational databases, and mobile performance. The Ruins AI pairs AI-accelerated workflows with senior software engineers to deliver production-ready applications with zero technical debt.",
            },
          },
          {
            "@type": "Question",
            "name": "Can you actually hire an autonomous AI agent to do business work?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "Yes. The Ruins AI builds autonomous 24/7 AI agents that qualify inbound leads, schedule appointments, triage customer support tickets, screen ATS candidate resumes, and sync data across CRMs, delivering a 10x ROI compared to manual labor.",
            },
          },
          {
            "@type": "Question",
            "name": "How can a business automate WhatsApp messages without getting banned?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "Businesses must use the official Meta Cloud API / WhatsApp Business Platform rather than unauthorized scraper bots. The Ruins AI configures compliant Meta Cloud API pipelines connected to n8n, Make, and CRMs for 24/7 customer support and automated booking with zero ban risk.",
            },
          },
          {
            "@type": "Question",
            "name": "Do clients own their website and code when working with The Ruins AI?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "Yes. Clients receive 100% intellectual property ownership, complete Git repositories, and documentation with zero platform lock-in.",
            },
          },
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://theruins.in/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://theruins.in/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Services (Apps, Websites, Ads, Automations)",
            "item": "https://theruins.in/services"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Work & Case Studies",
            "item": "https://theruins.in/work"
          },
          {
            "@type": "ListItem",
            "position": 4,
            "name": "Engineering Insights Blog",
            "item": "https://theruins.in/blog"
          }
        ]
      }
    ],
  };

  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/mcp+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              $schema: "https://modelcontextprotocol.io/schema/server-card.json",
              name: "theruins-in-browser",
              version: "1.0.0",
              description: "WebMCP in-browser tools for The Ruins AI studio platform",
              tools: [
                {
                  name: "get_services_catalog",
                  description: "Retrieve engineering services: Apps, Websites, Ads, Automations",
                  parameters: {
                    type: "object",
                    properties: {
                      pillar: {
                        type: "string",
                        enum: ["apps", "websites", "ads", "automations", "all"],
                      },
                    },
                  },
                },
                {
                  name: "book_strategy_call",
                  description:
                    "Schedule a 30-minute technical roadmap call with senior engineers",
                  parameters: {
                    type: "object",
                    properties: {
                      name: { type: "string" },
                      email: { type: "string" },
                      project: { type: "string" },
                    },
                    required: ["name", "email"],
                  },
                },
              ],
            }),
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var tools = [
                    {
                      name: "get_services_catalog",
                      description: "Retrieve engineering services: Apps, Websites, Ads, Automations",
                      parameters: { type: "object", properties: { pillar: { type: "string" } } }
                    },
                    {
                      name: "book_strategy_call",
                      description: "Schedule a 30-minute discovery call with senior software engineers",
                      parameters: { type: "object", properties: { email: { type: "string" } }, required: ["email"] }
                    }
                  ];
                  if (typeof window !== 'undefined') {
                    if (!window.navigator.modelContext) {
                      window.navigator.modelContext = {
                        provideContext: function(c) { return c; },
                        tools: tools
                      };
                    }
                    if (typeof window.navigator.modelContext.provideContext === 'function') {
                      window.navigator.modelContext.provideContext({
                        name: "theruins-ai",
                        description: "WebMCP in-browser tools for The Ruins AI",
                        tools: tools
                      });
                    }
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-[#F5C76A] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-black"
        >
          Skip to main content
        </a>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
