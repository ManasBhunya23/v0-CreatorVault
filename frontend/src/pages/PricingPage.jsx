import { useState } from "react"
import { Check, X } from "lucide-react"

const plans = [
  {
    name: "Starter",
    monthlyPrice: 0,
    yearlyPrice: 0,
    description: "Perfect for creators just getting started.",
    badge: null,
    highlight: false,
    cta: "Get Started Free",
    features: [
      "25 AI generations per month",
      "5 content templates",
      "1 social account",
      "Basic scheduling",
      "Email support",
      null,
      null,
      null,
      null,
    ],
  },
  {
    name: "Creator",
    monthlyPrice: 19,
    yearlyPrice: 15,
    description: "For serious creators ready to scale.",
    badge: "Most Popular",
    highlight: true,
    cta: "Start Creating",
    features: [
      "500 AI generations per month",
      "50+ content templates",
      "5 social accounts",
      "Smart scheduling",
      "Priority support",
      "Analytics dashboard",
      "Brand voice training",
      null,
      null,
    ],
  },
  {
    name: "Agency",
    monthlyPrice: 49,
    yearlyPrice: 39,
    description: "For teams managing multiple creators.",
    badge: null,
    highlight: false,
    cta: "Start Scaling",
    features: [
      "Unlimited AI generations",
      "100+ content templates",
      "Unlimited social accounts",
      "Advanced scheduling",
      "Dedicated support",
      "Full analytics suite",
      "Custom brand voices",
      "Team collaboration",
      "API access",
    ],
  },
]

const comparison = [
  { feature: "AI Generations", starter: "25/mo", creator: "500/mo", agency: "Unlimited" },
  { feature: "Content Templates", starter: "5", creator: "50+", agency: "100+" },
  { feature: "Social Accounts", starter: "1", creator: "5", agency: "Unlimited" },
  { feature: "Scheduling", starter: "Basic", creator: "Smart", agency: "Advanced" },
  { feature: "Analytics", starter: false, creator: true, agency: true },
  { feature: "Brand Voice Training", starter: false, creator: true, agency: true },
  { feature: "Team Collaboration", starter: false, creator: false, agency: true },
  { feature: "API Access", starter: false, creator: false, agency: true },
  { feature: "Support", starter: "Email", creator: "Priority", agency: "Dedicated" },
]

