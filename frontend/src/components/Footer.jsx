import { ArrowRight } from "lucide-react"

const footerLinks = {
  Product: ["Features", "Pricing", "How it Works", "Changelog", "Roadmap"],
  Company: ["About", "Blog", "Careers", "Press", "Contact"],
  Resources: ["Documentation", "Tutorials", "Community", "Support", "Status"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "GDPR"],
}

const socials = [
  { label: "TW", href: "#" },
  { label: "IG", href: "#" },
  { label: "LI", href: "#" },
  { label: "YT", href: "#" },
]

const avatars = [
  "https://i.pravatar.cc/40?img=20",
  "https://i.pravatar.cc/40?img=21",
  "https://i.pravatar.cc/40?img=22",
  "https://i.pravatar.cc/40?img=23",
]

export default function Footer() {
  return (
    <>
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto rounded-3xl p-12 text-center flex flex-col items-center gap-8 relative overflow-hidden" style={{ background: "linear-gradient(135deg, rgba(124,58,237,0.3), rgba(236,72,153,0.2))", border: "1px solid rgba(124,58,237,0.4)" }}>
          <div className="absolute inset-0 blur-[80px] opacity-30" style={{ background: "radial-gradient(circle at 50% 50%, #7c3aed, #ec4899)" }} />
          <div className="relative z-10 flex flex-col items-center gap-6">
            <div className="flex -space-x-3">
              {avatars.map((src, i) => (
                <img key={i} src={src} alt="user" className="w-10 h-10 rounded-full border-2 border-brand-dark object-cover" />
              ))}
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white">Ready to grow your creator empire?</h2>
            <p className="text-brand-muted text-lg max-w-xl">Join 50,000+ creators already using CreatorVault to generate content, grow faster, and earn more.</p>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a href="#" className="flex items-center gap-2 px-8 py-3 rounded-full text-white font-semibold text-sm hover:opacity-90 transition-opacity" style={{ background: "linear-gradient(135deg, #7c3aed, #ec4899)" }}>
                Start for Free <ArrowRight size={16} />
              </a>
              <a href="#pricing" className="flex items-center gap-2 px-8 py-3 rounded-full border border-brand-border text-brand-muted hover:text-white hover:border-brand-purple transition-all text-sm font-semibold">
                View Pricing
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-brand-border px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-12 mb-16">
            <div className="col-span-2 flex flex-col gap-5">
              <span className="font-display text-2xl font-extrabold" style={{ background: "linear-gradient(135deg, #7c3aed, #ec4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                CreatorVault
              </span>
              <p className="text-brand-muted text-sm leading-relaxed max-w-xs">The all-in-one AI platform built for the creator economy. Generate, schedule, and grow.</p>
              <div className="flex items-center gap-3">
                {socials.map((s, i) => (
                  <a key={i} href={s.href} className="w-9 h-9 rounded-full border border-brand-border flex items-center justify-center text-brand-muted hover:text-white hover:border-brand-purple transition-all text-xs font-semibold">
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category} className="flex flex-col gap-4">
                <h4 className="text-white text-sm font-semibold">{category}</h4>
                <ul className="flex flex-col gap-3">
                  {links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-brand-muted text-sm hover:text-white transition-colors">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="pt-8 border-t border-brand-border flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-brand-muted text-xs">© 2025 CreatorVault. All rights reserved.</p>
            <p className="text-brand-muted text-xs">Built for the creator economy 🚀</p>
          </div>
        </div>
      </footer>
    </>
  )
}