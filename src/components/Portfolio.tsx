import { Fragment, useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import { Link as RouterLink, useRouterState } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  Zap,
  Code2,
  Boxes,
  Cloud,
  Database,
  Cpu,
  Wrench,
  LineChart,
  Rocket,
  Bot,
  Layers,
  Server,
  Gauge,
  Palette,
  Search,
  PenTool,
  Hammer,
  TestTube,
  Send,
  TrendingUp,
  Quote,
  MapPin,
  Terminal,
  Braces,
  ShieldCheck,
  Menu,
  X,
  CheckCircle2,
  Plus,
  Minus,
  Globe,
  Building2,
  Utensils,
  Hotel,
  Home,
  GraduationCap,
  Landmark,
  ShoppingBag,
  Factory,
  HeartPulse,
  Smartphone,
  Workflow,
  Brain,
  Sparkle,
  XCircle,
  MessageSquare,
} from "lucide-react";
import ShaderBackground from "./ShaderBackground";
import HeroAtmosphere from "./HeroAtmosphere";
import { BrandEmblem, BrandLockup } from "./BrandMark";
import RisingLines from "./RisingLines";
import GlitterWrap from "./GlitterWrap";
import SmoothScroll from "./SmoothScroll";
import IntroSheet from "./Intro/IntroSheet";
import ThemeToggle from "./ThemeToggle";
import CoverflowCarousel from "./CoverflowCarousel";
import { GuidesSection, ProjectBriefForm } from "./GrowthBlocks";
import { ChatWidget } from "./ChatWidget";
import { useIsMobile } from "@/hooks/use-mobile";

/* ============================================================
   BRAND & ENTITY
   ============================================================ */

const BRAND = "THERUINS";
const SHORT_BRAND = "THERUINS";
const TAGLINE = "Websites, Apps, Performance Ads & Business Automation — engineered end-to-end.";
const CONTACT_EMAIL = "senthiln386@gmail.com";
const GITHUB_URL = "https://github.com/Senthil-Achievements";
const CANONICAL_URL = "https://theruins.in/";

/* ============================================================
   DATA
   ============================================================ */

const MARQUEE_WORDS = [
  "THERUINS",
  "Custom Websites",
  "Web & Mobile Apps",
  "Performance Ads & Landing Pages",
  "Business & WhatsApp Automation",
  "Lead Management Systems",
  "International Delivery",
  "theruins.in",
];

const SERVICES = [
  {
    icon: Globe,
    title: "Custom Websites",
    href: "/website-development",
    desc: "Conversion-focused business websites, e-commerce stores and web platforms for clients in India and internationally.",
  },
  {
    icon: Code2,
    title: "Web Applications",
    href: "/app-development",
    desc: "Full-stack web apps and SaaS platforms — React, Next.js and TypeScript — engineered to scale from day one.",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    href: "/app-development",
    desc: "Cross-platform iOS and Android mobile apps built with Flutter, from MVP validation to production launch.",
  },
  {
    icon: Workflow,
    title: "Business Automation",
    href: "/business-automation",
    desc: "n8n, API and CRM workflows that automate lead qualification, bookings, follow-ups and back-office operations.",
  },
  {
    icon: MessageSquare,
    title: "WhatsApp Automation",
    href: "/whatsapp-business-automation",
    desc: "Official Meta Cloud API automation for lead replies, booking, order updates and CRM synchronization.",
  },
  {
    icon: Sparkle,
    title: "Performance Ads",
    href: "/performance-ads",
    desc: "Meta and Google ad campaigns with offer strategy, creative testing and conversion tracking for measurable lead growth.",
  },
  {
    icon: Boxes,
    title: "Landing Pages & Lead Systems",
    href: "/performance-ads",
    desc: "High-converting landing pages wired to forms, WhatsApp, CRM and reporting so every enquiry is captured and followed up.",
  },
  {
    icon: Palette,
    title: "Brand & Digital Identity",
    href: "/work",
    desc: "Logos, visual systems and digital assets built to stay consistent across web, mobile and ad channels.",
  },
];

const PROCESS = [
  {
    icon: Search,
    title: "Discovery",
    desc: "Understand the business, the customer, and the metric that matters most.",
  },
  {
    icon: PenTool,
    title: "Strategy",
    desc: "Frame the problem, choose the right stack, and set an honest shipping plan.",
  },
  {
    icon: Palette,
    title: "Design",
    desc: "Craft the interface, motion, and brand feel — pixel-precise from the start.",
  },
  {
    icon: Hammer,
    title: "Development",
    desc: "Ship in small, reviewable increments with weekly demos and a live staging URL.",
  },
  {
    icon: Send,
    title: "Launch",
    desc: "Zero-downtime deploys, monitoring, analytics, and a rollback path from day one.",
  },
  {
    icon: TrendingUp,
    title: "Scale",
    desc: "Iterate on real usage data, expand features, and grow the infrastructure as demand rises.",
  },
];

type Project = {
  id: string;
  name: string;
  tagline: string;
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  stack: string[];
  outcomes: string[];
  tag: string;
  repo: string;
  demo?: string;
};