const gradientText = { background: "linear-gradient(135deg, #7c3aed, #ec4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }
const gradientBg = { background: "linear-gradient(135deg, #7c3aed, #ec4899)" }

export default function PricingPage() {
  const [annual, setAnnual] = useState(false)

  return (
    <div style={{ backgroundColor: "#0a0a0f" }}>

      {/* Hero */}
      <section className="pt-40 pb-24 px-6 text-center flex flex-col items-center gap-6">
        <span className="px-4 py-1 rounded-full border border-brand-border bg-brand-card text-brand-muted text-xs uppercase tracking-widest">Pricing</span>
        <h1 className="font-display text-5xl md:text-6xl font-bold max-w-3xl">
          Simple, <span style={gradientText}>transparent pricing</span>
        </h1>
        <p className="text-brand-muted text-lg max-w-2xl leading-relaxed">
          No hidden fees. No surprise charges. Pick the plan that fits where you are right now and upgrade anytime.
        </p>

        {/* Toggle */}
        <div className="flex items-center gap-3 mt-2">
          <span className={`text-sm ${!annual ? "text-white" : "text-brand-muted"}`}>Monthly</span>
          <button onClick={() => setAnnual(!annual)} className="relative w-12 h-6 rounded-full transition-colors duration-300" style={{ background: annual ? "linear-gradient(135deg, #7c3aed, #ec4899)" : "#1e1e2e" }}>
            <span className="absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-300" style={{ left: annual ? "28px" : "4px" }} />
          </button>
          <span className={`text-sm ${annual ? "text-white" : "text-brand-muted"}`}>
            Annual <span className="ml-2 px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background: "rgba(124,58,237,0.2)", color: "#a78bfa" }}>Save 20%</span>
          </span>
        </div>
      </section>

      {/* Plan Cards */}
      <section className="pb-24 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {plans.map((plan) => (
            <div key={plan.name} className="relative rounded-2xl border p-8 flex flex-col gap-6 transition-all duration-300" style={{ background: plan.highlight ? "linear-gradient(145deg, rgba(124,58,237,0.15), rgba(236,72,153,0.1))" : "#111118", borderColor: plan.highlight ? "#7c3aed" : "#1e1e2e" }}>
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 rounded-full text-xs font-semibold text-white" style={gradientBg}>{plan.badge}</span>
                </div>
              )}
              <div className="flex flex-col gap-2">
                <h3 className="font-display text-xl font-bold text-white">{plan.name}</h3>
                <p className="text-brand-muted text-sm">{plan.description}</p>
              </div>
              <div className="flex items-end gap-1">
                <span className="font-display text-5xl font-bold text-white">${annual ? plan.yearlyPrice : plan.monthlyPrice}</span>
                <span className="text-brand-muted text-sm mb-2">/month</span>
              </div>
              <a href="/register" className="w-full text-center py-3 rounded-full text-sm font-semibold transition-opacity hover:opacity-90" style={plan.highlight ? { ...gradientBg, color: "white" } : { background: "#1e1e2e", color: "#e5e7eb" }}>{plan.cta}</a>
              <ul className="flex flex-col gap-3">
                {plan.features.filter(Boolean).map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-brand-muted">
                    <Check size={16} className="text-brand-purple mt-0.5 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-24 px-6 border-t border-brand-border">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16 flex flex-col items-center gap-4">
            <span className="px-4 py-1 rounded-full border border-brand-border bg-brand-card text-brand-muted text-xs uppercase tracking-widest">Compare</span>
            <h2 className="font-display text-4xl font-bold text-white">Plan <span style={gradientText}>comparison</span></h2>
          </div>

          <div className="rounded-2xl border border-brand-border overflow-hidden">
            {/* Table header */}
            <div className="grid grid-cols-4 bg-brand-card px-6 py-4 border-b border-brand-border">
              <div className="text-brand-muted text-sm font-semibold">Feature</div>
              {plans.map((p) => (
                <div key={p.name} className="text-center text-sm font-semibold" style={p.highlight ? gradientText : { color: "white" }}>{p.name}</div>
              ))}
            </div>

            {/* Table rows */}
            {comparison.map((row, i) => (
              <div key={row.feature} className="grid grid-cols-4 px-6 py-4 border-b border-brand-border last:border-0" style={{ background: i % 2 === 0 ? "#0a0a0f" : "#111118" }}>
                <div className="text-brand-muted text-sm">{row.feature}</div>
                {[row.starter, row.creator, row.agency].map((val, j) => (
                  <div key={j} className="text-center text-sm">
                    {typeof val === "boolean" ? (
                      val ? <Check size={16} className="text-brand-purple mx-auto" /> : <X size={16} className="text-brand-muted mx-auto opacity-40" />
                    ) : (
                      <span className="text-brand-muted">{val}</span>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ strip */}
      <section className="py-24 px-6">
        <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-6">
          <h2 className="font-display text-3xl font-bold text-white">Still have <span style={gradientText}>questions?</span></h2>
          <p className="text-brand-muted">Check our FAQ or reach out to our team — we respond within 24 hours.</p>
          <div className="flex items-center gap-4">
            <a href="/#faq" className="px-6 py-3 rounded-full border border-brand-border text-brand-muted hover:text-white hover:border-brand-purple transition-all text-sm font-semibold">View FAQ</a>
            <a href="mailto:hello@creatorvault.ai" className="px-6 py-3 rounded-full text-white text-sm font-semibold hover:opacity-90 transition-opacity" style={gradientBg}>Contact Us</a>
          </div>
        </div>
      </section>

    </div>
  )
}