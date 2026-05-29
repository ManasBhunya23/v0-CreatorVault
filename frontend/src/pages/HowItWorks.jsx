const steps = [
  {
    number: "01",
    title: "Create Your Account",
    description: "Sign up in under 60 seconds. No credit card required. Pick your plan and get instant access to the full CreatorVault dashboard.",
    bullets: ["Free plan available", "Instant access", "No setup required"],
  },
  {
    number: "02",
    title: "Set Up Your Brand Voice",
    description: "Tell CreatorVault about your niche, tone, and audience. Paste in some of your existing content and the AI learns to write exactly like you.",
    bullets: ["Paste your existing content", "Set tone and style", "AI adapts to your voice"],
  },
  {
    number: "03",
    title: "Generate Content",
    description: "Pick from 100+ templates — captions, scripts, threads, emails, and more. Enter a topic, hit generate, and get ready-to-post content in seconds.",
    bullets: ["100+ content templates", "One-click generation", "Edit and refine easily"],
  },
  {
    number: "04",
    title: "Schedule and Publish",
    description: "Connect your social accounts and schedule posts directly from CreatorVault. Set it and forget it — your content goes live at the perfect time.",
    bullets: ["Connect all platforms", "Smart scheduling", "Auto-publish or manual approve"],
  },
  {
    number: "05",
    title: "Track and Grow",
    description: "Monitor your performance across all platforms in one dashboard. See what content drives growth and double down on what works.",
    bullets: ["Unified analytics", "Growth insights", "Content performance scores"],
  },
]

const platforms = ["Instagram", "YouTube", "X (Twitter)", "LinkedIn", "Email"]

const gradientText = { background: "linear-gradient(135deg, #7c3aed, #ec4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }
const gradientBg = { background: "linear-gradient(135deg, #7c3aed, #ec4899)" }

export default function HowItWorks() {
  return (
    <div style={{ backgroundColor: "#0a0a0f" }}>

      {/* Hero */}
      <section className="pt-40 pb-24 px-6 text-center flex flex-col items-center gap-6">
        <span className="px-4 py-1 rounded-full border border-brand-border bg-brand-card text-brand-muted text-xs uppercase tracking-widest">How It Works</span>
        <h1 className="font-display text-5xl md:text-6xl font-bold max-w-3xl">
          From idea to published <span style={gradientText}>in minutes</span>
        </h1>
        <p className="text-brand-muted text-lg max-w-2xl leading-relaxed">
          CreatorVault is designed to get out of your way. Here is exactly how it works — from signing up to growing your audience.
        </p>
      </section>

      {/* Steps */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto flex flex-col gap-6">
          {steps.map((step, i) => (
            <div key={step.number} className="relative flex gap-8 items-start">

              {/* Line connector */}
              {i < steps.length - 1 && (
                <div className="absolute left-[27px] top-16 w-0.5 h-full -z-0" style={{ background: "linear-gradient(180deg, #7c3aed, transparent)" }} />
              )}

              {/* Number bubble */}
              <div className="relative z-10 w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 font-display font-bold text-white text-lg" style={gradientBg}>
                {step.number}
              </div>

              {/* Content */}
              <div className="flex-1 pb-12">
                <div className="p-8 rounded-2xl border border-brand-border bg-brand-card hover:border-brand-purple transition-all duration-300 flex flex-col gap-4">
                  <h3 className="font-display text-2xl font-bold text-white">{step.title}</h3>
                  <p className="text-brand-muted text-base leading-relaxed">{step.description}</p>
                  <ul className="flex flex-col gap-2 pt-2">
                    {step.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-3 text-sm text-brand-muted">
                        <span className="w-1.5 h-1.5 rounded-full shrink-0" style={gradientBg} />
                        {b}
                      </li>
                    ))}
                </ul>
                </div>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* Platforms */}
      <section className="py-24 px-6 border-t border-brand-border">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-10">
          <div className="flex flex-col items-center gap-4">
            <span className="px-4 py-1 rounded-full border border-brand-border bg-brand-card text-brand-muted text-xs uppercase tracking-widest">Platforms</span>
            <h2 className="font-display text-4xl font-bold text-white">Works where <span style={gradientText}>you create</span></h2>
            <p className="text-brand-muted text-lg">Connect all your platforms and manage everything from one place.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {platforms.map((p) => (
              <div key={p} className="px-6 py-3 rounded-full border border-brand-border bg-brand-card text-brand-muted text-sm font-medium hover:border-brand-purple hover:text-white transition-all">
                {p}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-6">
          <h2 className="font-display text-4xl font-bold text-white">Ready to try it <span style={gradientText}>yourself?</span></h2>
          <p className="text-brand-muted text-lg">Start for free. No credit card required. See results in your first session.</p>
          <a href="/register" className="flex items-center gap-2 px-8 py-3 rounded-full text-white font-semibold text-sm hover:opacity-90 transition-opacity" style={gradientBg}>
            Get Started Free
          </a>
        </div>
      </section>

    </div>
  )
}