import { useState } from "react"
import { Plus, Minus } from "lucide-react"

const faqs = [
  {
    q: "What is CreatorVault?",
    a: "CreatorVault is an AI-powered content platform built specifically for creators. It helps you generate content, schedule posts, track analytics, and grow your audience across all major social platforms from one dashboard.",
  },
  {
    q: "Do I need any technical skills to use it?",
    a: "Not at all. CreatorVault is designed to be simple and intuitive. If you can type a prompt, you can generate professional content in seconds. No coding or design skills required.",
  },
  {
    q: "Which platforms does CreatorVault support?",
    a: "CreatorVault currently supports Instagram, YouTube, X (Twitter), LinkedIn, and email newsletters. More platforms are being added regularly.",
  },
  {
    q: "Can I train the AI on my own brand voice?",
    a: "Yes. On Creator and Agency plans you can feed the AI your existing content and style guidelines. It will learn your tone and generate content that sounds authentically like you.",
  },
  {
    q: "Is there a free plan?",
    a: "Yes. The Starter plan is completely free with 25 AI generations per month and access to 5 templates. No credit card required to get started.",
  },
  {
    q: "Can I cancel my subscription anytime?",
    a: "Absolutely. There are no lock-in contracts. You can upgrade, downgrade or cancel your plan at any time directly from your dashboard.",
  },
  {
    q: "Does the Agency plan support multiple team members?",
    a: "Yes. The Agency plan includes full team collaboration features — invite members, assign roles, and review content before it goes live. Perfect for content teams and agencies.",
  },
  {
    q: "Is my data safe?",
    a: "Yes. We take data privacy seriously. Your content and account data are encrypted and never shared with third parties. We do not use your content to train our AI models.",
  },
]

export default function FAQ() {
  const [open, setOpen] = useState(null)

  return (
    <section id="faq" className="py-24 px-6">
      <div className="max-w-3xl mx-auto">

        <div className="text-center mb-16 flex flex-col items-center gap-4">
          <span className="px-4 py-1 rounded-full border border-brand-border bg-brand-card text-brand-muted text-xs uppercase tracking-widest">FAQ</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            Got{" "}
            <span style={{ background: "linear-gradient(135deg, #7c3aed, #ec4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              questions?
            </span>
          </h2>
          <p className="text-brand-muted text-lg max-w-xl">Everything you need to know about CreatorVault.</p>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <div key={i} className="rounded-2xl border border-brand-border bg-brand-card overflow-hidden transition-all duration-300" style={{ borderColor: open === i ? "#7c3aed" : "#1e1e2e" }}>
              <button className="w-full flex items-center justify-between px-6 py-5 text-left gap-4" onClick={() => setOpen(open === i ? null : i)}>
                <span className="text-white font-medium text-sm">{faq.q}</span>
                <span className="shrink-0 text-brand-purple">
                  {open === i ? <Minus size={16} /> : <Plus size={16} />}
                </span>
              </button>
              {open === i && (
                <div className="px-6 pb-5">
                  <p className="text-brand-muted text-sm leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}