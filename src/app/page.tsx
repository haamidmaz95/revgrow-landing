import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Users,
  Zap,
  CheckCircle,
  Star,
  Layers,
  MessageSquare,
  FileText,
  TrendingUp,
  ChevronRight,
} from "lucide-react";

const APP_URL = "https://workspace.revgrow.app";

const FEATURES = [
  {
    icon: BarChart3,
    title: "Deal Pipeline",
    desc: "Visual kanban boards with drag-and-drop. Track every deal from first touch to closed-won with probability scoring and weighted forecasts.",
  },
  {
    icon: Users,
    title: "Client Portal",
    desc: "Give every client their own login. They upload documents, check project status, and message your team — no more email back-and-forth.",
  },
  {
    icon: Zap,
    title: "Activity Timeline",
    desc: "Every call, email, meeting, and note in one feed. Auto-tracks stage changes, deal outcomes, and document submissions.",
  },
  {
    icon: FileText,
    title: "Document Management",
    desc: "Secure uploads with version history. Clients submit docs through their portal, your team reviews and organizes everything.",
  },
  {
    icon: TrendingUp,
    title: "Revenue Forecasting",
    desc: "See your pipeline value, weighted revenue, win rate, and monthly closed deals at a glance. Make decisions with real numbers.",
  },
  {
    icon: MessageSquare,
    title: "Built-in Messaging",
    desc: "Real-time chat between your team and clients. No more lost emails or scattered threads.",
  },
];

const PRICING = [
  {
    name: "Starter",
    price: "49",
    desc: "For solo operators getting organized.",
    features: [
      "Up to 200 contacts",
      "1 pipeline",
      "Client portal",
      "Document management",
      "Email support",
    ],
    cta: "Start Free Trial",
    href: `${APP_URL}/start`,
    popular: false,
  },
  {
    name: "Growth",
    price: "149",
    desc: "For growing teams that need the full toolkit.",
    features: [
      "Unlimited contacts",
      "Unlimited pipelines",
      "Client portal",
      "Activity timeline",
      "Deal tracking + forecasts",
      "Automations",
      "Team management",
      "Priority support",
    ],
    cta: "Start Free Trial",
    href: `${APP_URL}/start`,
    popular: true,
  },
  {
    name: "Scale",
    price: "349",
    desc: "For teams that need everything, plus support.",
    features: [
      "Everything in Growth",
      "API access",
      "Advanced reporting",
      "Custom permissions",
      "Dedicated onboarding",
      "SLA guarantee",
    ],
    cta: "Talk to Sales",
    href: `${APP_URL}/book`,
    popular: false,
  },
];

