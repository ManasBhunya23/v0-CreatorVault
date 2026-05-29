import { Zap, Calendar, BarChart2, Globe, Users, Sparkles } from "lucide-react"

const features = [
  {
    icon: <Sparkles size={22} />,
    title: "AI Content Generation",
    description: "Generate captions, scripts, threads, emails and more in seconds. 100+ templates built for creators.",
  },
  {
    icon: <Calendar size={22} />,
    title: "Smart Scheduling",
    description: "Schedule posts across Instagram, YouTube, X, and LinkedIn from one dashboard at the perfect time.",
  },
  {
    icon: <BarChart2 size={22} />,
    title: "Growth Analytics",
    description: "Track what's working. Get actionable insights on engagement, reach, and audience growth.",
  },
  {
    icon: <Globe size={22} />,
    title: "Multi-Platform",
    description: "One tool for all your platforms. No more switching between apps to manage your content.",
  },
  {
    icon: <Users size={22} />,
    title: "Team Collaboration",
    description: "Invite your team, assign roles, review and approve content before it goes live.",
  },
  {
    icon: <Zap size={22} />,
    title: "Instant Brand Voice",
    description: "Train the AI on your tone and style. Every piece of content sounds authentically like you.",
  },
]

export default function Features() {
  return (
    <section id="features" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16 flex flex-col items-center gap-4">
          <span className="px-4 py-1 rounded-full border border-brand-border bg-brand-card text-brand-muted text-xs uppercase tracking-widest">
            Features
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            Everything a creator{" "}
            <span style={{ background: "linear-gradient(135deg, #7c3aed, #ec4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              actually needs
            </span>
          </h2>
          <p className="text-brand-muted text-lg max-w-xl">
            Stop juggling 10 different tools. CreatorVault brings everything into one clean, fast workspace.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group p-6 rounded-2xl border border-brand-border bg-brand-card hover:border-brand-purple transition-all duration-300 flex flex-col gap-4"
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-brand-purple" style={{ background: "rgba(124, 58, 237, 0.15)" }}>
                {feature.icon}
              </div>
              <h3 className="font-semibold text-white text-lg">{feature.title}</h3>
              <p className="text-brand-muted text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}