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
import { OG_IMAGE_URL, RSS_FEED_URL, SITE_URL } from "../lib/seo";
import { ROOT_JSON_LD } from "../lib/schema";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-lg text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved. Try one of these instead:
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
          <a
            href="/services"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Services & Pricing
          </a>
          <a
            href="/blog"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            How-to Guides
          </a>
          <a
            href="/contact"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Contact
          </a>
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
        title: "THERUINS — Custom Websites, Apps, Ads & Business Automation",
      },
      {
        name: "description",
        content:
          "THERUINS builds custom websites, web & mobile apps, performance ads, landing pages and WhatsApp automation for businesses in Coimbatore, Tamil Nadu and worldwide.",
      },
      {
        name: "keywords",
        content:
          "THERUINS, The Ruins AI, theruins.in, custom website development, app development, performance ads and landing pages, business automation, WhatsApp business automation, remote software studio for US UK UAE clients, website development Coimbatore, app development Coimbatore, custom websites, web applications, mobile apps, lead management systems, Erode, Gobichettipalayam",
      },
      { name: "author", content: "THERUINS" },
      { name: "publisher", content: "THERUINS" },
      { name: "ai-content-declaration", content: "THERUINS official website — websites, apps, performance ads and business automation" },
      { name: "entity:name", content: "THERUINS" },
      { name: "entity:url", content: "https://theruins.in/" },
      { name: "entity:disambiguation", content: "THERUINS (theruins.in), formerly The Ruins AI, is a website, app, performance ads and business automation studio based in Coimbatore, Tamil Nadu, India." },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { name: "googlebot", content: "index, follow, max-snippet:-1, max-image-preview:large" },
      { name: "bingbot", content: "index, follow, max-snippet:-1, max-image-preview:large" },
      { name: "geo.region", content: "IN-TN" },
      { name: "geo.placename", content: "Coimbatore" },
      { name: "geo.position", content: "11.0168;76.9558" },
      { name: "ICBM", content: "11.0168, 76.9558" },
      { name: "theme-color", content: "#0B0D12" },
      { name: "google-site-verification", content: "eVIySESIDtP8QQjRBde9c_lMWFbBI7BP-b61db3iSOU" },
      { property: "og:site_name", content: "THERUINS" },
      { property: "og:locale", content: "en_IN" },
      {
        property: "og:title",
        content: "THERUINS — Custom Websites, Apps, Ads & Business Automation",
      },
      {
        property: "og:description",
        content:
          "THERUINS builds custom websites, web & mobile apps, performance ads, landing pages and WhatsApp automation for businesses in Coimbatore, Tamil Nadu and worldwide.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:image", content: OG_IMAGE_URL },
      { property: "og:image:secure_url", content: OG_IMAGE_URL },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "THERUINS — Custom Websites, Apps, Ads & Automation" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "THERUINS — Custom Websites, Apps, Ads & Business Automation",
      },
      {
        name: "twitter:description",
        content:
          "THERUINS builds custom websites, web & mobile apps, performance ads, landing pages and WhatsApp automation for businesses in Coimbatore, Tamil Nadu and worldwide.",
      },
      { name: "twitter:image", content: OG_IMAGE_URL },
      { name: "twitter:image:alt", content: "THERUINS — Custom Websites, Apps, Ads & Automation" },
      { name: "revisit-after", content: "2 days" },
      { name: "rating", content: "general" },
      { name: "distribution", content: "global" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "manifest", href: "/site.webmanifest" },
      {
        rel: "alternate",
        type: "application/rss+xml",
        title: "THERUINS — Engineering Insights",
        href: RSS_FEED_URL,
      },
      { rel: "service-desc", href: "/.well-known/api-catalog" },
      { rel: "alternate", type: "text/markdown", href: "/llms.txt" },
      { rel: "service-meta", href: "/.well-known/mcp/server.json" },
      { rel: "authorization-server", href: "/.well-known/oauth-authorization-server" },
      { rel: "jwks", href: "/.well-known/jwks.json" },
      {
        rel: "preload",
        as: "font",
        type: "font/otf",
        href: "/fonts/Denora.otf",
        crossOrigin: "anonymous",
      },
      {
        rel: "preload",
        as: "image",
        type: "image/png",
        href: "/brand/theruins-emblem.png",
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "preload",
        as: "style",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap",
      },
    ],
  }),

  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ROOT_JSON_LD) }}
        />
        <script
          type="application/mcp+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              $schema: "https://modelcontextprotocol.io/schema/server-card.json",
              name: "theruins-in-browser",
              version: "1.0.0",
              description: "WebMCP in-browser tools for THERUINS studio platform",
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
                        description: "WebMCP in-browser tools for THERUINS",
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
