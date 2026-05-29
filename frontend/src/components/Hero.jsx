import { ArrowRight, Sparkles } from "lucide-react"

const stats = [
  { value: "50K+", label: "Creators" },
  { value: "10M+", label: "Posts Generated" },
  { value: "150%", label: "Avg Growth" },
]

const avatars = [
  "https://i.pravatar.cc/40?img=1",
  "https://i.pravatar.cc/40?img=2",
  "https://i.pravatar.cc/40?img=3",
  "https://i.pravatar.cc/40?img=4",
  "https://i.pravatar.cc/40?img=5",
]

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden px-6">

      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-20 blur-[120px]" style={{ background: "radial-gradient(circle, #7c3aed, #ec4899)" }} />

      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center gap-8">

        {/* Badge */}
        <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-brand-border bg-brand-card text-sm text-brand-muted">
          <Sparkles size={14} className="text-brand-purple" />
          <span>AI-Powered Creator Platform</span>
        </div>

        {/* Heading */}
        <h1 className="font-display text-5xl md:text-7xl font-extrabold leading-tight">
          Grow Your{" "}
          <span style={{ background: "linear-gradient(135deg, #7c3aed, #ec4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Creator Empire
          </span>{" "}
          with AI
        </h1>

        {/* Subheading */}
        <p className="text-brand-muted text-lg md:text-xl max-w-2xl leading-relaxed">
          CreatorVault gives you AI tools to generate content, schedule posts, grow your audience — all in one place built specifically for the creator economy.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <a href="#" className="flex items-center gap-2 px-8 py-3 rounded-full text-white font-semibold text-sm hover:opacity-90 transition-opacity" style={{ background: "linear-gradient(135deg, #7c3aed, #ec4899)" }}>
            Start for Free <ArrowRight size={16} />
          </a>
          <a href="#how-it-works" className="flex items-center gap-2 px-8 py-3 rounded-full border border-brand-border text-brand-muted hover:text-white hover:border-brand-purple transition-all text-sm font-semibold">
            See How it Works
          </a>
        </div>

        {/* Social proof avatars */}
        <div className="flex items-center gap-4">
          <div className="flex -space-x-3">
            {avatars.map((src, i) => (
              <img key={i} src={src} alt="user" className="w-9 h-9 rounded-full border-2 border-brand-dark object-cover" />
            ))}
          </div>
          <div className="text-left">
            <p className="text-white text-sm font-semibold">50,000+ creators</p>
            <p className="text-brand-muted text-xs">already growing with CreatorVault</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 pt-4 border-t border-brand-border w-full max-w-lg">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1">
              <span className="font-display text-3xl font-bold" style={{ background: "linear-gradient(135deg, #7c3aed, #ec4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                {stat.value}
              </span>
              <span className="text-brand-muted text-xs">{stat.label}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}