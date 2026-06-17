import HeroSection from "@/components/landing/HeroSection";
import { ExchangeGrid } from "@/components/marketplace/ExchangeGrid";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { getDb } from "@/lib/db";

const HOW_IT_WORKS = [
  {
    step: "01",
    icon: "✦",
    title: "List Your Skills",
    desc: "Tell us what you're great at and what you want to learn. Our AI builds your profile instantly.",
  },
  {
    step: "02",
    icon: "⚡",
    title: "Get AI-Matched",
    desc: "Our algorithm finds perfect mutual matches — people who teach what you want and want what you teach.",
  },
  {
    step: "03",
    icon: "🚀",
    title: "Exchange & Grow",
    desc: "Schedule sessions in-app, swap knowledge, earn badges, and track your progress on the dashboard.",
  },
];

const KEY_FEATURES = [
  "AI-powered skill matching system",
  "Skill-for-skill exchange marketplace",
  "Personalized learning recommendations",
  "Progress tracking and achievement badges",
  "Secure messaging and session scheduling",
  "Community ratings and trust verification",
];

async function getFeaturedExchanges() {
  try {
    const db = getDb();
    const rows = db.prepare(`
      SELECT 
        e.id AS exchange_id,
        u.id AS user_id,
        u.name AS user_name,
        u.avatar AS user_avatar,
        u.location AS user_location,
        u.bio AS user_bio,
        u.rating AS user_rating,
        u.sessions_count AS user_sessions_count,
        e.match_score,
        st.id AS teaches_id,
        st.name AS teaches_name,
        st.category AS teaches_category,
        st.color AS teaches_color,
        st.icon AS teaches_icon,
        sl.id AS learns_id,
        sl.name AS learns_name,
        sl.category AS learns_category,
        sl.color AS learns_color,
        sl.icon AS learns_icon
      FROM exchanges e
      JOIN users u ON e.user_id = u.id
      JOIN skills st ON e.teaches_id = st.id
      JOIN skills sl ON e.learns_id = sl.id
      WHERE e.status = 'active' AND e.user_id != 'u_ak'
      ORDER BY e.match_score DESC
      LIMIT 3
    `).all() as any[];

    return rows.map((row) => ({
      id: row.exchange_id,
      userId: row.user_id,
      name: row.user_name,
      avatar: row.user_avatar,
      location: row.user_location,
      bio: row.user_bio,
      rating: row.user_rating,
      sessions: row.user_sessions_count,
      matchScore: row.match_score,
      teaches: {
        id: row.teaches_id,
        name: row.teaches_name,
        category: row.teaches_category,
        color: row.teaches_color,
        icon: row.teaches_icon,
      },
      learns: {
        id: row.learns_id,
        name: row.learns_name,
        category: row.learns_category,
        color: row.learns_color,
        icon: row.learns_icon,
      }
    }));
  } catch (err) {
    console.error("Failed to query database in Server Component:", err);
    return [];
  }
}

