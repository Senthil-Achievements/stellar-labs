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
        title:
          "THERUINS — AI Startup Studio · Custom AI Websites · Mobile Apps · Automations & AI Ads",
      },
      {
        name: "description",
        content:
          "THERUINS is an AI startup studio & software engineering group. We build custom AI websites, mobile apps, intelligent automations, autonomous AI agents, and AI ad systems built to scale businesses globally.",
      },
      {
        name: "keywords",
        content:
          "THERUINS, The Ruins, The Ruins AI, The Ruins AI Apps, The Ruins Studio, theruins.in, AI startup studio, AI websites, AI web development, AI mobile apps, Flutter mobile apps, mobile app development cost, local vs offshore app developers, intelligent automations, AI agents, AI ads, Meta ads automation, recruitment ads, ATS screening AI, custom software engineering, growth infrastructure",
      },
      { name: "author", content: "THERUINS" },
      { name: "publisher", content: "THERUINS" },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { name: "googlebot", content: "index, follow, max-snippet:-1, max-image-preview:large" },
      { name: "bingbot", content: "index, follow, max-snippet:-1, max-image-preview:large" },
      { name: "geo.region", content: "IN-TN" },
      { name: "geo.placename", content: "Chennai" },
      { name: "geo.position", content: "13.0827;80.2707" },
      { name: "ICBM", content: "13.0827, 80.2707" },
      { name: "theme-color", content: "#0B0D12" },
      { name: "google-site-verification", content: "eVIySESIDtP8QQjRBde9c_lMWFbBI7BP-b61db3iSOU" },
      { property: "og:site_name", content: "THERUINS — The Ruins AI Studio" },
      { property: "og:locale", content: "en_US" },
      {
        property: "og:title",
        content: "THERUINS (The Ruins) — AI Startup Studio · Websites · Apps · Automations & Ads",
      },
      {
        property: "og:description",
        content:
          "The Ruins (THERUINS) builds custom AI websites, mobile apps, intelligent automations, autonomous AI agents, and AI ad systems.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://theruins.in/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@theruins" },
      { name: "twitter:creator", content: "@theruins" },
      {
        name: "twitter:title",
        content: "THERUINS (The Ruins) — AI Startup Studio · Websites · Apps · Automations & Ads",
      },
      {
        name: "twitter:description",
        content:
          "The Ruins AI startup studio building digital infrastructure: custom web platforms, mobile apps, autonomous AI agents, automations, and AI ad creatives.",
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "canonical", href: "https://theruins.in/" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap",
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
        "name": "THERUINS",
        "legalName": "THERUINS AI Startup Studio",
        "alternateName": [
          "The Ruins",
          "The Ruins AI",
          "The Ruins Studio",
          "The Ruins AI Apps",
          "THERUINS AI",
          "theruins.in"
        ],
        "url": "https://theruins.in/",
        "logo": "https://theruins.in/favicon.ico",
        "email": "hello@theruins.in",
        "sameAs": ["https://github.com/Senthil-Achievements"],
        "description":
          "THERUINS is an AI startup studio and software engineering group that builds custom AI websites, mobile apps, intelligent automations, autonomous AI agents, and AI ad systems.",
        "knowsAbout": [
          "AI Startup Studio",
          "AI Web Development",
          "Custom Web Applications",
          "Flutter Mobile Apps",
          "AI Automations",
          "Autonomous AI Agents",
          "AI Ads & Creative Campaigns",
          "Meta & Facebook Recruitment Ads",
          "Software Engineering",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://theruins.in/#website",
        "url": "https://theruins.in/",
        "name": "THERUINS",
        "description":
          "AI startup studio and software engineering firm specializing in AI websites, custom web apps, mobile apps, intelligent automations, and AI ad systems.",
        "publisher": {
          "@id": "https://theruins.in/#organization",
        },
      },
      {
        "@type": "ProfessionalService",
        "@id": "https://theruins.in/#service",
        "name": "THERUINS — AI & Software Engineering Studio",
        "url": "https://theruins.in/",
        "priceRange": "$$",
        "email": "hello@theruins.in",
        "areaServed": "Worldwide",
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "THERUINS Core Engineering Services",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "AI Websites & Custom Web Platforms",
                "description":
                  "Conversion-focused web applications built with React, Next.js, and embedded AI capabilities.",
              },
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Flutter Mobile App Development",
                "description":
                  "Cross-platform iOS and Android mobile apps engineered with single-codebase Flutter technology.",
              },
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Intelligent Workflow Automations",
                "description":
                  "Automated pipelines built on n8n, Make, and Python to streamline business operations.",
              },
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Autonomous AI Agents",
                "description":
                  "24/7 autonomous agents that handle lead qualification, customer inquiries, and system operations.",
              },
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "AI Ads & Marketing Automation",
                "description":
                  "Automated ad copy, high-converting creative generation, and Facebook/Meta recruitment ad campaigns.",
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
            "name": "What does THERUINS do?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "THERUINS is an AI startup studio and software engineering group that builds custom AI websites, mobile apps (Flutter), intelligent automations, autonomous AI agents, and AI ad campaign systems for scaling businesses worldwide.",
            },
          },
          {
            "@type": "Question",
            "name": "How does THERUINS build AI websites and mobile apps?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "THERUINS builds full-stack AI web applications using React, Next.js, and TypeScript, and cross-platform mobile apps using Flutter. Every product incorporates intelligent search, automated workflows, and vector-based AI capabilities.",
            },
          },
          {
            "@type": "Question",
            "name": "Can THERUINS automate business operations and AI ads?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":
                "Yes. THERUINS engineers automated n8n and Make pipelines for operations, autonomous 24/7 AI agents, and automated AI ad creative generation for Meta, Facebook, and Google recruitment/marketing campaigns.",
            },
          },
        ],
      },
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
