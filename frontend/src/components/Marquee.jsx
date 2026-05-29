const tagsRow1 = [
  "AI Content Generation", "Instagram Captions", "YouTube Scripts", "Brand Voice",
  "Viral Ideas", "Trending Posts", "Thread Writer", "Reel Scripts",
  "Email Campaigns", "Hashtag Generator", "Content Calendar", "Story Ideas",
]

const tagsRow2 = [
  "150% Subscriber Growth", "10x Faster Content", "Adaptive Intelligence",
  "Smart Scheduling", "Audience Targeting", "Engagement Boost",
  "Multi-Platform", "Analytics Insights", "Creator Economy", "Monetization Tools",
]

function MarqueeRow({ tags, reverse = false }) {
  const doubled = [...tags, ...tags]

  return (
    <div className="overflow-hidden w-full py-2">
      <div
        className="flex gap-4 w-max"
        style={{
          animation: `marquee${reverse ? "Reverse" : ""} 30s linear infinite`,
        }}
      >
        {doubled.map((tag, i) => (
          <span
            key={i}
            className="px-5 py-2 rounded-full border border-brand-border bg-brand-card text-brand-muted text-sm whitespace-nowrap hover:border-brand-purple hover:text-white transition-all cursor-default"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Marquee() {
  return (
    <section className="py-12 border-y border-brand-border overflow-hidden">
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marqueeReverse {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
      `}</style>
      <MarqueeRow tags={tagsRow1} />
      <MarqueeRow tags={tagsRow2} reverse={true} />
    </section>
  )
}