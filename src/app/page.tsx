"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import {
  ArrowRight,
  BarChart3,
  Users,
  Zap,
  CheckCircle,
  Star,
  FileText,
  TrendingUp,
  MessageSquare,
  ChevronDown,
  Phone,
  Menu,
  X,
  Check,
} from "lucide-react";

const APP_URL = "https://workspace.revgrow.app";

/* ─── DATA ─── */

const SERVICES = [
  {
    num: "01",
    icon: BarChart3,
    title: "Deal",
    titleAccent: "Pipeline",
    desc: "Visual kanban boards with drag-and-drop deal tracking, probability scoring, and weighted forecasts.",
  },
  {
    num: "02",
    icon: Users,
    title: "Client",
    titleAccent: "Portal",
    desc: "Give every client their own login to check status, upload documents, and message your team.",
  },
  {
    num: "03",
    icon: Zap,
    title: "Smart",
    titleAccent: "Automations",
    desc: "Trigger workflows on deal stage changes, form submissions, and scheduled events.",
  },
  {
    num: "04",
    icon: MessageSquare,
    title: "Built-in",
    titleAccent: "Messaging",
    desc: "Real-time chat between your team and clients. No more scattered email threads.",
  },
];

const FEATURES = [
  {
    icon: BarChart3,
    tag: "Pipeline Management",
    title: "Every Deal",
    titleAccent: "Tracked & Visible",
    desc: "Drag deals across stages on a visual kanban board. Probability scoring and weighted forecasts tell you exactly where revenue stands — no guesswork.",
    checks: [
      "Weighted revenue forecasts",
      "Automatic stage tracking",
      "Win rate analytics at a glance",
    ],
    imgLabel: "Pipeline View",
  },
  {
    icon: Users,
    tag: "Client Experience",
    title: "One Portal",
    titleAccent: "For Every Client",
    desc: "Each client gets a branded login where they upload documents, check project status, and message your team. No more chasing emails or missing files.",
    checks: [
      "Branded client login",
      "Secure document uploads",
      "Real-time status updates",
    ],
    imgLabel: "Client Portal",
  },
  {
    icon: TrendingUp,
    tag: "Revenue Intelligence",
    title: "Numbers That",
    titleAccent: "Actually Help",
    desc: "Pipeline value, close rates, monthly trends, and deal velocity — all in one dashboard. Make decisions backed by real data instead of gut feelings.",
    checks: [
      "Monthly revenue trends",
      "Deal velocity tracking",
      "Forecast accuracy scoring",
    ],
    imgLabel: "Analytics Dashboard",
  },
];

const STEPS = [
  {
    num: "01",
    title: "Pick Your Plan",
    desc: "Choose the plan that fits your team size. Every plan starts with a 14-day free trial — no credit card required.",
  },
  {
    num: "02",
    title: "Set Up Your Workspace",
    desc: "Name your org, invite your team, and build your first pipeline. The whole thing takes about five minutes.",
  },
  {
    num: "03",
    title: "Start Closing Deals",
    desc: "Your CRM is live. Track deals, invite clients to their portal, and start growing revenue from day one.",
  },
];

const PRICING = [
  {
    name: "For Starter",
    price: "49",
    period: "/monthly",
    desc: "For solo operators getting organized.",
    features: [
      "Up to 200 contacts",
      "1 pipeline",
      "Client portal",
      "Document management",
      "Email support",
    ],
    cta: "Get Started",
    href: `${APP_URL}/start`,
    popular: false,
  },
  {
    name: "For Team or Start-up",
    price: "149",
    period: "/monthly",
    badge: "Most Popular",
    desc: "For growing teams that need the full toolkit.",
    features: [
      "Includes Everything in Starter",
      "Unlimited contacts",
      "Unlimited pipelines",
      "Activity timeline",
      "Deal tracking + forecasts",
      "Automations",
      "Team management",
      "Priority support",
    ],
    cta: "Get Started",
    href: `${APP_URL}/start`,
    popular: true,
  },
  {
    name: "For Enterprise",
    price: "349",
    period: "/monthly",
    badge: "25% Off",
    desc: "For teams that need everything, plus dedicated support.",
    features: [
      "Includes Everything in Team",
      "API access",
      "Advanced reporting",
      "Custom permissions",
      "Dedicated onboarding",
      "SLA guarantee",
    ],
    cta: "Get Started",
    href: `${APP_URL}/book`,
    popular: false,
  },
];