export default async function HomePage() {
  const featuredExchanges = await getFeaturedExchanges();

  return (
    <div className="min-h-screen bg-[#FFFACD]">
      <HeroSection />

      {/* How it works */}
      <section className="py-20">
        <div style={{ maxWidth: 1200, marginLeft: "auto", marginRight: "auto", paddingLeft: "2rem", paddingRight: "2rem", width: "100%", boxSizing: "border-box" }}>
          <div className="text-center mb-14">
            <p className="sus-step-indicator mb-3">Simple by design</p>
            <h2 className="font-black text-[#222] mb-3" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)" }}>
              How SUS works
            </h2>
            <p className="text-[15px] text-[#555] max-w-[420px] mx-auto">
              Three steps to start learning anything — without spending a dime.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOW_IT_WORKS.map((item) => (
              <div key={item.step} className="sus-card p-8 text-center border-t-4 border-black">
                <div className="text-[36px] mb-4">{item.icon}</div>
                <span className="inline-block text-[11px] font-black tracking-widest px-3 py-1 rounded-lg bg-[#f4f4f4] text-[#555] mb-4">
                  {item.step}
                </span>
                <h3 className="text-[18px] font-bold text-[#222] mb-3">{item.title}</h3>
                <p className="text-[14px] text-[#555] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key features */}
      <section className="py-16 bg-white/50">
        <div style={{ maxWidth: 1200, marginLeft: "auto", marginRight: "auto", paddingLeft: "2rem", paddingRight: "2rem", width: "100%", boxSizing: "border-box" }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="sus-step-indicator mb-3">Key Features</p>
              <h2 className="font-black text-[#222] mb-6" style={{ fontSize: "clamp(1.6rem, 3vw, 2.4rem)" }}>
                Everything you need to learn & teach
              </h2>
              <ul className="space-y-4">
                {KEY_FEATURES.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-[15px] text-[#444]">
                    <span className="text-[#2D6A4F] font-bold mt-0.5">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <div className="sus-card p-8 border-l-6 border-[#E63946]" style={{ borderLeft: "6px solid #E63946" }}>
              <h3 className="text-[20px] font-bold text-[#222] mb-4">Our Impact</h3>
              <p className="text-[15px] text-[#555] leading-relaxed mb-4">
                SUS AI democratizes education by allowing anyone to learn without financial constraints
                while empowering individuals to monetize their expertise through knowledge exchange.
              </p>
              <p className="text-[14px] text-[#666] leading-relaxed">
                The platform fosters community collaboration, reduces educational inequality,
                and helps people develop job-ready skills in an increasingly competitive world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured exchanges */}
      <section className="py-20">
        <div style={{ maxWidth: 1200, marginLeft: "auto", marginRight: "auto", paddingLeft: "2rem", paddingRight: "2rem", width: "100%", boxSizing: "border-box" }}>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <h2 className="font-black text-[#222] mb-2" style={{ fontSize: "clamp(1.6rem, 3vw, 2.4rem)" }}>
                🤝 AI Match Suggestions
              </h2>
              <p className="text-[14px] text-[#555]">
                Top-matched skill trades happening right now
              </p>
            </div>
            <Link href="/marketplace">
              <button className="sus-btn-outline text-[13px] py-2.5 px-5 inline-flex items-center gap-2">
                View All <ArrowRight size={14} />
              </button>
            </Link>
          </div>
          <ExchangeGrid exchanges={featuredExchanges} isLoading={false} />
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20">
        <div style={{ maxWidth: 1200, marginLeft: "auto", marginRight: "auto", paddingLeft: "2rem", paddingRight: "2rem", width: "100%", boxSizing: "border-box" }}>
          <div className="sus-card px-8 py-16 sm:px-16 sm:py-20 text-center border-t-6 border-[#2D6A4F]" style={{ borderTop: "6px solid #2D6A4F" }}>
            <h2 className="font-black text-[#222] mb-4" style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.6rem)" }}>
              Your skills are worth more than you think.
            </h2>
            <p className="text-[15px] text-[#555] max-w-[400px] mx-auto mb-9">
              Join 12,000+ learners trading skills across 87 countries.
            </p>
            <Link href="/skills">
              <button className="sus-btn-oval inline-flex items-center gap-2">
                Start Trading Skills →
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-black/10 bg-white/30">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left" style={{ maxWidth: 1200, marginLeft: "auto", marginRight: "auto", paddingLeft: "2rem", paddingRight: "2rem", width: "100%", boxSizing: "border-box" }}>
          <p className="text-[13px] text-[#888]">
            © 2026 SUS Platform · Knowledge is currency.
          </p>
          <div className="flex gap-6">
            {["About", "Blog", "Careers", "Privacy", "Terms"].map((t) => (
              <button key={t} className="bg-transparent border-none cursor-pointer text-[13px] text-[#888] hover:text-[#222]">
                {t}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