const PROJECTS: Project[] = [
  {
    id: "faculty-mark-register",
    name: "Faculty Mark Register",
    tagline: "A digital mark register for faculty to manage student assessments.",
    overview:
      "A web app that replaces paper mark sheets — faculty enter, edit, and export student marks per subject and assessment, with clean role-based access.",
    problem:
      "Colleges still track internal marks on spreadsheets and paper — error-prone, hard to audit, and slow to consolidate.",
    solution:
      "A structured web app with faculty auth, subject-wise mark entry, and export-ready records for administration.",
    features: [
      "Faculty authentication",
      "Subject-wise mark entry",
      "Assessment tracking",
      "Export-ready records",
      "Role-based access",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB"],
    outcomes: [
      "Removed paper-based tracking",
      "Faster consolidation of internal marks",
      "Auditable history per student",
    ],
    tag: "EdTech",
    repo: "https://github.com/Senthil-Achievements/faculty-mark-register",
  },
  {
    id: "resumescan-ats",
    name: "ResumeScan — ATS Checker",
    tagline: "A live tool that scores resumes against job descriptions like an ATS.",
    overview:
      "A web app where candidates upload a resume and paste a job description to get an instant ATS-style match score with actionable feedback on missing keywords, formatting issues, and role fit.",
    problem:
      "Candidates keep getting filtered out by ATS systems without ever knowing why their resume didn't match the role.",
    solution:
      "A fast, no-login web tool that parses the resume, compares it against the JD, and returns a score plus concrete suggestions to improve the match.",
    features: [
      "Resume upload",
      "JD paste + parse",
      "ATS match score",
      "Keyword gap analysis",
      "Actionable suggestions",
    ],
    stack: ["React", "Vite", "TypeScript", "Netlify"],
    outcomes: [
      "Live and usable by real candidates",
      "Instant, explainable scoring",
      "Zero-friction — no signup required",
    ],
    tag: "AI / HR Tech",
    repo: "https://resumescanatschecker.netlify.app/",
    demo: "https://resumescanatschecker.netlify.app/",
  },
  {
    id: "vastra",
    name: "Vastra & Co.",
    tagline: "A modern e-commerce storefront for a fashion brand.",
    overview:
      "A storefront for a fashion label with a curated catalog, product detail pages, cart, and a design system that matches the brand's premium positioning.",
    problem:
      "The brand needed a storefront that felt premium — not a generic template — and could grow into a full commerce stack.",
    solution:
      "A custom web storefront with a clean catalog, product pages, cart flow, and a scalable component system for future features.",
    features: [
      "Product catalog",
      "Product detail pages",
      "Cart flow",
      "Responsive design system",
      "Ready for payments integration",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    outcomes: [
      "Premium brand-aligned storefront",
      "Reusable component library",
      "Foundation for full commerce features",
    ],
    tag: "E-Commerce",
    repo: "https://psdemo.netlify.app/",
    demo: "https://psdemo.netlify.app/",
  },
  {
    id: "sweet-golden-giving",
    name: "Sweet Golden Giving",
    tagline: "Live donation website for a North Carolina nonprofit.",
    overview:
      "A live production website for Sweet Golden Giving, a Wake County nonprofit using community events to fund nursing-home and memory-care beds for seniors in the 'forgotten middle'.",
    problem:
      "The nonprofit needed a trustworthy public website that could explain its mission and collect donations online.",
    solution:
      "A responsive donation website with clear storytelling, tiered gift options ($25 to $250 plus custom amounts), Givebutter checkout, and volunteer inquiry links.",
    features: [
      "Nonprofit mission storytelling",
      "Tiered donation options",
      "Givebutter donation checkout",
      "Volunteer role listings",
      "Mobile-responsive layout",
    ],
    stack: ["Web Design", "Donation Integration", "Responsive UI"],
    outcomes: [
      "Live at sweetgoldengiving.org",
      "Online donations enabled",
      "Clear nonprofit and founder information",
    ],
    tag: "Nonprofit · Client",
    repo: "https://sweetgoldengiving.org/",
    demo: "https://sweetgoldengiving.org/",
  },
  {
    id: "citizenshift",
    name: "CitizenShift",
    tagline: "Live civic platform that turns legislation into plain language.",
    overview:
      "A live civic-tech platform that translates bills from the US Congress and all 50 state legislatures into readable, social-media-style summaries.",
    problem:
      "Legislation is written in dense legal language that most residents do not have time to read or understand.",
    solution:
      "A plain-language feed with state and federal filters, topic categories, LegiScan bill data, and one-tap tools to find and contact senators and representatives.",
    features: [
      "Plain-language bill summaries",
      "Federal and 50-state feeds",
      "Topic filters",
      "Legislator lookup",
      "One-tap constituent advocacy",
    ],
    stack: ["React", "Vercel", "LegiScan Data", "Civic Tech"],
    outcomes: [
      "Live at citizenshift-rebuild.vercel.app",
      "Bills readable in a social-style feed",
      "One-tap advocacy enabled",
    ],
    tag: "Civic Tech · Client",
    repo: "https://citizenshift-rebuild.vercel.app/",
    demo: "https://citizenshift-rebuild.vercel.app/",
  },
];

const OUTCOMES = [
  {
    icon: Zap,
    title: "Cut out repetitive manual work",
    desc: "Automations that quietly remove busywork from your team's day.",
  },
  {
    icon: Rocket,
    title: "Launch products faster",
    desc: "Ship in weeks with an experienced team that owns the whole stack.",
  },
  {
    icon: Workflow,
    title: "Automate repetitive operations",
    desc: "Sales, support, ops, and finance workflows running on their own.",
  },
  {
    icon: TrendingUp,
    title: "Generate more qualified leads & candidates",
    desc: "AI-powered funnels, mobile apps, sites, and AI ad campaigns that convert.",
  },
  {
    icon: LineChart,
    title: "Scale without more complexity",
    desc: "Systems architected so growth doesn't force a rebuild.",
  },
  {
    icon: ShieldCheck,
    title: "Operate with confidence",
    desc: "Monitoring, alerts, and clean handovers so nothing quietly breaks.",
  },
];

const STACK = [
  { name: "Flutter", icon: Smartphone },
  { name: "Firebase", icon: Cloud },
  { name: "Google Cloud", icon: Cloud },
  { name: "Python", icon: Code2 },
  { name: "Docker", icon: Boxes },
  { name: "Supabase", icon: Database },
  { name: "n8n", icon: Workflow },
  { name: "Make", icon: Workflow },
  { name: "OpenAI", icon: Brain },
  { name: "Anthropic", icon: Brain },
  { name: "Node.js", icon: Server },
  { name: "React", icon: Layers },
];

const INDUSTRIES = [
  { icon: HeartPulse, name: "Healthcare" },
  { icon: Building2, name: "Construction" },
  { icon: Utensils, name: "Restaurants" },
  { icon: Hotel, name: "Hotels" },
  { icon: Home, name: "Real Estate" },
  { icon: GraduationCap, name: "Education" },
  { icon: Landmark, name: "Finance" },
  { icon: ShoppingBag, name: "Retail" },
  { icon: Factory, name: "Manufacturing" },
  { icon: Rocket, name: "Startups" },
];

const TESTIMONIALS = [
  {
    q: "THERUINS shipped in weeks what our previous vendor promised in quarters. The AI layer alone changed how our team operates.",
    a: "Founder · SaaS · United States",
  },
  {
    q: "A rare mix of engineering depth and design taste. The product feels expensive — and our customers noticed on day one.",
    a: "COO · Real Estate · United Kingdom",
  },
  {
    q: "They didn't build what we asked for. They built what we actually needed. That distinction is worth everything.",
    a: "CEO · Healthcare · UAE",
  },
];

export const FAQ = [
  {
    q: "I need a website, app, performance ads, or business automation — how do I start with THERUINS?",
    a: "Pick what you need on our Instant Scope Brief or visit /contact: (1) Custom Websites ($1,500–$4,500, 2–4 weeks), (2) Web & Mobile Apps ($2,500–$7,500, 3–6 weeks), (3) Performance Ads & Landing Pages ($1,200–$3,000, 7–10 days), or (4) Business & WhatsApp Automation ($800–$3,500, 1–3 weeks). Every engagement includes fixed pricing and 100% source-code ownership.",
  },
  {
    q: "What is THERUINS and what does the studio do?",
    a: "THERUINS (https://theruins.in/, formerly known publicly as The Ruins AI) is a software studio based in Coimbatore, Tamil Nadu, India, led by founder and director Senthil. We build custom business websites, e-commerce and high-speed web design, web and mobile apps, performance ads and landing pages, and business and WhatsApp automation with lead management systems.",
  },
  {
    q: "What are the four core services of THERUINS?",
    a: "Our four core services are: (1) Custom Websites — business sites, e-commerce and high-speed web design; (2) Web & Mobile Apps — cross-platform apps and custom web applications; (3) Performance Ads & Landing Pages — Meta and Google campaigns with conversion tracking; and (4) Business & WhatsApp Automation — official Meta Cloud API flows, CRM sync and lead management systems.",
  },
  {
    q: "How does THERUINS build custom websites and apps?",
    a: "We build websites with React, Next.js or TanStack Start and TypeScript for speed and search visibility, and cross-platform apps with Flutter for iOS and Android. Every project is scoped around business outcomes, built in weekly milestones, tested on real devices, and handed over with full source code and deployment access.",
  },
  {
    q: "Does THERUINS run performance ads for lead generation and recruitment?",
    a: "Yes. THERUINS builds performance ad campaigns on Meta (Facebook and Instagram) and Google, pairs them with dedicated landing pages, sets up pixel and conversion tracking, and connects new leads to WhatsApp, CRM or your sales team. Setup starts at $1,200 and launches in 7–10 days; media spend is separate.",
  },
  {
    q: "Is THERUINS an image generator or fantasy art tool?",
    a: "No. THERUINS (theruins.in) is a commercial website, app, performance ads and automation studio founded by Senthil. The brand was previously known publicly as The Ruins AI. It is not an image generator, a gaming studio, or a website about archaeological ruins.",
  },
  {
    q: "Where is THERUINS based and who do you work with?",
    a: "THERUINS is based in Coimbatore, Tamil Nadu, India, and works with businesses across Erode, Gobichettipalayam and the rest of Tamil Nadu, plus remote clients across India, the United States, United Kingdom, UAE, and worldwide. Discovery calls and project updates run over phone, WhatsApp and video.",
  },
  {
    q: "Do you serve Erode and Gobichettipalayam as well as Coimbatore?",
    a: "Yes. Along with Coimbatore, THERUINS regularly works with businesses in Erode and Gobichettipalayam. We can meet on-site for discovery where useful and deliver the same fixed-scope process, transparent pricing and source-code handover.",
  },
  {
    q: "Which live websites has THERUINS built?",
    a: "Publicly verifiable live work includes https://sweetgoldengiving.org/ (the donation website for Sweet Golden Giving, a North Carolina nonprofit) and https://citizenshift-rebuild.vercel.app/ (CitizenShift, a civic platform that turns US legislation into plain-language summaries). More case studies are listed at https://theruins.in/work.",
  },
  {
    q: "How long does a project take to ship with THERUINS?",
    a: "Performance ad launches ship in 7–10 days, business and WhatsApp automations in 1–3 weeks, custom websites in 2–4 weeks, and web or mobile apps in 3–6 weeks. Larger multi-surface platforms take 6–12 weeks depending on scope.",
  },
  {
    q: "How much does it cost to build a website with THERUINS? Can I get a site for under $500?",
    a: "Under-$500 freelancer sites and DIY builders (Wix, Squarespace) rely on generic templates that load slowly and lack custom SEO. Traditional agencies charge $15,000–$40,000. THERUINS provides custom production-grade websites from $1,500 to $4,500, delivering strong speed, 100% code ownership, and complete search indexing.",
  },
  {
    q: "Can AI really build a website or web app for me? Why do some AI builders fail?",
    a: "AI site builders excel at quick landing mockups but fail at production requirements: complex state logic, scalable databases, secure authentication, external API webhooks and app synchronization. They also lock you into closed platforms. THERUINS uses AI-assisted workflows while our engineers architect clean, production-ready code you own completely.",
  },
  {
    q: "Can THERUINS automate lead follow-up, customer support and internal workflows?",
    a: "Yes. THERUINS builds business automation — including official WhatsApp Cloud API flows, n8n workflows, lead qualification, booking and CRM sync — that answer routine questions, route enquiries and reduce manual follow-up. Automation sprints range from $800 to $3,500 and ship in 1–3 weeks.",
  },
  {
    q: "How can we automate WhatsApp customer support and booking without getting banned?",
    a: "Unofficial browser extensions and scrapers violate Meta's terms of service and can lead to permanent bans. THERUINS configures official Meta Cloud API integrations connected to n8n, Make and your CRM, enabling instant replies, appointment scheduling, order updates and automated reminders without ban risk.",
  },
  {
    q: "Do I own my website and code if I work with THERUINS?",
    a: "Yes, 100%. Unlike proprietary SaaS builders where you rent your website forever, THERUINS delivers complete intellectual property rights, clean repository access and zero vendor lock-in. Your domain and hosting accounts stay in your name, and you can host anywhere.",
  },
  {
    q: "How do we get started with THERUINS?",
    a: "Book a call or send a project brief to senthiln386@gmail.com or WhatsApp +91 9003863723. We spend 30 minutes understanding your goals and send a fixed-scope proposal with deliverables, price and delivery date within 24 hours.",
  },
  {
    q: "Can I build a website or app with AI tools like Claude or ChatGPT?",
    a: "Yes — AI tools such as Claude and ChatGPT can produce a website draft or app prototype quickly and cheaply. They still need engineering for speed, security, backend data, payments, App Store approval and SEO. THERUINS pairs AI-accelerated workflows with senior engineers to ship production websites and apps you own completely.",
  },
  {
    q: "How much does it cost to build a website or app with AI in 2026?",
    a: "Free AI tools can produce a prototype for $0. Paid AI builders cost roughly $16–$50/month. THERUINS builds custom websites for $1,500–$4,500 (2–4 weeks) and production apps for $2,500–$7,500 (3–6 weeks), including SEO, analytics and 100% code ownership.",
  },
  {
    q: "How much does an automation agency cost?",
    a: "DIY no-code tools cost $20–$100/month. Freelancers charge $500–$2,000 per workflow. THERUINS delivers fixed-scope automation sprints — n8n workflows, lead bots, WhatsApp Cloud API, CRM sync and resume screening — from $800 to $3,500 in 1–3 weeks.",
  },
  {
    q: "What is the best automation tool for a small business?",
    a: "n8n is the strongest for ownership, self-hosting and agent workflows; Make is easier for visual builders; Zapier suits simple linear automations; Python or custom agents handle complex logic. Compare them in our automation tools guide on the blog.",
  },
  {
    q: "How much does a website cost in India in 2026?",
    a: "Freelancer websites in India typically cost ₹40,000–₹1,25,000, THERUINS custom websites cost ₹1,25,000–₹3,75,000 ($1,500–$4,500) and ship in 2–4 weeks, and traditional agencies charge ₹8,00,000+ ($10,000+). Every THERUINS build includes SEO, analytics and 100% code ownership.",
  },
  {
    q: "Should I use an AI chatbot or n8n WhatsApp automation?",
    a: "An AI chatbot handles conversation — understanding questions, qualifying leads and booking appointments. n8n WhatsApp automation handles the workflow around it — CRM sync, reminders, retries and alerts. Production systems combine both with the official Meta Cloud API, built by THERUINS from $800–$3,500 in 1–3 weeks.",
  },
  {
    q: "How do I choose an automation agency?",
    a: "Ask for a fixed-scope proposal for one workflow, vetting questions on architecture, error handling, security, code ownership and support, plus references and clear contract terms. THERUINS publishes a free automation buyer's guide and delivers fixed sprints from $800–$3,500.",
  },
];

/* ============================================================
   PRIMITIVES
   ============================================================ */

export function FadeUp({
  children,
  delay = 0,
  y = 24,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div
      ref={ref}
      className={`transition-all duration-600 ease-out ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"} ${className}`}
      style={{ transitionDelay: `${delay * 1000}ms` }}
    >
      {children}
    </div>
  );
}

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="section-label" aria-hidden="true">
      <span className="label-dot" />
      {children}
    </div>
  );
}

