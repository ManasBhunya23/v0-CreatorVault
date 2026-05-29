const testimonials = [
  {
    name: "Priya Sharma",
    handle: "@priyacreates",
    avatar: "https://i.pravatar.cc/40?img=10",
    text: "CreatorVault completely changed how I create content. I went from spending 4 hours on captions to 20 minutes. My engagement is up 180% in 2 months.",
    role: "Instagram Creator · 280K followers",
  },
  {
    name: "Arjun Mehta",
    handle: "@arjunbuilds",
    avatar: "https://i.pravatar.cc/40?img=11",
    text: "The AI actually understands my brand voice. Every post sounds like me, not some generic robot. This is the tool I've been waiting for.",
    role: "YouTuber · 150K subscribers",
  },
  {
    name: "Sneha Kapoor",
    handle: "@snehakstyle",
    avatar: "https://i.pravatar.cc/40?img=12",
    text: "Scheduling across Instagram and LinkedIn used to be a nightmare. Now it takes me 10 minutes for the whole week. Absolutely worth it.",
    role: "Lifestyle Creator · 95K followers",
  },
  {
    name: "Rahul Verma",
    handle: "@rahulvtech",
    avatar: "https://i.pravatar.cc/40?img=13",
    text: "I run a small content agency and CreatorVault's team features are a lifesaver. My team can collaborate and approve content without any chaos.",
    role: "Content Agency Owner",
  },
  {
    name: "Ananya Singh",
    handle: "@ananyafit",
    avatar: "https://i.pravatar.cc/40?img=14",
    text: "From YouTube scripts to email newsletters — everything in one place. I've tried 6 other tools and nothing comes close to this.",
    role: "Fitness Creator · 320K followers",
  },
  {
    name: "Vikram Nair",
    handle: "@vikramnair",
    avatar: "https://i.pravatar.cc/40?img=15",
    text: "The analytics alone are worth it. I finally understand what content actually works for my audience instead of just guessing.",
    role: "Finance Creator · 210K followers",
  },
  {
    name: "Meera Joshi",
    handle: "@meeracooks",
    avatar: "https://i.pravatar.cc/40?img=16",
    text: "I was skeptical about AI content tools but this one is different. It learns your niche and the output is genuinely good from day one.",
    role: "Food Creator · 180K followers",
  },
  {
    name: "Karan Malhotra",
    handle: "@karantravel",
    avatar: "https://i.pravatar.cc/40?img=17",
    text: "My Instagram growth was stuck at 2K for months. After using CreatorVault for consistent posting I hit 50K in under 3 months.",
    role: "Travel Creator · 50K followers",
  },
  {
    name: "Divya Reddy",
    handle: "@divyareddy",
    avatar: "https://i.pravatar.cc/40?img=18",
    text: "Thread writing used to take me an hour. Now I have a full Twitter thread ready in 5 minutes and it performs better than anything I wrote manually.",
    role: "Tech Writer · 75K followers",
  },
]

function Stars() {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <svg key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const col1 = testimonials.slice(0, 3)
  const col2 = testimonials.slice(3, 6)
  const col3 = testimonials.slice(6, 9)

  return (
    <section className="py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16 flex flex-col items-center gap-4">
          <span className="px-4 py-1 rounded-full border border-brand-border bg-brand-card text-brand-muted text-xs uppercase tracking-widest">
            Testimonials
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            Creators who{" "}
            <span style={{ background: "linear-gradient(135deg, #7c3aed, #ec4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              love CreatorVault
            </span>
          </h2>
          <p className="text-brand-muted text-lg max-w-xl">
            Join thousands of creators already using CreatorVault to grow faster and create better content.
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[col1, col2, col3].map((col, ci) => (
            <div key={ci} className="flex flex-col gap-6">
              {col.map((t) => (
                <div key={t.handle} className="p-6 rounded-2xl border border-brand-border bg-brand-card flex flex-col gap-4 hover:border-brand-purple transition-all duration-300">
                  <Stars />
                  <p className="text-brand-light text-sm leading-relaxed">"{t.text}"</p>
                  <div className="flex items-center gap-3 pt-2 border-t border-brand-border">
                    <img src={t.avatar} alt={t.name} className="w-9 h-9 rounded-full object-cover" />
                    <div>
                      <p className="text-white text-sm font-semibold">{t.name}</p>
                      <p className="text-brand-muted text-xs">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}