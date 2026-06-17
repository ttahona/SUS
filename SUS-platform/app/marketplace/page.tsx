"use client";

import { useState, useEffect, useMemo } from "react";
import { ExchangeCard } from "@/components/marketplace/ExchangeCard";
import { Search, Zap, TrendingUp, Users, Star, Grid } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const CATEGORIES = ["All", "Engineering", "Design", "Language", "Music", "Creative", "Business"];
const SORT_OPTIONS = ["Best Match", "Top Rated", "Most Sessions", "Newest"];

const CATEGORY_IMAGES: Record<string, string> = {
  "All":         "/skills/Technology Programming.jpg",
  "Engineering": "/skills/Technology Programming.jpg",
  "Design":      "/skills/art and design.jpg",
  "Language":    "/skills/Languages.jpg",
  "Music":       "/skills/Music Arts.webp",
  "Creative":    "/skills/art and design.jpg",
  "Business":    "/skills/Business Marketing.webp",
};

export default function MarketplacePage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeSort,     setActiveSort]     = useState("Best Match");
  const [searchQuery,    setSearchQuery]    = useState("");
  const [exchanges,      setExchanges]      = useState<any[]>([]);
  const [isLoading,      setIsLoading]      = useState(true);

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    const params = new URLSearchParams({ category: activeCategory, sort: activeSort, query: searchQuery });
    fetch(`/api/exchanges?${params}`)
      .then((r) => r.json())
      .then((data) => { if (active) { setExchanges(data.exchanges || []); setIsLoading(false); } })
      .catch(() => { if (active) setIsLoading(false); });
    return () => { active = false; };
  }, [activeCategory, activeSort, searchQuery]);

  const dedupedExchanges = useMemo(() => {
    const map = new Map<string, any>();
    for (const ex of exchanges) {
      const uid = ex.userId;
      if (!map.has(uid)) {
        map.set(uid, { ...ex, extraTeachSkills: [] });
      } else {
        map.get(uid).extraTeachSkills.push(ex.teaches);
      }
    }
    return Array.from(map.values());
  }, [exchanges]);

  return (
    <div className="min-h-screen bg-[#FFFACD] pt-[60px] pb-24 lg:pb-10">
      <div 
        className="flex gap-8" 
        style={{ 
          maxWidth: 1200, 
          marginLeft: "auto", 
          marginRight: "auto", 
          paddingLeft: "2rem", 
          paddingRight: "2rem", 
          width: "100%", 
          boxSizing: "border-box",
          minHeight: "calc(100vh - 60px)" 
        }}
      >

        {/* Sidebar filters */}
        <div className="hidden lg:flex w-[240px] shrink-0 flex-col gap-5 p-5 border-r border-black/5 bg-white/40 overflow-y-auto">

          <div className="relative">
            <Search size={13} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#aaa] pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skills..."
              className="w-full pl-10 pr-4 py-2.5 rounded-lg text-[13px] text-[#222] placeholder-[#aaa] bg-white border border-[#ccc] outline-none focus:border-black transition-all"
            />
          </div>

          <div className="relative h-[90px] rounded-xl overflow-hidden shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={CATEGORY_IMAGES[activeCategory] || CATEGORY_IMAGES["All"]}
              alt={activeCategory}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-2 left-3">
              <p className="text-[9px] font-bold text-white/70 tracking-widest uppercase">Category</p>
              <p className="text-[13px] font-black text-white">{activeCategory}</p>
            </div>
            <div className="absolute top-2 right-2 bg-[#E63946] text-white text-[9px] font-black px-2 py-0.5 rounded-full">
              {dedupedExchanges.length}
            </div>
          </div>

          <div>
            <p className="text-[10px] font-bold text-[#888] tracking-widest uppercase mb-2">Category</p>
            <div className="flex flex-col gap-1">
              {CATEGORIES.map((cat) => {
                const isA = cat === activeCategory;
                return (
                  <button key={cat} onClick={() => setActiveCategory(cat)}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-[13px] font-semibold transition-all cursor-pointer text-left w-full border ${
                      isA ? "bg-black text-white border-black"
                          : "bg-white text-[#555] border-[#ddd] hover:border-black/30"
                    }`}>
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-[10px] font-bold text-[#888] tracking-widest uppercase mb-2">Sort By</p>
            <div className="flex flex-col gap-1">
              {SORT_OPTIONS.map((opt) => {
                const isA = opt === activeSort;
                return (
                  <button key={opt} onClick={() => setActiveSort(opt)}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-[13px] font-semibold cursor-pointer w-full text-left transition-all border ${
                      isA ? "bg-[#E63946] text-white border-[#E63946]"
                          : "bg-white text-[#555] border-[#ddd] hover:border-[#E63946]/30"
                    }`}>
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          <Link href="/skills">
            <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-[13px] font-bold text-white bg-black border-none cursor-pointer hover:bg-[#333] transition-colors">
              <Grid size={13} /> Browse All Skills
            </button>
          </Link>

          <div className="sus-card-sm p-4 mt-auto">
            <p className="text-[10px] font-bold text-[#888] tracking-widest uppercase mb-3">Platform Stats</p>
            <div className="space-y-3">
              {[
                { icon: Users,      value: "12,400+", label: "Skill Traders" },
                { icon: TrendingUp, value: "98%",     label: "Match Accuracy" },
                { icon: Star,       value: "4.8",     label: "Avg. Rating" },
              ].map((s) => (
                <div key={s.label} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 bg-[#f4f4f4]">
                    <s.icon size={12} className="text-[#E63946]" />
                  </div>
                  <div>
                    <p className="text-[13px] font-bold text-[#222] leading-tight">{s.value}</p>
                    <p className="text-[11px] text-[#888]">{s.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="flex-1 min-w-0 overflow-y-auto p-5 lg:p-8">

          <div className="relative mb-4 lg:hidden">
            <Search size={13} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#aaa] pointer-events-none" />
            <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skills or people..."
              className="w-full pl-10 pr-4 py-3 rounded-xl text-[14px] text-[#222] placeholder-[#aaa] bg-white border border-[#ccc] outline-none focus:border-black" />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 mb-5 lg:hidden">
            {CATEGORIES.map((cat) => (
              <button key={cat} onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-[12px] font-semibold whitespace-nowrap cursor-pointer transition-all border ${
                  cat === activeCategory ? "bg-black text-white border-black"
                                        : "bg-white text-[#555] border-[#ddd]"
                }`}>{cat}
              </button>
            ))}
          </div>

          <div className="dashboard-header text-center mb-8 relative">
            <div className="hidden sm:flex absolute right-0 top-0 gap-2">
              <Link href="/dashboard">
                <button className="sus-btn-outline text-[12px] py-2 px-4">My Students 📈</button>
              </Link>
            </div>
            <h1 className="font-black text-[#222] text-[26px] lg:text-[32px] mb-2">
              🤝 AI Match Suggestions
            </h1>
            <p className="text-[15px] text-[#555]">
              Based on your profile, here are learners looking for you!
            </p>
          </div>

          <div className="flex items-center gap-3 p-4 rounded-xl mb-6 bg-white border border-[#E63946]/20 shadow-sm">
            <div className="w-9 h-9 rounded-lg shrink-0 bg-[#E63946]/10 flex items-center justify-center">
              <Zap size={14} className="text-[#E63946]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-bold text-[#222]">AI matched these results to your profile</p>
              <p className="text-[12px] text-[#888] mt-0.5 truncate">
                Based on: <span className="text-[#E63946] font-semibold">React.js</span> ↔ <span className="text-[#2D6A4F] font-semibold">Spanish</span> · {dedupedExchanges.length} matches
              </p>
            </div>
          </div>

          {isLoading ? (
            <div className="flex flex-wrap gap-6 justify-center">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="animate-pulse w-[300px] h-[320px] rounded-[15px] bg-white shadow-sm" />
              ))}
            </div>
          ) : dedupedExchanges.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-[16px] font-bold text-[#222] mb-1">No Matches Found</h3>
              <p className="text-[13px] text-[#888] max-w-[260px]">Try adjusting your search or picking another category.</p>
            </div>
          ) : (
            <motion.div layout className="flex flex-wrap gap-6 justify-center">
              {dedupedExchanges.map((ex, i) => (
                <ExchangeCard key={ex.id} user={ex} index={i} />
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