const TESTIMONIALS = [
  {
    quote: "We ditched three separate tools and switched to RevGrow. Our team onboarded in a day and our close rate went up 23%.",
    name: "Marcus Daniels",
    role: "Operations Lead",
    company: "BrightPath Consulting",
  },
  {
    quote: "The client portal alone saved us 10+ hours a week. Clients upload their own docs and check status without emailing us.",
    name: "Priya Sharma",
    role: "Founder",
    company: "Vertex Financial",
  },
  {
    quote: "We finally know exactly where every deal stands. The pipeline view and activity feed changed how we run our business.",
    name: "Jordan Kim",
    role: "CEO",
    company: "Outbound Labs",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "var(--font-sans)" }}>
      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/80 backdrop-blur-lg">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-blue">
              <span className="text-sm font-black text-white">R</span>
            </div>
            <span className="text-lg font-bold text-brand-charcoal tracking-tight" style={{ fontFamily: "var(--font-headline)" }}>
              RevGrow
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-slate-500 hover:text-brand-charcoal transition-colors">
              Features
            </a>
            <a href="#pricing" className="text-sm font-medium text-slate-500 hover:text-brand-charcoal transition-colors">
              Pricing
            </a>
            <a href="#testimonials" className="text-sm font-medium text-slate-500 hover:text-brand-charcoal transition-colors">
              Testimonials
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <a
              href={`${APP_URL}/staff/login`}
              className="text-sm font-semibold text-slate-600 hover:text-brand-charcoal transition-colors"
            >
              Log in
            </a>
            <a
              href={`${APP_URL}/start`}
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand-blue px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-blue-dark hover:shadow-md"
            >
              Get Started
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-blue-light/30 via-white to-white" />
        <div className="absolute top-20 -right-40 w-[600px] h-[600px] rounded-full bg-brand-blue-light/20 blur-3xl" />
        <div className="absolute bottom-0 -left-40 w-[400px] h-[400px] rounded-full bg-brand-blue-light/15 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-6 pt-20 pb-24 md:pt-28 md:pb-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-brand-blue/5 px-4 py-1.5 mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-semibold text-brand-blue tracking-wide">
                Now with Deals + Activity Timeline
              </span>
            </div>

            <h1
              className="text-4xl font-extrabold text-brand-charcoal tracking-tight sm:text-5xl lg:text-6xl leading-[1.1]"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              One workspace to{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-purple">
                close more deals
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg text-slate-500 leading-relaxed">
              RevGrow is the CRM built for service businesses. Manage your pipeline,
              share a client portal, track every interaction — and stop losing
              revenue to disorganized spreadsheets and scattered tools.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={`${APP_URL}/start`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-blue px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-blue/20 transition-all hover:bg-brand-blue-dark hover:shadow-xl hover:shadow-brand-blue/25 hover:-translate-y-0.5"
              >
                Start 14-Day Free Trial
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={`${APP_URL}/book`}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-brand-charcoal shadow-sm transition-all hover:bg-slate-50 hover:border-slate-300"
              >
                Book a Demo
              </a>
            </div>

            <div className="mt-8 flex items-center gap-6 text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <CheckCircle className="h-3.5 w-3.5 text-emerald-500" />
                No credit card required
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="h-3.5 w-3.5 text-emerald-500" />
                Setup in 5 minutes
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="h-3.5 w-3.5 text-emerald-500" />
                Cancel anytime
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Numbers Bar */}
      <section className="border-y border-slate-100 bg-slate-50/50">
        <div className="mx-auto max-w-6xl px-6 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "2,400+", label: "Deals tracked" },
              { value: "98%", label: "Uptime SLA" },
              { value: "23%", label: "Avg close rate lift" },
              { value: "10hrs", label: "Saved per week" },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-2xl font-extrabold text-brand-charcoal" style={{ fontFamily: "var(--font-headline)" }}>{s.value}</p>
                <p className="mt-1 text-xs font-medium text-slate-400 uppercase tracking-wider">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="scroll-mt-20">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="text-center mb-16">
            <span className="text-xs font-bold text-brand-blue uppercase tracking-widest">Features</span>
            <h2
              className="mt-3 text-3xl font-extrabold text-brand-charcoal tracking-tight sm:text-4xl"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              Everything you need. Nothing you don&apos;t.
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-base text-slate-500">
              Stop paying for five tools that don&apos;t talk to each other. RevGrow gives you
              deals, documents, messaging, and a client portal in one clean workspace.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="group relative rounded-2xl border border-slate-100 bg-white p-7 transition-all hover:border-slate-200 hover:shadow-lg hover:shadow-slate-100 hover:-translate-y-0.5"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-blue-light">
                    <Icon className="h-5 w-5 text-brand-blue" />
                  </div>
                  <h3 className="text-base font-bold text-brand-charcoal">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-slate-50/80 border-y border-slate-100">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="text-center mb-16">
            <span className="text-xs font-bold text-brand-blue uppercase tracking-widest">How It Works</span>
            <h2
              className="mt-3 text-3xl font-extrabold text-brand-charcoal tracking-tight sm:text-4xl"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              Live in 5 minutes, not 5 weeks
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                step: "01",
                icon: Layers,
                title: "Create your workspace",
                desc: "Sign up, name your org, invite your team. Your CRM is ready to go.",
              },
              {
                step: "02",
                icon: TrendingUp,
                title: "Build your pipeline",
                desc: "Set up stages, import contacts, create deals. See everything on a kanban board.",
              },
              {
                step: "03",
                icon: Users,
                title: "Invite your clients",
                desc: "Send portal invites with one click. Clients upload docs, check status, and message you directly.",
              },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.step} className="relative text-center">
                  <span
                    className="text-[64px] font-black text-slate-100 leading-none select-none"
                    style={{ fontFamily: "var(--font-headline)" }}
                  >
                    {s.step}
                  </span>
                  <div className="mt-2 mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blue">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-brand-charcoal">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-500 leading-relaxed max-w-xs mx-auto">
                    {s.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="scroll-mt-20">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="text-center mb-16">
            <span className="text-xs font-bold text-brand-blue uppercase tracking-widest">Testimonials</span>
            <h2
              className="mt-3 text-3xl font-extrabold text-brand-charcoal tracking-tight sm:text-4xl"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              Teams that switched aren&apos;t going back
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="rounded-2xl border border-slate-100 bg-white p-7"
              >
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-600 leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-blue text-xs font-bold text-white">
                    {t.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-brand-charcoal">{t.name}</p>
                    <p className="text-xs text-slate-400">{t.role}, {t.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="scroll-mt-20 bg-slate-50/80 border-y border-slate-100">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="text-center mb-16">
            <span className="text-xs font-bold text-brand-blue uppercase tracking-widest">Pricing</span>
            <h2
              className="mt-3 text-3xl font-extrabold text-brand-charcoal tracking-tight sm:text-4xl"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              Simple pricing, no surprises
            </h2>
            <p className="mt-4 text-base text-slate-500">
              14-day free trial on every plan. No credit card needed.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3 items-start">
            {PRICING.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-2xl border bg-white p-8 transition-all ${
                  plan.popular
                    ? "border-brand-blue shadow-xl shadow-brand-blue/10 scale-[1.02]"
                    : "border-slate-100 hover:border-slate-200 hover:shadow-lg"
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-blue px-3 py-1 text-[10px] font-bold text-white uppercase tracking-wider">
                    Most Popular
                  </span>
                )}
                <h3 className="text-lg font-bold text-brand-charcoal" style={{ fontFamily: "var(--font-headline)" }}>{plan.name}</h3>
                <p className="mt-1 text-sm text-slate-400">{plan.desc}</p>
                <div className="mt-5 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-brand-charcoal" style={{ fontFamily: "var(--font-headline)" }}>${plan.price}</span>
                  <span className="text-sm text-slate-400">/mo</span>
                </div>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-slate-600">
                      <CheckCircle className="h-4 w-4 shrink-0 mt-0.5 text-emerald-500" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href={plan.href}
                  className={`mt-8 flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-3 text-sm font-bold transition-all ${
                    plan.popular
                      ? "bg-brand-blue text-white shadow-sm hover:bg-brand-blue-dark hover:shadow-md"
                      : "bg-slate-100 text-brand-charcoal hover:bg-slate-200"
                  }`}
                >
                  {plan.cta}
                  <ChevronRight className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-blue" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-white/5 blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-white/5 blur-3xl translate-y-1/2 -translate-x-1/3" />

        <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-24 text-center">
          <h2
            className="text-3xl font-extrabold text-white tracking-tight sm:text-4xl"
            style={{ fontFamily: "var(--font-headline)" }}
          >
            Ready to stop losing deals to disorganization?
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-base text-white/60">
            Your competitors are using five tools badly. You could use one tool well.
            Start your free trial and see the difference in your first week.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a
              href={`${APP_URL}/start`}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-brand-blue shadow-lg transition-all hover:bg-slate-50 hover:-translate-y-0.5"
            >
              Start Free Trial
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={`${APP_URL}/book`}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-white/10"
            >
              Book a Demo
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-12">
          <div className="flex flex-col md:flex-row items-start justify-between gap-8">
            <div>
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-blue">
                  <span className="text-xs font-black text-white">R</span>
                </div>
                <span className="text-base font-bold text-brand-charcoal" style={{ fontFamily: "var(--font-headline)" }}>RevGrow</span>
              </div>
              <p className="mt-2 text-sm text-slate-400 max-w-xs">
                The CRM built for modern service businesses.
              </p>
            </div>
            <div className="flex gap-12">
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Product</p>
                <ul className="space-y-2">
                  <li><a href="#features" className="text-sm text-slate-500 hover:text-brand-charcoal transition-colors">Features</a></li>
                  <li><a href="#pricing" className="text-sm text-slate-500 hover:text-brand-charcoal transition-colors">Pricing</a></li>
                  <li><a href={`${APP_URL}/portal/login`} className="text-sm text-slate-500 hover:text-brand-charcoal transition-colors">Client Portal</a></li>
                </ul>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Company</p>
                <ul className="space-y-2">
                  <li><a href={`${APP_URL}/book`} className="text-sm text-slate-500 hover:text-brand-charcoal transition-colors">Book a Demo</a></li>
                  <li><a href={`${APP_URL}/staff/login`} className="text-sm text-slate-500 hover:text-brand-charcoal transition-colors">Log In</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t border-slate-100 text-center">
            <p className="text-xs text-slate-400">
              &copy; {new Date().getFullYear()} RevGrow. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