const TESTIMONIALS = [
  {
    quote:
      "We ditched three separate tools and switched to RevGrow. Our team onboarded in a day and our close rate went up 23%.",
    name: "Marcus Daniels",
    role: "Operations Lead, BrightPath Consulting",
  },
  {
    quote:
      "The client portal alone saved us 10+ hours a week. Clients upload their own docs and check status without emailing us.",
    name: "Priya Sharma",
    role: "Founder, Vertex Financial",
  },
  {
    quote:
      "We finally know exactly where every deal stands. The pipeline view and activity feed changed how we run our business.",
    name: "Jordan Kim",
    role: "CEO, Outbound Labs",
  },
];

const FAQ = [
  {
    q: "What services does RevGrow offer?",
    a: "RevGrow is an all-in-one CRM with deal pipeline management, client portals, document management, activity tracking, automations, SMS, email campaigns, invoicing, and more — everything a service business needs to grow.",
  },
  {
    q: "How can I get started with RevGrow?",
    a: "Getting started is easy! Sign up for a free 14-day trial — no credit card required. Your workspace will be ready in under 5 minutes, and our team is here to help if you need onboarding support.",
  },
  {
    q: "Can my clients see my internal notes or pipeline?",
    a: "No. The client portal is completely separate from your internal workspace. Clients only see what you explicitly share with them — documents, status updates, and messages.",
  },
  {
    q: "Do you offer custom integrations?",
    a: "Yes. Our Enterprise plan includes API access for custom integrations. We also have built-in integrations with popular tools like Twilio, Stripe, and Google Calendar.",
  },
  {
    q: "What happens when my trial ends?",
    a: "You'll be prompted to choose a plan. Your data stays safe — we never delete it. If you need more time to decide, just reach out and we'll extend your trial.",
  },
];

const WHY_CHOOSE = [
  {
    title: "Built for Service Teams",
    desc: "Not another bloated enterprise CRM. RevGrow is purpose-built for agencies, consultants, and service businesses that move fast.",
  },
  {
    title: "One Tool, Not Five",
    desc: "Pipeline, portal, messaging, docs, invoicing — all in one workspace. Stop paying for tools that don't talk to each other.",
  },
  {
    title: "Results in Week One",
    desc: "Teams that switch to RevGrow see measurable improvements in close rate, response time, and client satisfaction within days.",
  },
];

/* ─── COMPONENT ─── */

