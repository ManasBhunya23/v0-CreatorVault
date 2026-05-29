import { Target, Zap, Heart, Users } from "lucide-react"

const values = [
  { icon: <Target size={22} />, title: "Creator First", description: "Every feature we build starts with one question — does this actually help creators grow? We build for the people, not the algorithm." },
  { icon: <Zap size={22} />, title: "Speed Without Compromise", description: "Great content shouldn't take all day. We obsess over making powerful AI tools that are fast, simple, and reliable." },
  { icon: <Heart size={22} />, title: "Authenticity Matters", description: "AI should amplify your voice, not replace it. CreatorVault is built to sound like you — not a generic robot." },
  { icon: <Users size={22} />, title: "Community Driven", description: "Our roadmap is shaped by our creators. Every major feature we've shipped came directly from community feedback." },
]

const team = [
  { name: "Aanya Sharma", role: "CEO & Co-Founder", avatar: "https://i.pravatar.cc/80?img=30" },
  { name: "Rohan Mehta", role: "CTO & Co-Founder", avatar: "https://i.pravatar.cc/80?img=31" },
  { name: "Priya Nair", role: "Head of Product", avatar: "https://i.pravatar.cc/80?img=32" },
  { name: "Vikram Das", role: "Head of Growth", avatar: "https://i.pravatar.cc/80?img=33" },
]

const gradientText = { background: "linear-gradient(135deg, #7c3aed, #ec4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }

export default function About() {
  return (
    <div style={{ backgroundColor: "#0a0a0f" }}>

      {/* Hero */}
      <section className="pt-40 pb-24 px-6 text-center flex flex-col items-center gap-6">
        <span className="px-4 py-1 rounded-full border border-brand-border bg-brand-card text-brand-muted text-xs uppercase tracking-widest">About Us</span>
        <h1 className="font-display text-5xl md:text-6xl font-bold max-w-3xl">
          We are building for the <span style={gradientText}>creator economy</span>
        </h1>
        <p className="text-brand-muted text-lg max-w-2xl leading-relaxed">
          CreatorVault was born out of frustration. We were creators ourselves — spending more time managing tools than actually creating. So we built the platform we always wished existed.
        </p>
      </section>

      {/* Stats */}
      <section className="py-16 px-6 border-y border-brand-border">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "50K+", label: "Active Creators" },
            { value: "10M+", label: "Posts Generated" },
            { value: "120+", label: "Countries" },
            { value: "4.9★", label: "Average Rating" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-2">
              <span className="font-display text-4xl font-bold" style={gradientText}>{stat.value}</span>
              <span className="text-brand-muted text-sm">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Story */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto flex flex-col gap-6">
          <span className="px-4 py-1 rounded-full border border-brand-border bg-brand-card text-brand-muted text-xs uppercase tracking-widest w-fit">Our Story</span>
          <h2 className="font-display text-4xl font-bold text-white">From frustrated creators to <span style={gradientText}>building the solution</span></h2>
          <p className="text-brand-muted text-base leading-relaxed">In 2023, our founders were running creator accounts across Instagram, YouTube, and LinkedIn. Every week was the same story — hours lost switching between caption tools, scheduling apps, analytics dashboards, and design software. Nothing talked to each other. Nothing understood the creator workflow.</p>
          <p className="text-brand-muted text-base leading-relaxed">So we started building. First as an internal tool, then as something we shared with a few creator friends. Within 3 months, 500 creators were using it. We knew we were onto something real.</p>
          <p className="text-brand-muted text-base leading-relaxed">Today CreatorVault powers over 50,000 creators across 120 countries. We are still the same team — obsessed with making the creative process faster, smarter, and more human.</p>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-6 border-t border-brand-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 flex flex-col items-center gap-4">
            <span className="px-4 py-1 rounded-full border border-brand-border bg-brand-card text-brand-muted text-xs uppercase tracking-widest">Our Values</span>
            <h2 className="font-display text-4xl font-bold text-white">What we <span style={gradientText}>stand for</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((v) => (
              <div key={v.title} className="p-8 rounded-2xl border border-brand-border bg-brand-card hover:border-brand-purple transition-all duration-300 flex gap-5">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-brand-purple shrink-0" style={{ background: "rgba(124,58,237,0.15)" }}>{v.icon}</div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-white font-semibold text-lg">{v.title}</h3>
                  <p className="text-brand-muted text-sm leading-relaxed">{v.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 px-6 border-t border-brand-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 flex flex-col items-center gap-4">
            <span className="px-4 py-1 rounded-full border border-brand-border bg-brand-card text-brand-muted text-xs uppercase tracking-widest">The Team</span>
            <h2 className="font-display text-4xl font-bold text-white">The people <span style={gradientText}>behind CreatorVault</span></h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {team.map((member) => (
              <div key={member.name} className="p-6 rounded-2xl border border-brand-border bg-brand-card flex flex-col items-center gap-4 hover:border-brand-purple transition-all duration-300">
                <img src={member.avatar} alt={member.name} className="w-20 h-20 rounded-full object-cover" />
                <div className="text-center">
                  <p className="text-white font-semibold text-sm">{member.name}</p>
                  <p className="text-brand-muted text-xs mt-1">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}