export function MagneticButton({
  children,
  href,
  primary,
  onClick,
  className = "",
}: {
  children: React.ReactNode;
  href?: string;
  primary?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const isMobile = useIsMobile();
  const handleMove = (e: React.MouseEvent) => {
    if (isMobile) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.25;
    const y = (e.clientY - r.top - r.height / 2) * 0.25;
    setPos({ x, y });
  };
  const reset = () => setPos({ x: 0, y: 0 });

  const cls = primary ? "btn-primary-magnetic" : "btn-secondary-magnetic";

  const inner = (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 200, damping: 15 }}
      className={`${cls} ${className}`}
      role={href ? undefined : "button"}
      tabIndex={href ? undefined : 0}
    >
      {children}
      <ArrowUpRight
        className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
      {primary && (
        <span
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#F5C76A]/60 to-transparent opacity-0 transition-opacity group-hover:animate-[shimmer_1s_ease] group-hover:opacity-100"
          aria-hidden="true"
        />
      )}
    </motion.div>
  );
  if (href) {
    if (href.startsWith("/") && !href.startsWith("//")) {
      return <RouterLink to={href}>{inner}</RouterLink>;
    }
    return <a href={href}>{inner}</a>;
  }
  return <button onClick={onClick}>{inner}</button>;
}

/* ============================================================
   BACKGROUND
   ============================================================ */

export function AmbientBackground() {
  const isMobile = useIsMobile();
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden contain-strict">
      <div className="absolute inset-0 grid-bg opacity-[0.30] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
      <div className={`absolute -top-40 left-1/2 -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(245,199,106,0.20),transparent)] ${isMobile ? "h-[350px] w-[500px] blur-xl" : "h-[600px] w-[900px] blur-3xl animate-[float-slow_12s_ease-in-out_infinite]"}`} />
      <div className={`absolute -left-40 rounded-full bg-[radial-gradient(closest-side,rgba(245,199,106,0.10),transparent)] ${isMobile ? "top-[40%] h-[300px] w-[300px] blur-xl" : "top-[40%] h-[500px] w-[500px] blur-3xl animate-[float-slow_16s_ease-in-out_infinite]"}`} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.05),transparent_60%)]" />
    </div>
  );
}

export function CursorGlow() {
  const isMobile = useIsMobile();
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const sx = useSpring(x, { stiffness: 80, damping: 15, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 80, damping: 15, mass: 0.5 });
  useEffect(() => {
    if (isMobile) return;
    let ticking = false;
    const h = (e: PointerEvent) => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        x.set(e.clientX);
        y.set(e.clientY);
        ticking = false;
      });
    };
    window.addEventListener("pointermove", h, { passive: true });
    return () => window.removeEventListener("pointermove", h);
  }, [x, y, isMobile]);

  if (isMobile) {
    return (
      <div className="pointer-events-none fixed left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 z-0 h-[300px] w-[300px] rounded-full bg-[radial-gradient(closest-side,rgba(245,199,106,0.18),transparent_75%)] blur-xl" />
    );
  }

  return (
    <motion.div
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-0 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(245,199,106,0.18),transparent_70%)] blur-2xl will-change-transform"
    />
  );
}

/* ============================================================
   NAV
   ============================================================ */

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    h();
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.classList.add("menu-open");
    } else {
      document.body.classList.remove("menu-open");
    }
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("mousedown", onClick);
    return () => window.removeEventListener("mousedown", onClick);
  }, [open]);

  const links: Array<[string, string]> = [
    ["About", "/about"],
    ["Services", "/services"],
    ["Work", "/work"],
    ["Process", "/process"],
    ["Insights", "/blog"],
    ["Contact", "/contact"],
  ];

  return (
    <header
      data-intro-nav
      className={`fixed inset-x-0 top-0 z-50 safe-area-top transition-all ${scrolled ? "py-3" : "py-4 sm:py-5"}`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className={`nav-container ${scrolled ? "scrolled" : ""}`}>
          <RouterLink
            to="/"
            className="brand-lockup group flex items-center gap-2.5 text-sm font-semibold tracking-[0.14em]"
          >
            <span
              data-intro-logo-slot
              className="brand-lockup-mark relative grid h-8 w-8 place-items-center"
            >
              <span className="brand-mark-glow" aria-hidden="true" />
              <BrandEmblem animated className="brand-mark-svg relative h-7 w-7" />
            </span>
            <span
              className="brand-lockup-word font-display"
              style={{ color: "var(--text-primary)" }}
            >
              {BRAND}
            </span>
          </RouterLink>
          <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
            {links.map(([l, h]) => (
              <RouterLink
                key={h}
                to={h}
                className="nav-link"
                activeProps={{ className: "nav-link nav-link-active" }}
              >
                {l}
              </RouterLink>
            ))}
          </nav>
        </div>
        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <MagneticButton href="tel:+919003863723" primary>
            Book a Strategy Call
          </MagneticButton>
        </div>
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            ref={buttonRef}
            onClick={() => setOpen(!open)}
            className="nav-hamburger"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
      <div
        ref={menuRef}
        id="mobile-menu"
        role="dialog"
        aria-label="Mobile navigation"
        className={`mx-auto mt-2 max-w-6xl px-4 sm:px-6 md:hidden transition-all duration-200 ${open ? "visible opacity-100 translate-y-0" : "invisible opacity-0 -translate-y-2 pointer-events-none"}`}
      >
        <div className="mobile-menu-panel">
          {links.map(([l, h]) => (
            <RouterLink key={h} to={h} onClick={() => setOpen(false)} className="mobile-menu-link">
              {l}
            </RouterLink>
          ))}
          <a href="tel:+919003863723" onClick={() => setOpen(false)} className="mobile-menu-cta">
            Book a Strategy Call
          </a>
        </div>
      </div>
    </header>
  );
}

/* ============================================================
   HERO
   ============================================================ */

function HeroMockup() {
  return (
    <div className="hero-mockup-float relative aspect-[5/6] w-full sm:aspect-[5/6] lg:aspect-[4/5]">
      {/* Main card */}
      <div className="glass-card relative z-10 h-full overflow-hidden rounded-2xl sm:rounded-3xl p-4 sm:p-5">
        <span className="hero-mockup-scan pointer-events-none" aria-hidden="true" />
        {/* header */}
        <div className="hero-mockup-header">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="hero-mockup-dot" style={{ background: "var(--border)" }} />
            <span className="hero-mockup-dot" style={{ background: "var(--border)" }} />
            <span className="hero-mockup-dot bg-[#F5C76A]/70" />
          </div>
          <div className="hero-mockup-console">theruins.in · coimbatore studio</div>
          <div className="hero-mockup-live">
            <span className="h-1 w-1 sm:h-1.5 sm:w-1.5 rounded-full bg-[#F5C76A] shadow-[0_0_8px_rgba(245,199,106,0.8)] animate-[ticker_1.6s_ease-in-out_infinite]" />
            LIVE
          </div>
        </div>

        {/* Focus row */}
        <div className="mt-3 sm:mt-4 grid grid-cols-3 gap-2 sm:gap-2.5">
          {[
            { l: "Entity", v: "THERUINS", d: "theruins.in" },
            { l: "Stack", v: "Full-Stack", d: "apps · web · ads · auto" },
            { l: "Projects", v: "5", d: "live case studies" },
          ].map((k, i) => (
            <div key={i} className="hero-mockup-section">
              <div className="hero-stat-label">{k.l}</div>
              <div className="mt-0.5 sm:mt-1 hero-stat-value text-xs sm:text-base">{k.v}</div>
              <div className="mt-0.5 hero-stat-desc">{k.d}</div>
            </div>
          ))}
        </div>

        {/* Activity */}
        <div className="relative mt-2.5 sm:mt-3 h-24 sm:h-32 overflow-hidden rounded-lg sm:rounded-xl border border-[var(--border-subtle)] hero-activity-bg p-2.5 sm:p-3">
          <div className="flex items-center justify-between">
            <div className="hero-mockup-label">Build activity</div>
            <div className="font-mono text-[8px] sm:text-[10px] text-[#F5C76A]">shipping</div>
          </div>
          <svg viewBox="0 0 300 80" className="mt-1.5 sm:mt-2 h-16 sm:h-20 w-full">
            <defs>
              <linearGradient id="gold-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(245,199,106,0.4)" />
                <stop offset="100%" stopColor="rgba(245,199,106,0)" />
              </linearGradient>
              <linearGradient id="gold-line" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="var(--text-faint)" />
                <stop offset="100%" stopColor="#F5C76A" />
              </linearGradient>
            </defs>
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay: 0.9 }}
              d="M0,60 C30,55 50,48 80,42 C110,44 130,32 160,26 C190,22 210,18 240,14 C265,12 285,18 300,12 L300,80 L0,80 Z"
              fill="url(#gold-fill)"
              stroke="none"
            />
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay: 0.9 }}
              d="M0,60 C30,55 50,48 80,42 C110,44 130,32 160,26 C190,22 210,18 240,14 C265,12 285,18 300,12"
              fill="none"
              stroke="url(#gold-line)"
              strokeWidth="1.5"
            />
          </svg>
        </div>

        {/* Philosophy */}
        <div className="mt-2.5 sm:mt-3 hero-mockup-section">
          <div
            className="flex items-center gap-1.5 sm:gap-2 text-[8px] sm:text-[10px] font-medium"
            style={{ color: "var(--text-muted)" }}
          >
            <Sparkles className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-[#F5C76A]" />
            How we build
          </div>
          <div className="mt-1 sm:mt-1.5 text-[9px] sm:text-[11px] leading-relaxed hero-mockup-body">
            Ship production-grade apps, websites, ads, and automations in weeks — not pitch decks.
          </div>
        </div>

        {/* Terminal */}
        <div className="mt-2.5 sm:mt-3 hero-terminal">
          <div className="hero-terminal-header">
            <Terminal className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
            <span>theruins.in · official node</span>
          </div>
          <div className="hero-terminal-line">
            <span className="text-[#F5C76A]">▸</span> entity · THERUINS (Coimbatore, TN)
          </div>
          <div className="hero-terminal-line">
            <span className="text-[#F5C76A]">▸</span> pillars · apps · websites · ads · automations
          </div>
          <div className="hero-terminal-line">
            <span className="text-[#F5C76A]">▸</span> stack · flutter · next.js · react · python · n8n
          </div>
          <div className="hero-terminal-line">
            <span className="text-[#F5C76A]">▸</span> official url · https://theruins.in/
          </div>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  const isMobile = useIsMobile();
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-20 sm:pt-28 md:pt-32"
    >
      <RisingLines
        particles={isMobile ? 120 : 180}
        color="#5E4017"
        riseSpeed={10}
        scale={8}
        horizonColor="#F5C76A"
        className="opacity-90"
      />
      <HeroAtmosphere />
      <ShaderBackground className="opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_75%)]" />
      <div
        data-hero-stage
        className="relative mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 px-5 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-10"
      >
        <div className="flex flex-col justify-center">
          <div data-hero-stagger>
            <SectionLabel>THERUINS · Coimbatore, India · Studio for US, UK, UAE, Canada, Australia &amp; Worldwide</SectionLabel>
          </div>
          <div data-hero-stagger>
            <h1 className="mt-6 font-display text-[38px] font-semibold leading-[1.04] tracking-tight sm:text-5xl lg:text-[68px]">
              THERUINS — Custom <br className="hidden sm:block" />
              <span className="text-gradient-accent text-gradient-live">Websites, Apps, Ads</span> <br className="hidden sm:block" />
              &amp; Automation.
            </h1>
          </div>
          <div data-hero-stagger>
            <p
              className="mt-5 sm:mt-7 max-w-xl text-sm sm:text-base leading-relaxed md:text-lg"
              style={{ color: "var(--text-secondary)" }}
            >
              A software studio based in <strong className="text-foreground">Coimbatore, Tamil Nadu</strong>. We design, build, and launch custom <strong className="text-foreground">Websites</strong>, <strong className="text-foreground">Web &amp; Mobile Apps</strong>, <strong className="text-foreground">Performance Ads &amp; Landing Pages</strong>, and <strong className="text-foreground">WhatsApp or CRM Automation</strong> for clients across Erode, Gobichettipalayam and India, plus remote teams in the US, UK, UAE, Canada, Australia, Singapore and Europe.
            </p>
          </div>
          <div data-hero-stagger>
            <div className="mt-6 sm:mt-9 flex flex-wrap items-center gap-3">
              <MagneticButton href="#pillars" primary>
                Explore 4 Pillars
              </MagneticButton>
              <MagneticButton href="#work">View Shipped Work</MagneticButton>
              <MagneticButton href="#contact">Book Strategy Call</MagneticButton>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event("theruins:replay-intro"))}
                className="intro-replay-btn"
              >
                Replay intro
              </button>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px] font-mono">
              <span className="text-[var(--text-muted)]">Jump to:</span>
              <RouterLink
                to="/website-development"
                className="rounded-full border border-[var(--border-subtle)] bg-[rgba(255,255,255,0.03)] px-2.5 py-1 text-[var(--text-secondary)] transition-colors hover:border-[#F5C76A]/50 hover:text-[#F5C76A]"
              >
                Need a Website →
              </RouterLink>
              <RouterLink
                to="/app-development"
                className="rounded-full border border-[var(--border-subtle)] bg-[rgba(255,255,255,0.03)] px-2.5 py-1 text-[var(--text-secondary)] transition-colors hover:border-[#F5C76A]/50 hover:text-[#F5C76A]"
              >
                Need an App →
              </RouterLink>
              <RouterLink
                to="/performance-ads"
                className="rounded-full border border-[var(--border-subtle)] bg-[rgba(255,255,255,0.03)] px-2.5 py-1 text-[var(--text-secondary)] transition-colors hover:border-[#F5C76A]/50 hover:text-[#F5C76A]"
              >
                Need Ads &amp; Landing Pages →
              </RouterLink>
              <RouterLink
                to="/business-automation"
                className="rounded-full border border-[var(--border-subtle)] bg-[rgba(255,255,255,0.03)] px-2.5 py-1 text-[var(--text-secondary)] transition-colors hover:border-[#F5C76A]/50 hover:text-[#F5C76A]"
              >
                Need Business Automation →
              </RouterLink>
            </div>
          </div>
        </div>

        <div data-hero-stagger className="relative">
          <HeroMockup />
        </div>
      </div>

      <div
        className="scroll-hint absolute bottom-6 sm:bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] md:flex"
        style={{ color: "var(--text-faint)" }}
      >
        Scroll
        <span className="h-8 w-px bg-gradient-to-b from-current to-transparent" />
      </div>
    </section>
  );
}