export default function HomePage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-body">
      {/* ═══════════ FLOATING NAV ═══════════ */}
      <header
        className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-light/95 shadow-lg shadow-dark/5 backdrop-blur-md"
            : "bg-light/80 backdrop-blur-sm"
        } rounded-full px-3 py-2`}
      >
        <div className="flex items-center gap-1">
          <Link href="/" className="flex items-center gap-2 px-4">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary">
              <span className="text-xs font-extrabold text-light">R</span>
            </div>
            <span className="text-base font-bold text-dark tracking-tight">
              RevGrow
            </span>
          </Link>

          <nav className="hidden md:flex items-center">
            {[
              { label: "Features", href: "#features" },
              { label: "Services", href: "#services" },
              { label: "Pricing", href: "#pricing" },
              { label: "FAQ", href: "#faq" },
            ].map((item, i) => (
              <span key={item.label} className="flex items-center">
                {i > 0 && (
                  <span className="text-muted mx-1 text-xs select-none">
                    &bull;
                  </span>
                )}
                <a
                  href={item.href}
                  className="px-3 py-1.5 text-sm font-medium text-dark-light hover:text-dark transition-colors"
                >
                  {item.label}
                </a>
              </span>
            ))}
          </nav>

          <a
            href={`${APP_URL}/book`}
            className="hidden md:inline-flex items-center gap-2 rounded-full bg-dark text-light px-5 py-2.5 text-sm font-semibold transition-all hover:bg-dark/90 ml-2"
          >
            <Phone className="h-3.5 w-3.5" />
            Book a Call
          </a>

          <button
            className="md:hidden px-3 text-dark"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile dropdown */}
        {mobileOpen && (
          <div className="md:hidden mt-2 pb-4 px-4 space-y-3 border-t border-border-subtle pt-3">
            {["Features", "Services", "Pricing", "FAQ"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMobileOpen(false)}
                className="block text-sm font-medium text-dark-light"
              >
                {item}
              </a>
            ))}
            <a
              href={`${APP_URL}/book`}
              className="inline-flex items-center gap-2 rounded-full bg-dark text-light px-5 py-2.5 text-sm font-semibold"
            >
              <Phone className="h-3.5 w-3.5" />
              Book a Call
            </a>
          </div>
        )}
      </header>

      {/* ═══════════ HERO ═══════════ */}
      <section className="relative overflow-hidden rounded-b-[60px] bg-gradient-to-r from-secondary/10 to-body pt-36 pb-24 md:pt-48 md:pb-36">
        {/* Gradient blobs */}
        <div className="absolute -bottom-20 -left-[25%] w-[50vw] h-[50vw] rounded-full blob-purple pointer-events-none" />
        <div className="absolute -bottom-20 -right-[25%] w-[50vw] h-[50vw] rounded-full blob-orange pointer-events-none" />
        <div className="absolute -top-[30%] left-1/2 -translate-x-1/2 w-[55vw] h-[55vw] rounded-full blob-yellow pointer-events-none" />

        {/* Grid bg */}
        <div className="absolute inset-0 grid-bg pointer-events-none" />

        <div className="relative mx-auto max-w-5xl px-6 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full bg-light shadow-sm px-4 py-2 mb-10">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm font-medium text-dark">Now with Automations + Workflows</span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-[80px] leading-[1.05] tracking-tight text-dark">
            <span className="font-semibold">One Workspace To</span>
            <br />
            <span
              className="italic text-dark font-normal"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Close More{" "}
            </span>
            <span
              className="italic text-primary font-normal accent-underline"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Deals
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-base text-dark-light font-light max-w-lg mx-auto">
            The all-in-one CRM built for service businesses
          </p>

          {/* CTA */}
          <div className="mt-10">
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 rounded-full bg-dark text-light px-7 py-3.5 text-sm font-semibold transition-all hover:bg-dark/90 hover:shadow-lg"
            >
              <Users className="h-4 w-4" />
              View Pricing
            </a>
          </div>
        </div>
      </section>

      {/* ═══════════ FEATURES (3-col cards) ═══════════ */}
      <section id="features" className="scroll-mt-20 py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          {/* Section heading */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl tracking-tight text-dark leading-[1.1]">
              <span className="font-semibold">Everything You Need</span>
              <br />
              <span
                className="italic font-normal"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                Nothing You Don&apos;t
              </span>
            </h2>
          </div>

          {/* Feature cards grid */}
          <div className="grid lg:grid-cols-3 gap-6">
            {FEATURES.map((f) => (
              <div
                key={f.tag}
                className="feature-card group rounded-3xl bg-light p-8 border border-border-subtle/50"
              >
                {/* Image placeholder */}
                <div className="rounded-2xl bg-body aspect-[4/3] mb-6 flex items-center justify-center overflow-hidden relative">
                  <div className="absolute inset-0 grid-bg" />
                  <div className="relative flex flex-col items-center gap-3">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-light shadow-md">
                      <f.icon className="h-6 w-6 text-dark" />
                    </div>
                    <span className="text-xs font-medium text-muted">
                      {f.imgLabel}
                    </span>
                  </div>
                </div>

                {/* Card heading */}
                <h3 className="text-xl leading-snug mb-3">
                  <span className="font-semibold text-dark">{f.title} </span>
                  <br />
                  <span
                    className="italic text-dark font-normal"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    {f.titleAccent}
                  </span>
                </h3>

                <p className="text-sm text-dark-light font-light leading-relaxed mb-5">
                  {f.desc}
                </p>

                {/* Checkmarks */}
                <ul className="space-y-2.5">
                  {f.checks.map((c) => (
                    <li
                      key={c}
                      className="flex items-center gap-2.5 text-sm text-dark"
                    >
                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/10">
                        <Check className="h-3 w-3 text-emerald-500" />
                      </div>
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ SERVICES (4-col numbered) ═══════════ */}
      <section id="services" className="scroll-mt-20 py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl tracking-tight text-dark leading-[1.1]">
              <span className="font-semibold">Four Tools</span>
              <br />
              <span
                className="italic font-normal"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                One Platform
              </span>
            </h2>
            <p className="mt-4 text-base text-dark-light font-light">
              Stop juggling disconnected apps — run your entire client
              operation from one workspace
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.num}
                  className="feature-card group rounded-3xl bg-light border border-border-subtle/50 p-7 text-center"
                >
                  <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-body">
                    <Icon className="h-6 w-6 text-dark" />
                  </div>
                  <span className="text-xs font-semibold text-muted tracking-widest">
                    {s.num}
                  </span>
                  <h3 className="mt-2 text-lg leading-snug">
                    <span className="font-semibold text-dark">{s.title}</span>
                    <br />
                    <span
                      className="italic text-dark font-normal"
                      style={{ fontFamily: "var(--font-serif)" }}
                    >
                      {s.titleAccent}
                    </span>
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════ PROCESS (gradient section) ═══════════ */}
      <section className="mx-4 md:mx-8 rounded-[60px] bg-gradient-process relative overflow-hidden py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl tracking-tight text-dark leading-[1.1]">
              <span className="font-semibold">Live in 5 Minutes</span>
              <br />
              <span
                className="italic font-normal"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                Not 5 Weeks
              </span>
            </h2>
            <p className="mt-4 text-base text-dark-light font-light">
              No consultants, no migration headaches — just sign up and go
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {STEPS.map((s) => (
              <div key={s.num} className="text-center">
                <span className="inline-flex items-center justify-center h-14 w-14 rounded-full bg-dark text-light text-lg font-bold mb-5">
                  {s.num}
                </span>
                <h3 className="text-lg font-semibold text-dark mb-2">
                  {s.title}
                </h3>
                <p className="text-sm text-dark-light font-light leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Feature bar below steps */}
          <div className="mt-16 rounded-3xl bg-light p-8 md:p-10">
            <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
              <div className="flex-1">
                <span className="text-xs font-semibold text-secondary uppercase tracking-widest mb-2 block">
                  RevGrow
                </span>
                <h3 className="text-xl font-semibold text-dark">
                  Pipeline, Portal & Payments in One Place
                </h3>
                <p className="mt-2 text-sm text-dark-light font-light">
                  Replace the spreadsheets, shared drives, and disconnected
                  tools with a single workspace your whole team actually uses.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                {[
                  "No Setup Fees",
                  "14-Day Free Trial",
                  "Cancel Anytime",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-2 rounded-full bg-body px-4 py-2 text-sm text-dark"
                  >
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ TESTIMONIALS ═══════════ */}
      <section id="testimonials" className="scroll-mt-20 py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl tracking-tight text-dark leading-[1.1]">
              <span className="font-semibold">Teams That Switched </span>
              <br />
              <span
                className="italic font-normal"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                Aren&apos;t Going Back
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="rounded-3xl bg-light border border-border-subtle/50 p-8"
              >
                {/* Stars */}
                <div className="flex gap-0.5 mb-5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>

                <p className="text-sm text-dark-light font-light leading-relaxed mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-xs font-bold text-light">
                    {t.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-dark">
                      {t.name}
                    </p>
                    <p className="text-xs text-muted">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ PRICING ═══════════ */}
      <section
        id="pricing"
        className="scroll-mt-20 mx-4 md:mx-8 rounded-[60px] bg-light relative overflow-hidden py-24 md:py-32"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl tracking-tight text-dark leading-[1.1]">
              <span className="font-semibold">Simple Pricing,</span>
              <br />
              <span
                className="italic font-normal"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                No Surprises
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 items-start">
            {PRICING.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-3xl p-8 transition-all ${
                  plan.popular
                    ? "bg-dark text-light shadow-xl"
                    : "bg-body border border-border-subtle/50"
                }`}
              >
                {plan.badge && (
                  <span
                    className={`absolute -top-3 left-6 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
                      plan.popular
                        ? "bg-primary text-light"
                        : "bg-tertiary text-dark"
                    }`}
                  >
                    {plan.badge}
                  </span>
                )}

                <p
                  className={`text-sm font-medium mb-4 ${
                    plan.popular ? "text-light/70" : "text-muted"
                  }`}
                >
                  {plan.name}
                </p>

                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-xs align-top">$</span>
                  <span className="text-5xl font-bold">{plan.price}</span>
                  <span
                    className={`text-sm ${
                      plan.popular ? "text-light/60" : "text-muted"
                    }`}
                  >
                    {plan.period}
                  </span>
                </div>

                <p
                  className={`text-sm font-light mb-6 ${
                    plan.popular ? "text-light/60" : "text-dark-light"
                  }`}
                >
                  {plan.desc}
                </p>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      className={`flex items-start gap-2.5 text-sm ${
                        plan.popular ? "text-light/80" : "text-dark"
                      }`}
                    >
                      <div
                        className={`flex h-5 w-5 items-center justify-center rounded-full shrink-0 mt-0.5 ${
                          plan.popular
                            ? "bg-light/10"
                            : "bg-emerald-500/10"
                        }`}
                      >
                        <Check
                          className={`h-3 w-3 ${
                            plan.popular
                              ? "text-light"
                              : "text-emerald-500"
                          }`}
                        />
                      </div>
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href={plan.href}
                  className={`flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all ${
                    plan.popular
                      ? "bg-light text-dark hover:bg-body"
                      : "bg-dark text-light hover:bg-dark/90"
                  }`}
                >
                  {plan.cta}
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ WHY CHOOSE US ═══════════ */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl tracking-tight text-dark leading-[1.1]">
              <span className="font-semibold">Why Service Teams</span>
              <br />
              <span
                className="italic font-normal"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                Pick RevGrow
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {WHY_CHOOSE.map((item) => (
              <div key={item.title} className="text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-secondary/10">
                  <CheckCircle className="h-5 w-5 text-secondary" />
                </div>
                <h3 className="text-lg font-semibold text-dark mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-dark-light font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ FAQ ═══════════ */}
      <section
        id="faq"
        className="scroll-mt-20 mx-4 md:mx-8 rounded-[60px] bg-light relative overflow-hidden py-24 md:py-32"
      >
        <div className="mx-auto max-w-3xl px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl tracking-tight text-dark leading-[1.1]">
              <span className="font-semibold">Frequently Asked</span>
              <br />
              <span
                className="italic font-normal"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                Questions
              </span>
            </h2>
          </div>

          <div className="space-y-0">
            {FAQ.map((item, i) => (
              <div key={i} className="border-b border-border-subtle">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between py-6 text-left group"
                >
                  <span className="text-base font-medium text-dark pr-8 group-hover:text-secondary transition-colors">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-muted transition-transform duration-300 ${
                      openFaq === i ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`faq-content ${openFaq === i ? "open" : ""}`}
                >
                  <div className="faq-inner">
                    <p className="pb-6 text-sm text-dark-light font-light leading-relaxed">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ FINAL CTA ═══════════ */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl tracking-tight text-dark leading-[1.1]">
            <span className="font-bold">RevGrow</span>
            <br />
            <span
              className="italic font-normal"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Your Growth
            </span>
            <br />
            <span
              className="italic text-primary font-normal"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Partner
            </span>
          </h2>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-dark-light">
            <a
              href="mailto:hello@revgrow.app"
              className="hover:text-dark transition-colors"
            >
              hello@revgrow.app
            </a>
            <span className="hidden sm:block text-muted">&bull;</span>
            <a
              href={`${APP_URL}/book`}
              className="hover:text-dark transition-colors"
            >
              Book an Intro Call
            </a>
          </div>

          <div className="mt-8">
            <a
              href={`${APP_URL}/start`}
              className="inline-flex items-center gap-2 rounded-full bg-dark text-light px-7 py-3.5 text-sm font-semibold transition-all hover:bg-dark/90 hover:shadow-lg"
            >
              Book a Call
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ═══════════ FOOTER ═══════════ */}
      <footer className="border-t border-border-subtle bg-body">
        <div className="mx-auto max-w-6xl px-6 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary">
                <span className="text-[10px] font-extrabold text-light">
                  R
                </span>
              </div>
              <span className="text-sm font-bold text-dark">RevGrow</span>
            </div>

            <div className="flex items-center gap-6">
              <a
                href="#features"
                className="text-sm text-dark-light hover:text-dark transition-colors"
              >
                Features
              </a>
              <a
                href="#pricing"
                className="text-sm text-dark-light hover:text-dark transition-colors"
              >
                Pricing
              </a>
              <a
                href={`${APP_URL}/staff/login`}
                className="text-sm text-dark-light hover:text-dark transition-colors"
              >
                Log In
              </a>
              <a
                href={`${APP_URL}/portal/login`}
                className="text-sm text-dark-light hover:text-dark transition-colors"
              >
                Client Portal
              </a>
            </div>

            <p className="text-xs text-muted">
              &copy; {new Date().getFullYear()} RevGrow. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