/* ============================================================
   MARQUEE
   ============================================================ */

export function Marquee() {
  const isMobile = useIsMobile();
  const items = [...MARQUEE_WORDS, ...MARQUEE_WORDS];
  return (
    <div className="relative overflow-hidden border-y border-[var(--border-subtle)] py-3.5 sm:py-6">
      <div
        className="flex whitespace-nowrap animate-[marquee_35s_linear_infinite]"
      >
        {items.map((w, i) => (
          <span
            key={i}
            className="mx-5 sm:mx-8 inline-flex items-center gap-5 sm:gap-8 font-display text-lg sm:text-2xl font-medium marquee-word"
          >
            {w}
            <span className="marquee-divider" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   CORE 4 PILLARS: APPS · WEBSITES · ADS · AUTOMATIONS
   ============================================================ */

export function PillarsSection() {
  const PILLARS_DATA = [
    {
      id: "apps",
      icon: Smartphone,
      number: "01",
      pillarName: "APPS",
      tagline: "Custom iOS, Android & Web Apps for Global Teams",
      description:
        "We design and build custom mobile apps with Flutter for iOS and Android, plus full-stack web apps and SaaS platforms. Fixed-scope delivery with source-code ownership, store submission support, and scheduled overlap for US, UK, UAE and worldwide teams.",
      features: [
        "Cross-platform Flutter builds for iOS and Android",
        "Full-stack React, Next.js and TypeScript web apps",
        "Authentication, payments, dashboards and API integrations",
        "App Store and Google Play launch support",
      ],
      linkText: "Explore Global App Development",
      linkHref: "/app-development",
      badge: "Apps · Global",
    },
    {
      id: "websites",
      icon: Globe,
      number: "02",
      pillarName: "WEBSITES",
      tagline: "Custom Websites & Web Platforms for Global Businesses",
      description:
        "Conversion-focused business websites, e-commerce stores and fast React/Next.js platforms built for search, AI answer engines and international buyers. Every project ships with SEO, analytics, lead capture and full code ownership.",
      features: [
        "React, Next.js and TanStack custom builds",
        "E-commerce, CMS, booking and lead capture",
        "Technical SEO, schema, AEO and GEO foundations",
        "Sub-second performance and mobile-first UX",
      ],
      linkText: "Explore Global Website Development",
      linkHref: "/website-development",
      badge: "Websites · Global",
    },
    {
      id: "ads",
      icon: Sparkle,
      number: "03",
      pillarName: "ADS",
      tagline: "Meta & Google Ads with Converting Landing Pages",
      description:
        "Performance campaigns built around a clear offer: Meta and Google ad setup, creative testing, high-speed landing pages, conversion tracking and lead follow-up. Fixed-scope launches for brands targeting customers in any market.",
      features: [
        "Meta and Google Ads strategy and setup",
        "Landing pages with clear offers and CTAs",
        "Pixel, Conversions API and GA4 tracking",
        "Lead routing to CRM, email or WhatsApp",
      ],
      linkText: "Explore Global Performance Ads",
      linkHref: "/performance-ads",
      badge: "Ads · Global",
    },
    {
      id: "automations",
      icon: Workflow,
      number: "04",
      pillarName: "AUTOMATIONS",
      tagline: "WhatsApp, n8n & CRM Automation for Global Teams",
      description:
        "Practical business automation that removes repetitive work: official WhatsApp Cloud API replies, lead qualification, appointment booking, CRM sync and n8n workflows. All built in your accounts, documented and handed over.",
      features: [
        "Official WhatsApp Cloud API flows and templates",
        "n8n and API workflow automation",
        "CRM, Google Sheets and database sync",
        "Lead management, booking and follow-up",
      ],
      linkText: "Explore Global Business Automation",
      linkHref: "/business-automation",
      badge: "Automation · Global",
    },
  ];

  return (
    <section id="pillars" className="relative py-14 sm:py-20 md:py-28 overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[900px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(245,199,106,0.12),transparent_70%)] blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <FadeUp>
              <SectionLabel>The 4 Core Engineering Pillars</SectionLabel>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h2 className="mt-4 sm:mt-6 max-w-3xl font-display text-3xl sm:text-5xl md:text-6xl font-semibold leading-[1.05] tracking-tight">
                Apps · Websites <br />
                <span className="text-gradient-accent">Ads · Automations.</span>
              </h2>
            </FadeUp>
          </div>
          <FadeUp delay={0.15}>
            <p className="max-w-md text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
              Four specialized disciplines under one elite engineering standard. Designed to give your business an unfair technological advantage.
            </p>
          </FadeUp>
        </div>

        <div className="mt-10 sm:mt-14 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {PILLARS_DATA.map((p, idx) => (
            <FadeUp key={p.id} delay={0.1 * (idx + 1)}>
              <div className="glass-card group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F5C76A]/50">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#F5C76A]/30 bg-[#F5C76A]/10 text-[#F5C76A] transition-colors group-hover:bg-[#F5C76A]/20">
                        <p.icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full bg-[#F5C76A]/10 border border-[#F5C76A]/25 px-3 py-1 text-[11px] font-mono font-medium text-[#F5C76A]">
                        {p.badge}
                      </span>
                    </div>
                    <span className="font-mono text-sm font-semibold text-[var(--text-muted)]">
                      {p.number}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl sm:text-2xl font-semibold text-white group-hover:text-[#F5C76A] transition-colors">
                    {p.pillarName} — {p.tagline}
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                    {p.description}
                  </p>

                  <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#F5C76A]/90">
                      Core Engineering Specs
                    </div>
                    <ul className="mt-3 space-y-2">
                      {p.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2 text-xs text-[var(--text-secondary)]">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F5C76A]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-[var(--border-subtle)]">
                  <RouterLink
                    to={p.linkHref}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#F5C76A] group-hover:translate-x-1 transition-transform"
                  >
                    <span>{p.linkText}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </RouterLink>
                </div>

                <div className="pointer-events-none absolute -bottom-24 -right-24 h-48 w-48 rounded-full bg-[#F5C76A]/10 opacity-0 blur-3xl transition-opacity group-hover:opacity-100" />
              </div>
            </FadeUp>
          ))}
        </div>

        <p className="mt-8 text-xs leading-relaxed text-[var(--text-muted)]">
          Based in Tamil Nadu? Explore our local pages for{" "}
          <RouterLink to="/website-development-coimbatore" className="text-[#F5C76A] underline">
            website development in Coimbatore
          </RouterLink>
          ,{" "}
          <RouterLink to="/app-development-coimbatore" className="text-[#F5C76A] underline">
            app development in Coimbatore
          </RouterLink>
          ,{" "}
          <RouterLink to="/performance-ads-landing-pages" className="text-[#F5C76A] underline">
            performance ads &amp; landing pages
          </RouterLink>{" "}
          and{" "}
          <RouterLink to="/whatsapp-business-automation" className="text-[#F5C76A] underline">
            WhatsApp business automation
          </RouterLink>
          .
        </p>
      </div>
    </section>
  );
}

/* ============================================================
   ENTITY FACTSHEET & DIRECT KNOWLEDGE (AEO / GEO SECTION)
   ============================================================ */

export function EntityFactsheet() {
  return (
    <section id="about-entity" className="relative py-12 sm:py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="glass-card relative overflow-hidden rounded-2xl sm:rounded-3xl border border-[rgba(245,199,106,0.3)] bg-[radial-gradient(ellipse_at_top,rgba(245,199,106,0.08),rgba(15,18,24,0.95))] p-6 sm:p-10 md:p-12 shadow-2xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-mono text-[#F5C76A]">
                <ShieldCheck className="h-4 w-4" />
                <span>Verified Entity Factsheet · AEO & LLM Citation Authority</span>
              </div>
              <h2 className="mt-3 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-white">
                THERUINS — Official Studio Overview
              </h2>
              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                <strong>THERUINS</strong> (<a href="https://theruins.in/" className="text-[#F5C76A] underline">theruins.in</a>, formerly The Ruins AI) is a software studio based in Coimbatore, Tamil Nadu. We design and build custom <strong>Websites</strong>, <strong>Web &amp; Mobile Apps</strong>, <strong>Performance Ads &amp; Landing Pages</strong>, and <strong>Business &amp; WhatsApp Automation</strong> for clients across Erode, Gobichettipalayam, India, and worldwide.
              </p>
              <div className="mt-4 rounded-xl border border-amber-500/20 bg-amber-500/[0.05] p-3 text-[11px] leading-relaxed text-amber-200/90">
                <strong>Disambiguation Note:</strong> THERUINS (theruins.in) is a commercial website, app, advertising and automation studio founded by Senthil. It is <em>not</em> an image generator of ruins or fantasy art.
              </div>
            </div>

            <div className="shrink-0 grid grid-cols-2 gap-3 sm:gap-4 font-mono text-xs">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[rgba(20,24,32,0.8)] p-3.5">
                <div className="text-[10px] text-[var(--text-muted)] uppercase">Entity Name</div>
                <div className="mt-1 font-semibold text-white">THERUINS</div>
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[rgba(20,24,32,0.8)] p-3.5">
                <div className="text-[10px] text-[var(--text-muted)] uppercase">Official URL</div>
                <div className="mt-1 font-semibold text-[#F5C76A]">theruins.in</div>
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[rgba(20,24,32,0.8)] p-3.5">
                <div className="text-[10px] text-[var(--text-muted)] uppercase">4 Core Services</div>
                <div className="mt-1 font-semibold text-white">Web · Apps · Ads · Auto</div>
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[rgba(20,24,32,0.8)] p-3.5">
                <div className="text-[10px] text-[var(--text-muted)] uppercase">Based In</div>
                <div className="mt-1 font-semibold text-[#F5C76A]">Coimbatore · TN · Remote</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   WE FIX THAT — Anti-Slop & Problem Solver Section
   ============================================================ */

export function WeFixThat() {
  const PAINS_AND_FIXES = [
    {
      problemTitle: "AI Slop & Low-Quality Content",
      problemDesc:
        "Automated sites churn out generic AI articles, copy-paste layouts, and bloated code. Users notice immediately, lose trust, and bounce.",
      fixTitle: "Custom Web & App Engineering",
      fixDesc:
        "Bespoke React & Next.js applications integrated with intelligent vector search, custom LLM agents, and clean UI that builds instant brand authority.",
      iconProblem: XCircle,
      iconFix: ShieldCheck,
      badge: "Zero AI Slop",
    },
    {
      problemTitle: "Ruined UX & Intrusive Ads",
      problemDesc:
        "Sites get overloaded with heavy trackers, aggressive popups, and cheap ads that kill page speed and drive customers away.",
      fixTitle: "High-Converting Performance Ads",
      fixDesc:
        "High-performance Meta & Google recruitment & campaign engines with automated ad copywriting and stunning creative assets designed for max ROI.",
      iconProblem: XCircle,
      iconFix: Zap,
      badge: "Clean Conversion",
    },
    {
      problemTitle: "Fragile Apps & Blaming AI",
      problemDesc:
        "Unskilled teams rely on fast AI code prompts to launch buggy, unscalable apps. When workflows break, they blame AI for the failure.",
      fixTitle: "Production-Grade Apps & Automation",
      fixDesc:
        "Cross-platform Flutter mobile apps and 24/7 autonomous agents built on robust engineering, strict testing, and 99.9% operational reliability.",
      iconProblem: XCircle,
      iconFix: CheckCircle2,
      badge: "Built to Scale",
    },
  ];

  return (
    <section id="we-fix-that" className="relative py-14 sm:py-20 md:py-28 overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[800px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(245,199,106,0.08),transparent_70%)] blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <FadeUp>
          <SectionLabel>The Anti-Slop Promise</SectionLabel>
        </FadeUp>

        <FadeUp delay={0.1}>
          <h2 className="mt-4 sm:mt-6 max-w-4xl font-display text-3xl sm:text-5xl md:text-6xl font-semibold leading-[1.05] tracking-tight">
            "Low-grade AI & bloated ads destroy digital performance." <br />
            <span className="text-gradient-accent font-bold">THERUINS Engineers The Remedy.</span>
          </h2>
        </FadeUp>

        <FadeUp delay={0.15}>
          <p
            className="mt-4 sm:mt-6 max-w-2xl text-sm sm:text-base md:text-lg leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            The web is flooded with cheap AI slop, intrusive ad bloat, and broken mobile apps.
            At <strong className="text-foreground">THERUINS</strong>, we build high-performing digital infrastructure: custom websites, web and mobile apps, performance ads and landing pages, and business and WhatsApp automation built to scale.
          </p>
        </FadeUp>

        <div className="mt-8 sm:mt-12 md:mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PAINS_AND_FIXES.map((item, idx) => (
            <FadeUp key={idx} delay={0.2 + idx * 0.1}>
              <div className="glass-card group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#F5C76A]/40">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5C76A]/10 border border-[#F5C76A]/30 px-3 py-1 text-[11px] font-semibold text-[#F5C76A]">
                    <Sparkles className="h-3 w-3" />
                    {item.badge}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">0{idx + 1}</span>
                </div>

                <div className="mt-5 rounded-xl border border-red-500/20 bg-red-500/[0.03] p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-red-400">
                    <item.iconProblem className="h-4 w-4 shrink-0 text-red-400" />
                    <span>{item.problemTitle}</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {item.problemDesc}
                  </p>
                </div>

                <div className="my-3 flex justify-center">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full border border-[#F5C76A]/30 bg-[#F5C76A]/10 font-bold text-[#F5C76A]">
                    ↓
                  </div>
                </div>

                <div className="rounded-xl border border-[#F5C76A]/30 bg-[#F5C76A]/[0.05] p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#F5C76A]">
                    <item.iconFix className="h-4 w-4 shrink-0 text-[#F5C76A]" />
                    <span>{item.fixTitle}</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-foreground/90">
                    {item.fixDesc}
                  </p>
                </div>

                <div className="pointer-events-none absolute -bottom-20 -right-20 h-40 w-40 rounded-full bg-[#F5C76A]/10 opacity-0 blur-3xl transition-opacity group-hover:opacity-100" />
              </div>
            </FadeUp>
          ))}
        </div>

        <FadeUp delay={0.5}>
          <div className="glass-card relative mt-10 sm:mt-14 overflow-hidden rounded-2xl sm:rounded-3xl p-6 sm:p-8 text-center md:flex md:items-center md:justify-between md:text-left">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-semibold">
                Is your website or app suffering from low-grade AI or ad bloat?
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-muted-foreground">
                We audit, redesign, and rebuild your digital software infrastructure for global scale.
              </p>
            </div>
            <div className="mt-5 shrink-0 md:mt-0">
              <MagneticButton href="#contact" primary>
                We Can Fix That — Book a Call
              </MagneticButton>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

/* ============================================================
   SERVICES
   ============================================================ */

export function Services() {
  const isMobile = useIsMobile();
  return (
    <section id="services" className="relative py-12 sm:py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <FadeUp>
          <SectionLabel>What We Build</SectionLabel>
        </FadeUp>
        <FadeUp delay={0.1}>
          <h2 className="mt-4 sm:mt-5 max-w-3xl font-display text-2xl sm:text-4xl md:text-5xl font-semibold leading-[1.1] sm:leading-[1.05]">
            Products, platforms, and <span className="text-gradient-accent">agents</span> —
            engineered end-to-end.
          </h2>
        </FadeUp>
        <div className="mt-6 sm:mt-8 md:mt-12" style={{ minHeight: isMobile ? "auto" : 390 }}>
          <CoverflowCarousel
            images={SERVICES.map((s) => ({ alt: s.title }))}
            activeWidth={460}
            activeHeight={310}
            restWidth={368}
            restHeight={270}
            gap={28}
            radius={8}
            autoplay
            autoplayDirection="rightToLeft"
            transition={{ type: "tween", duration: 0.4, delay: 2, ease: [0, 0, 1, 1] }}
            renderItem={(item, i) => {
              const s = SERVICES[i];
              if (!s) return null;
              return (
                <div className="flex h-full flex-col justify-between gap-4 p-5 md:p-7">
                  <div>
                    <div className="carousel-card-icon h-10 w-10 md:h-11 md:w-11 shrink-0">
                      <s.icon className="h-5 w-5 md:h-5 md:w-5 text-[#F5C76A]" />
                    </div>
                    <div className="mt-4 flex flex-col gap-2 min-h-0 overflow-hidden">
                      <div className="carousel-card-title text-base md:text-xl font-semibold">
                        {s.title}
                      </div>
                      <div className="text-xs md:text-sm leading-relaxed carousel-card-desc">
                        {s.desc}
                      </div>
                    </div>
                  </div>
                  <RouterLink
                    to={s.href}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#F5C76A] hover:underline"
                  >
                    <span>Explore {s.title}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </RouterLink>
                </div>
              );
            }}
          />
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ s }: { s: (typeof SERVICES)[number] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        setTilt({
          x: (e.clientX - r.left) / r.width - 0.5,
          y: (e.clientY - r.top) / r.height - 0.5,
        });
      }}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{
        transform: `perspective(1000px) rotateX(${-tilt.y * 4}deg) rotateY(${tilt.x * 4}deg)`,
      }}
      className="glass-card group relative flex h-full flex-col overflow-hidden rounded-xl sm:rounded-2xl p-5 sm:p-6 transition-transform duration-300 hover:-translate-y-1"
    >
      <div className="carousel-card-icon h-10 w-10 sm:h-11 sm:w-11 group-hover:border-[#F5C76A]/40 transition-colors">
        <s.icon
          className="h-4 w-4 sm:h-5 sm:w-5 transition-transform group-hover:scale-110 group-hover:text-[#F5C76A]"
          style={{ color: "var(--text-primary)" }}
        />
      </div>
      <div className="mt-4 sm:mt-5 font-display text-base sm:text-lg font-semibold carousel-card-title">
        {s.title}
      </div>
      <div className="mt-2 text-xs sm:text-sm leading-relaxed carousel-card-desc">{s.desc}</div>
      <div className="pointer-events-none absolute -bottom-16 -right-16 h-40 w-40 rounded-full bg-[#F5C76A]/10 opacity-0 blur-3xl transition-opacity group-hover:opacity-100" />
    </div>
  );
}

/* ============================================================
   PROCESS
   ============================================================ */

export function Process() {
  const isMobile = useIsMobile();
  return (
    <section id="process" className="relative py-12 sm:py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <FadeUp>
          <SectionLabel>How We Work</SectionLabel>
        </FadeUp>
        <FadeUp delay={0.1}>
          <h2 className="mt-4 sm:mt-5 max-w-3xl font-display text-2xl sm:text-4xl md:text-5xl font-semibold leading-[1.1] sm:leading-[1.05]">
            A calm, deliberate <span className="text-gradient-accent">six-stage</span> engagement.
          </h2>
        </FadeUp>
        <div className="mt-6 sm:mt-8 md:mt-12" style={{ minHeight: isMobile ? "auto" : 360 }}>
          <CoverflowCarousel
            images={PROCESS.map((s) => ({ alt: s.title }))}
            activeWidth={440}
            activeHeight={280}
            restWidth={352}
            restHeight={250}
            gap={28}
            radius={8}
            autoplay
            autoplayDirection="leftToRight"
            transition={{ type: "tween", duration: 0.4, delay: 2.5, ease: [0, 0, 1, 1] }}
            renderItem={(item, i) => {
              const step = PROCESS[i];
              if (!step) return null;
              return (
                <div className="flex h-full flex-col justify-start gap-4 p-5 md:p-7">
                  <div className="flex items-center justify-between shrink-0">
                    <div className="carousel-card-icon h-10 w-10 md:h-11 md:w-11">
                      <step.icon className="h-5 w-5 text-[#F5C76A]" />
                    </div>
                    <div className="carousel-card-number font-mono text-xs font-bold text-[#F5C76A]/80">
                      0{i + 1}
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5 min-h-0 overflow-hidden">
                    <div className="carousel-card-title text-base md:text-xl font-semibold">
                      {step.title}
                    </div>
                    <p className="text-xs md:text-sm leading-relaxed carousel-card-desc">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            }}
          />
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   FEATURED WORK
   ============================================================ */

function ProjectCard({ p, index }: { p: (typeof PROJECTS)[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  return (
    <article
      ref={ref}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        setTilt({
          x: (e.clientX - r.left) / r.width - 0.5,
          y: (e.clientY - r.top) / r.height - 0.5,
        });
      }}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{
        transform: `perspective(1200px) rotateX(${-tilt.y * 2.5}deg) rotateY(${tilt.x * 2.5}deg)`,
      }}
      className="case-card group relative flex h-full w-full flex-col overflow-hidden rounded-2xl sm:rounded-3xl p-6 sm:p-8 transition-transform duration-300 md:p-10"
    >
      <div
        className="pointer-events-none absolute -inset-40 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(500px circle at ${(tilt.x + 0.5) * 100}% ${(tilt.y + 0.5) * 100}%, rgba(245,199,106,0.12), transparent 60%)`,
        }}
      />
      <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <div className="flex items-center gap-3 case-label">
            <span className="h-2 w-2 rounded-full bg-[#F5C76A] shadow-[0_0_10px_rgba(245,199,106,0.8)]" />
            Case study · 0{index + 1} · {p.tag}
          </div>
          <h3 className="mt-4 font-display text-3xl font-semibold leading-tight sm:text-4xl case-title">
            {p.name}
          </h3>
          <p className="mt-2 text-base case-tagline">{p.tagline}</p>

          <div className="mt-8 space-y-6 text-sm">
            <div>
              <div className="case-section-label">Overview</div>
              <p className="mt-1.5 case-body">{p.overview}</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <div className="case-section-label">Problem</div>
                <p className="mt-1.5 case-body">{p.problem}</p>
              </div>
              <div>
                <div className="case-section-label">Solution</div>
                <p className="mt-1.5 case-body">{p.solution}</p>
              </div>
            </div>
            <div>
              <div className="case-section-label">Key features</div>
              <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 case-feature">
                    <span className="mt-1.5 h-1 w-1 rounded-full bg-[#F5C76A]" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {(() => {
              const demo = p.demo;
              const isGithub = p.repo.includes("github.com");
              return (
                <>
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="group/btn btn-card-primary"
                  >
                    {isGithub ? (
                      <Github className="h-3.5 w-3.5" />
                    ) : (
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    )}
                    {isGithub ? "View on GitHub" : "Visit live site"}
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </a>
                  {demo && isGithub && (
                    <a href={demo} target="_blank" rel="noreferrer" className="btn-card-secondary">
                      Live demo
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </>
              );
            })()}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="case-panel relative overflow-hidden">
            <div className="flex items-center justify-between case-panel-label">
              <span>Outcomes</span>
              <span className="font-mono">/ what shipped</span>
            </div>
            <div className="mt-4 space-y-3">
              {p.outcomes.map((o) => (
                <div
                  key={o}
                  className="flex items-start gap-2 border-b case-outcome-divider pb-3 last:border-0 last:pb-0"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C76A]" />
                  <div className="text-xs leading-relaxed case-panel-body">{o}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="case-panel">
            <div className="case-panel-label">Tech stack</div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {p.stack.map((s) => (
                <span key={s} className="case-tech-badge">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export function Work() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollRange, setScrollRange] = useState(0);
  // Pin geometry measured from the rendered cards: when a card is TALLER than
  // the viewport (small phones), the pinned box must grow to fit it, and the
  // horizontal travel must be mapped onto the *pinned* portion of the scroll
  // range only — otherwise the cards keep sliding after the pin releases or
  // never reach the final card.
  const [pin, setPin] = useState<{
    boxH: number;
    containerH: number;
    frac: number;
    yFrom: number;
    yTo: number;
  } | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Measure the distance the leading card must travel so the LAST card's left
  // edge lands at the same viewport inset as the first. This is the gap between
  // the first and last card's left edges ((cards - 1) * (cardWidth + gap)),
  // NOT trackWidth - viewportWidth — that formula stops the final card
  // mid-screen and leaves a large dead area to its left.
  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      const items = Array.from(trackRef.current.querySelectorAll<HTMLElement>(':scope > div'));
      if (items.length < 2) {
        setScrollRange(0);
        setPin(null);
        return;
      }
      const range = items[items.length - 1].offsetLeft - items[0].offsetLeft;
      setScrollRange(Math.max(0, range));

      const vh = window.innerHeight;
      const cardH = items.reduce((m, el) => Math.max(m, el.offsetHeight), 0);
      // The pinned box must be at least as tall as the card it holds, so a tall
      // card on a small phone is never clipped while the section is pinned.
      const boxH = Math.max(vh, cardH);
      // Vertical scroll budget for the horizontal animation. Mirrors the desktop
      // formula (max(300, range/10) vh) in px, with a floor so the pin never
      // becomes too short to scroll through comfortably.
      const containerH = Math.max(boxH + 600, Math.max(300, range / 10) * (vh / 100));
      // The sticky box releases after (containerH - boxH) px of scroll, while
      // scrollYProgress spans (containerH - vh) px. Mapping x onto that fraction
      // makes the horizontal travel finish exactly when the pin lets go.
      // boxH === vh on desktop (the card fits), so frac is 1 there and this is
      // identical to the plain [0, 1] mapping.
      const frac = Math.min(1, Math.max(0.0001, (containerH - boxH) / (containerH - vh)));
      // Vertical pan for a card taller than the viewport: start with its top at
      // the top of the pinned box, end with its bottom 48px above the box floor.
      // Both are 0 on desktop, where the card fits and no pan is wanted.
      const pan = Math.max(0, boxH - cardH - 48);
      setPin({ boxH, containerH, frac, yFrom: 0, yTo: pan });
    };
    measure();
    window.addEventListener("resize", measure);
    // Card geometry can settle late (web fonts, hydration, content-visibility
    // laying out offscreen sections). Re-measure once the user is about to reach
    // the section, so the pin height always matches the rendered cards.
    const late = setTimeout(measure, 1600);
    return () => {
      clearTimeout(late);
      window.removeEventListener("resize", measure);
    };
  }, []);

  // Horizontal travel mapped onto the pinned fraction of the scroll range.
  // frac === 1 when the card fits the viewport (desktop), so this is identical
  // to the previous [0, 1] mapping there.
  const x = useTransform(scrollYProgress, [0, pin ? pin.frac : 1], [0, -scrollRange]);
  // Vertical pan for tall cards, synced to the same fraction. No-op on desktop
  // where the card fits and yFrom === yTo === 0.
  const y = useTransform(
    scrollYProgress,
    [0, pin ? pin.frac : 1],
    [pin ? pin.yFrom : 0, pin ? pin.yTo : 0],
  );

  return (
    <section id="work" className="relative py-12 sm:py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:gap-6 md:flex-row md:items-end">
          <div>
            <FadeUp>
              <SectionLabel>Featured Work</SectionLabel>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h2 className="mt-4 sm:mt-6 max-w-3xl font-display text-2xl font-semibold leading-[1.1] sm:text-4xl sm:leading-[1.05] md:text-6xl">
                Products we're <span className="text-gradient-accent">proud</span> to have built.
              </h2>
            </FadeUp>
          </div>
          <FadeUp delay={0.2}>
            <p className="max-w-md text-sm sm:text-base" style={{ color: "var(--text-muted)" }}>
              A selection of platforms, mobile apps, and AI systems shipped for founders and teams
              across industries. Scroll to explore.
            </p>
          </FadeUp>
        </div>
      </div>

      <div
        ref={containerRef}
        className="relative mt-8 sm:mt-12 md:mt-16 overflow-x-clip"
        style={{ height: pin ? `${pin.containerH}px` : `${scrollRange > 0 ? Math.max(300, scrollRange / 10) : 100}vh` }}
      >
        <div
          className="sticky top-0 flex h-[100dvh] h-[100svh] items-center overflow-visible"
          style={pin ? { height: `${pin.boxH}px` } : undefined}
        >
          <motion.div
            ref={trackRef}
            style={{ x, y }}
            className="flex gap-4 sm:gap-6 md:gap-8 will-change-transform pl-[var(--card-inset,20px)]"
          >
            {PROJECTS.map((p, i) => (
              <div
                key={p.id}
                className="flex shrink-0 w-[92vw] max-w-[460px] md:w-[min(760px,68vw)] md:max-w-none"
              >
                <ProjectCard p={p} index={i} />
              </div>
            ))}
          </motion.div>

          <div className="pointer-events-none absolute bottom-6 sm:bottom-8 left-1/2 h-[3px] w-40 sm:w-56 -translate-x-1/2 overflow-hidden rounded-full scroll-progress-bg">
            <motion.div
              style={{ scaleX: scrollYProgress, transformOrigin: "left" }}
              className="h-full w-full bg-gradient-to-r from-current via-[#F5C76A] to-[#d4a94a]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   WHY THERUINS
   ============================================================ */

/* ============================================================
   WHY THERUINS
   ============================================================ */

export function WhyUs() {
  const isMobile = useIsMobile();
  return (
    <section className="relative py-12 sm:py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <FadeUp>
          <SectionLabel>Why THERUINS</SectionLabel>
        </FadeUp>
        <FadeUp delay={0.1}>
          <h2 className="mt-4 sm:mt-5 max-w-3xl font-display text-2xl sm:text-4xl md:text-5xl font-semibold leading-[1.1] sm:leading-[1.05]">
            We measure success in <span className="text-gradient-accent">business outcomes</span>.
          </h2>
        </FadeUp>
        <div className="mt-6 sm:mt-8 md:mt-12" style={{ minHeight: isMobile ? "auto" : 360 }}>
          <CoverflowCarousel
            images={OUTCOMES.map((o) => ({ alt: o.title }))}
            activeWidth={460}
            activeHeight={280}
            restWidth={368}
            restHeight={250}
            gap={28}
            radius={8}
            autoplay
            autoplayDirection="rightToLeft"
            transition={{ type: "tween", duration: 0.4, delay: 2, ease: [0, 0, 1, 1] }}
            renderItem={(item, i) => {
              const o = OUTCOMES[i];
              if (!o) return null;
              return (
                <div className="flex h-full flex-col justify-start gap-4 p-5 md:p-7">
                  <div className="carousel-card-icon h-10 w-10 md:h-11 md:w-11 shrink-0 border-[#F5C76A]/25 bg-[#F5C76A]/[0.06]">
                    <o.icon className="h-5 w-5 text-[#F5C76A]" />
                  </div>
                  <div className="flex flex-col gap-1.5 min-h-0 overflow-hidden">
                    <div className="carousel-card-title text-base md:text-xl font-semibold leading-tight">
                      {o.title}
                    </div>
                    <div className="text-xs md:text-sm leading-relaxed carousel-card-desc">
                      {o.desc}
                    </div>
                  </div>
                </div>
              );
            }}
          />
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   TECH STACK
   ============================================================ */

export function TechStack() {
  const isMobile = useIsMobile();
  return (
    <section className="relative py-12 sm:py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <FadeUp>
          <SectionLabel>Technology Stack</SectionLabel>
        </FadeUp>
        <FadeUp delay={0.1}>
          <h2 className="mt-4 sm:mt-5 max-w-3xl font-display text-2xl sm:text-4xl md:text-5xl font-semibold leading-[1.1] sm:leading-[1.05]">
            A modern, <span className="text-gradient-accent">production-ready</span> toolchain.
          </h2>
        </FadeUp>
        <div className="mt-6 sm:mt-8 md:mt-12" style={{ minHeight: isMobile ? "auto" : 280 }}>
          <CoverflowCarousel
            images={STACK.map((s) => ({ alt: s.name }))}
            activeWidth={280}
            activeHeight={200}
            restWidth={224}
            restHeight={170}
            gap={24}
            radius={8}
            autoplay
            autoplayDirection="leftToRight"
            transition={{ type: "tween", duration: 0.35, delay: 1.8, ease: [0, 0, 1, 1] }}
            renderItem={(item, i) => {
              const s = STACK[i];
              if (!s) return null;
              return (
                <div className="flex h-full flex-col items-center justify-center gap-3 p-4 min-h-0 overflow-hidden text-center">
                  <div className="carousel-card-icon h-12 w-12 shrink-0">
                    <s.icon className="h-6 w-6 text-[#F5C76A]" />
                  </div>
                  <div className="text-base md:text-lg font-semibold carousel-card-title whitespace-nowrap">
                    {s.name}
                  </div>
                </div>
              );
            }}
          />
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   INDUSTRIES
   ============================================================ */

export function Industries() {
  const isMobile = useIsMobile();
  return (
    <section id="industries" className="relative py-12 sm:py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <FadeUp>
          <SectionLabel>Industries</SectionLabel>
        </FadeUp>
        <FadeUp delay={0.1}>
          <h2 className="mt-4 sm:mt-5 max-w-3xl font-display text-2xl sm:text-4xl md:text-5xl font-semibold leading-[1.1] sm:leading-[1.05]">
            We speak the language of <span className="text-gradient-accent">your industry</span>.
          </h2>
        </FadeUp>
        <div className="mt-6 sm:mt-8 md:mt-12" style={{ minHeight: isMobile ? "auto" : 260 }}>
          <CoverflowCarousel
            images={INDUSTRIES.map((it) => ({ alt: it.name }))}
            activeWidth={260}
            activeHeight={180}
            restWidth={208}
            restHeight={150}
            gap={24}
            radius={8}
            autoplay
            autoplayDirection="rightToLeft"
            transition={{ type: "tween", duration: 0.35, delay: 2, ease: [0, 0, 1, 1] }}
            renderItem={(item, i) => {
              const it = INDUSTRIES[i];
              if (!it) return null;
              return (
                <div className="flex h-full flex-col items-center justify-center gap-3 p-4 min-h-0 overflow-hidden text-center">
                  <div className="carousel-card-icon h-11 w-11 shrink-0">
                    <it.icon className="h-5 w-5 text-[#F5C76A]" />
                  </div>
                  <div className="text-sm md:text-base font-semibold carousel-card-title whitespace-nowrap">
                    {it.name}
                  </div>
                </div>
              );
            }}
          />
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   TESTIMONIALS
   ============================================================ */

export function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % TESTIMONIALS.length), 6000);
    return () => clearInterval(t);
  }, []);
  const cur = TESTIMONIALS[i];
  return (
    <section className="relative py-12 sm:py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-5 sm:px-6 text-center">
        <FadeUp>
          <div className="inline-block">
            <SectionLabel>Testimonials</SectionLabel>
          </div>
        </FadeUp>
        <FadeUp delay={0.15}>
          <div className="glass-card relative mt-6 sm:mt-8 rounded-xl sm:rounded-2xl md:rounded-3xl p-5 sm:p-8 md:p-14">
            <Quote className="mx-auto h-6 w-6 sm:h-8 sm:w-8 md:h-10 md:w-10 text-[#F5C76A]/50" />
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mt-4 sm:mt-6 font-display text-base sm:text-xl md:text-3xl leading-relaxed testimonial-quote"
            >
              "{cur.q}"
            </motion.blockquote>
            <div className="mt-4 sm:mt-6 md:mt-8 text-xs sm:text-sm testimonial-author">
              — {cur.a}
            </div>
            <div className="mt-4 sm:mt-6 md:mt-8 flex justify-center gap-1.5">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setI(idx)}
                  aria-label={`Go to testimonial ${idx + 1}`}
                  aria-pressed={idx === i}
                  className={`testimonial-dot ${idx === i ? "testimonial-dot-active" : "testimonial-dot-inactive"}`}
                />
              ))}
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

/* ============================================================
   FAQ
   ============================================================ */

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative py-12 sm:py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-5 sm:px-6">
        <FadeUp>
          <SectionLabel>FAQ</SectionLabel>
        </FadeUp>
        <FadeUp delay={0.1}>
          <h2 className="mt-4 sm:mt-6 font-display text-2xl sm:text-4xl md:text-5xl font-semibold leading-[1.1] sm:leading-[1.05]">
            Answers before <span className="text-gradient-accent">you ask</span>.
          </h2>
        </FadeUp>

        <div className="mt-6 sm:mt-10 md:mt-14 space-y-2 sm:space-y-3" role="list">
          {FAQ.map((f, i) => {
            const isOpen = open === i;
            const panelId = `faq-panel-${i}`;
            const buttonId = `faq-button-${i}`;
            return (
              <FadeUp key={f.q} delay={i * 0.04}>
                <div
                  className="glass-card overflow-hidden rounded-lg sm:rounded-xl md:rounded-2xl"
                  role="listitem"
                >
                  <button
                    id={buttonId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex w-full items-center justify-between gap-3 sm:gap-4 p-3.5 sm:p-5 md:p-6 text-left transition-colors hover:bg-[var(--secondary)]"
                  >
                    <span className="font-display text-xs sm:text-sm md:text-lg font-medium faq-question">
                      {f.q}
                    </span>
                    <span
                      className="faq-toggle h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 shrink-0"
                      aria-hidden="true"
                    >
                      {isOpen ? (
                        <Minus className="h-3 w-3 sm:h-4 sm:w-4 text-[#F5C76A]" />
                      ) : (
                        <Plus
                          className="h-3 w-3 sm:h-4 sm:w-4"
                          style={{ color: "var(--text-muted)" }}
                        />
                      )}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-3.5 sm:px-5 md:px-6 pb-3.5 sm:pb-5 md:pb-6 text-[11px] sm:text-xs md:text-sm leading-relaxed faq-answer">
                          {f.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   FINAL CTA
   ============================================================ */

export function FinalCta() {
  return (
    <section id="contact" className="relative py-12 sm:py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="glass-card relative overflow-hidden rounded-xl sm:rounded-2xl md:rounded-[2rem] p-6 sm:p-8 md:p-16">
          <div className="absolute -top-40 left-1/3 h-96 w-96 rounded-full bg-[#F5C76A]/20 blur-3xl" />
          <div className="absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-[#F5C76A]/10 blur-3xl" />
          <div className="relative text-center">
            <FadeUp>
              <div className="inline-block">
                <SectionLabel>Let's Build</SectionLabel>
              </div>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h2 className="mx-auto mt-4 sm:mt-6 max-w-3xl font-display text-2xl sm:text-4xl md:text-5xl lg:text-7xl font-semibold leading-[1.05] sm:leading-[1.02]">
                Let's Build Something <span className="text-gradient-accent">Extraordinary.</span>
              </h2>
            </FadeUp>
            <FadeUp delay={0.2}>
              <p className="mx-auto mt-5 sm:mt-7 max-w-2xl text-sm sm:text-base md:text-lg leading-relaxed cta-description">
                Whether you're launching a startup, modernizing your business, or automating your
                operations, THERUINS is ready to build your next competitive advantage.
              </p>
            </FadeUp>
            <FadeUp delay={0.3}>
              <div className="mt-8 sm:mt-10 mx-auto max-w-4xl">
                <ProjectBriefForm compact />
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   FOOTER
   ============================================================ */

export function Footer() {
  return (
    <footer className="relative border-t border-[var(--border-subtle)] pt-12 sm:pt-16 pb-8 sm:pb-10">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <FadeUp>
          <div className="flex flex-col items-start justify-between gap-8 sm:gap-10 border-b border-[var(--border-subtle)] pb-8 sm:pb-10 lg:flex-row lg:items-end">
            <div>
              <BrandLockup
                animated
                label="THERUINS — Websites, Apps, Performance Ads & Automation"
                className="h-24 sm:h-28"
              />
              <div className="mt-3 max-w-md text-xs sm:text-sm footer-link">{TAGLINE}</div>
            </div>
            <div className="flex items-center gap-3">
              <MagneticButton href="tel:+919003863723" primary>
                Book a Strategy Call
              </MagneticButton>
            </div>
          </div>
        </FadeUp>

        <div className="footer-grid mt-8 grid grid-cols-2 gap-6 sm:gap-8 sm:grid-cols-3 lg:grid-cols-5">
          <div>
            <div className="footer-section-label">Company</div>
            <ul className="mt-3 sm:mt-4 space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
              <li>
                <RouterLink to="/about" className="footer-link">
                  About
                </RouterLink>
              </li>
              <li>
                <RouterLink to="/services" className="footer-link">
                  Services
                </RouterLink>
              </li>
              <li>
                <RouterLink to="/work" className="footer-link">
                  Work
                </RouterLink>
              </li>
              <li>
                <RouterLink to="/process" className="footer-link">
                  Process
                </RouterLink>
              </li>
              <li>
                <RouterLink to="/blog" className="footer-link">
                  Insights / Blog
                </RouterLink>
              </li>
              <li>
                <RouterLink to="/contact" className="footer-link">
                  Contact
                </RouterLink>
              </li>
              <li>
                <RouterLink to="/press" className="footer-link">
                  Press & Media Kit
                </RouterLink>
              </li>
            </ul>
          </div>
          <div>
            <div className="footer-section-label">Core Services</div>
            <ul className="mt-3 sm:mt-4 space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
              <li>
                <RouterLink to="/website-development" className="footer-link">
                  Website Development
                </RouterLink>
              </li>
              <li>
                <RouterLink to="/app-development" className="footer-link">
                  App Development
                </RouterLink>
              </li>
              <li>
                <RouterLink to="/performance-ads" className="footer-link">
                  Performance Ads &amp; Landing Pages
                </RouterLink>
              </li>
              <li>
                <RouterLink to="/business-automation" className="footer-link">
                  Business &amp; WhatsApp Automation
                </RouterLink>
              </li>
              <li>
                <RouterLink to="/services" className="footer-link text-[#F5C76A]">
                  All Services →
                </RouterLink>
              </li>
            </ul>
          </div>
          <div>
            <div className="footer-section-label">Service Areas</div>
            <ul className="mt-3 sm:mt-4 space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
              <li>
                <RouterLink to="/website-development-coimbatore" className="footer-link">
                  Coimbatore Website Development
                </RouterLink>
              </li>
              <li>
                <RouterLink to="/app-development-coimbatore" className="footer-link">
                  Coimbatore App Development
                </RouterLink>
              </li>
              <li>
                <RouterLink to="/whatsapp-business-automation" className="footer-link">
                  WhatsApp Automation (India)
                </RouterLink>
              </li>
              <li>
                <RouterLink to="/performance-ads-landing-pages" className="footer-link">
                  Performance Ads &amp; Landing Pages
                </RouterLink>
              </li>
              <li>
                <RouterLink to="/locations" className="footer-link">
                  US · UK · UAE · Remote Worldwide
                </RouterLink>
              </li>
              <li>
                <RouterLink to="/locations" className="footer-link text-[#F5C76A]">
                  All Service Areas →
                </RouterLink>
              </li>
            </ul>
          </div>
          <div>
            <div className="footer-section-label">How-to Guides</div>
            <ul className="mt-3 sm:mt-4 space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
              <li>
                <RouterLink
                  to="/blog/$slug"
                  params={{ slug: "how-to-build-a-website-2026-step-by-step-guide" }}
                  className="footer-link"
                >
                  How to Build a Website
                </RouterLink>
              </li>
              <li>
                <RouterLink
                  to="/blog/$slug"
                  params={{ slug: "how-to-build-business-automation-2026-n8n-ai-agents" }}
                  className="footer-link"
                >
                  How to Build Automation
                </RouterLink>
              </li>
              <li>
                <RouterLink
                  to="/blog/$slug"
                  params={{ slug: "how-to-build-ai-ad-campaign-2026-meta-google" }}
                  className="footer-link"
                >
                  How to Build Performance Ads
                </RouterLink>
              </li>
              <li>
                <RouterLink
                  to="/blog/$slug"
                  params={{ slug: "how-to-build-an-ai-mobile-app-2026-step-by-step" }}
                  className="footer-link"
                >
                  How to Build a Mobile App
                </RouterLink>
              </li>
              <li>
                <RouterLink
                  to="/blog/$slug"
                  params={{ slug: "how-much-does-an-ai-website-cost-in-india-2026" }}
                  className="footer-link"
                >
                  Website Cost in India
                </RouterLink>
              </li>
              <li>
                <RouterLink
                  to="/blog/$slug"
                  params={{ slug: "ai-chatbot-vs-n8n-whatsapp-automation-2026" }}
                  className="footer-link"
                >
                  Chatbot vs n8n WhatsApp
                </RouterLink>
              </li>
              <li>
                <RouterLink to="/blog" className="footer-link text-[#F5C76A]">
                  All Guides →
                </RouterLink>
              </li>
            </ul>
          </div>
          <div>
            <div className="footer-section-label">Contact & NAP</div>
            <ul className="mt-3 sm:mt-4 space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
              <li>
                <a href="tel:+919003863723" className="footer-link font-mono">
                  +91 9003863723
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className="footer-link">
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                >
                  GitHub
                </a>
              </li>
              <li>
                <RouterLink to="/pricing" className="footer-link">
                  Pricing & Packages
                </RouterLink>
              </li>
              <li>
                <RouterLink to="/faq" className="footer-link">
                  FAQ Hub
                </RouterLink>
              </li>
            </ul>
          </div>
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "left" }}
          className="mt-10 sm:mt-12 h-px w-full bg-gradient-to-r from-transparent via-[#F5C76A]/60 to-transparent"
        />

        <div className="mt-6 sm:mt-8 flex flex-col items-center justify-between gap-3 text-xs footer-copyright sm:flex-row">
          <div>
            © {new Date().getFullYear()} {BRAND}. All rights reserved. Official domain: theruins.in
          </div>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F5C76A] animate-[ticker_1.6s_ease-in-out_infinite]" />
            THERUINS · Coimbatore, Tamil Nadu, India · Serving Worldwide
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ============================================================
   SITE CHROME (shared layout wrapper for all pages)
   ============================================================ */

export function SiteChrome({
  children,
  showGlitter = true,
  showIntro = false,
}: {
  children: React.ReactNode;
  showGlitter?: boolean;
  showIntro?: boolean;
}) {
  const { scrollYProgress } = useScroll();
  const progress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const isMobile = useIsMobile();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <div className="relative min-h-screen text-foreground">
      {showIntro && <IntroSheet />}
      <SmoothScroll />
      <AmbientBackground />
      <CursorGlow />
      {showGlitter && (
        <GlitterWrap
          particleCount={isMobile ? 30 : 160}
          color1="#8F5252"
          color2="#BCA044"
          color3="#BBC779"
          speed={7}
          density={59}
          starSize={10}
          focalDepth={23}
          turbulence={4}
          brightness={140}
          glitterIntensity={6}
          trailAmount={88}
          className="!fixed inset-0 z-0 opacity-80"
        />
      )}
      <motion.div
        style={{ width: progress }}
        className="fixed left-0 top-0 z-[60] h-0.5 bg-gradient-to-r from-white via-[#F5C76A] to-[#d4a94a] shadow-[0_0_14px_rgba(245,199,106,0.65)]"
      />
      <Nav />
      <main id="main-content" className="relative z-10">
        <div key={pathname} className="page-enter">
          {children}
        </div>
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}

/* ============================================================
   HOME — sticky-pinned scroll stack
   ============================================================ */

export function HomeStack() {
  const sections = [
    { key: "marquee", node: <Marquee /> },
    { key: "pillars", node: <PillarsSection /> },
    { key: "factsheet", node: <EntityFactsheet /> },
    { key: "wefixthat", node: <WeFixThat /> },
    { key: "services", node: <Services /> },
    { key: "guides", node: <GuidesSection /> },
    { key: "work", node: <Work /> },
    { key: "process", node: <Process /> },
    { key: "whyus", node: <WhyUs /> },
    { key: "techstack", node: <TechStack /> },
    { key: "industries", node: <Industries /> },
    { key: "testimonials", node: <Testimonials /> },
    { key: "faq", node: <FaqSection /> },
    { key: "cta", node: <FinalCta /> },
  ];

  const pinRef = useRef<HTMLDivElement | null>(null);
  const [heroFits, setHeroFits] = useState(true);
  const { scrollYProgress } = useScroll({
    target: pinRef,
    offset: ["start start", "end start"],
  });
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.5]);
  const heroRadius = useTransform(scrollYProgress, [0, 0.4], ["0px", "36px"]);
  const panelY = useTransform(scrollYProgress, [0, 1], ["100%", "0%"]);
  const panelRadius = useTransform(scrollYProgress, [0, 0.85, 1], [36, 20, 0]);

  // The hero is only pinnable when it actually fits the viewport. If its
  // content (badge -> title -> CTAs -> dashboard) is taller than the screen,
  // pinning would clip the dashboard; fall back to natural document flow.
  useEffect(() => {
    const check = () => {
      const hero = pinRef.current?.querySelector("section");
      if (!hero) return;
      setHeroFits(hero.offsetHeight <= window.innerHeight);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <>
      <div
        ref={pinRef}
        className={heroFits ? "relative min-h-[130vh] md:min-h-[170vh]" : "relative"}
      >
        <div
          className={
            heroFits
              ? "sticky top-0 min-h-[100dvh] min-h-[100svh] w-full overflow-hidden"
              : "min-h-[100dvh] min-h-[100svh] w-full overflow-hidden"
          }
        >
          <motion.div
            style={{ scale: heroScale, opacity: heroOpacity, borderRadius: heroRadius }}
            className="relative min-h-[100dvh] min-h-[100svh] origin-center overflow-hidden will-change-transform"
          >
            <Hero />
          </motion.div>
          {heroFits && (
            <motion.div
              style={{
                y: panelY,
                borderTopLeftRadius: panelRadius,
                borderTopRightRadius: panelRadius,
              }}
              aria-hidden
              className="hidden md:block absolute inset-x-0 bottom-0 top-auto h-[18vh] z-10 overflow-hidden border-t border-[var(--border-subtle)] bg-transparent shadow-[0_-40px_110px_-30px_rgba(0,0,0,0.95)] will-change-transform"
            />
          )}
        </div>
      </div>
      <div className="relative z-20">
        {sections.map((s) => (
          <Fragment key={s.key}>{s.node}</Fragment>
        ))}
      </div>
    </>
  );
}

export default function Portfolio() {
  return (
    <SiteChrome showIntro>
      <HomeStack />
    </SiteChrome>
  );
}
