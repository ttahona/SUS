"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Search } from "lucide-react";
import { useState } from "react";

const CATEGORIES = [
  { name: "💻 Technology & Programming", image: "/skills/Technology Programming.jpg", href: "/marketplace?category=Engineering&from=learning", height: "h-[180px]" },
  { name: "🎨 Design & Creativity",       image: "/skills/art and design.jpg",          href: "/marketplace?category=Design&from=learning",      height: "h-[180px]" },
  { name: "🌍 Languages",                 image: "/skills/Languages.jpg",               href: "/marketplace?category=Language&from=learning",    height: "h-[180px]" },
  { name: "🎵 Music & Arts",              image: "/skills/Music Arts.webp",             href: "/marketplace?category=Music&from=learning",       height: "h-[180px]" },
  { name: "📈 Business & Marketing",      image: "/skills/Business Marketing.webp",     href: "/marketplace?category=Business&from=learning",    height: "h-[180px]" },
  { name: "💰 Finance",                   image: "/skills/Finance.webp",                href: "/marketplace?category=Business&from=learning",    height: "h-[180px]" },
  { name: "🎓 Academic Skills",           image: "/skills/Academic Skills.jpg",         href: "/marketplace?category=Engineering&from=learning", height: "h-[180px]" },
  { name: "🎤 Communication & Career",    image: "/skills/Communication Career.png",    href: "/marketplace?category=Business&from=learning",    height: "h-[180px]" },
  { name: "🏃 Health & Lifestyle",        image: "/skills/Health Lifestyle.avif",       href: "/marketplace?category=Creative&from=learning",    height: "h-[180px]" },
  { name: "🛠 Practical Skills",          image: "/skills/Practical Skills.webp",       href: "/marketplace?category=Creative&from=learning",    height: "h-[180px]" },
];

export default function LearningPage() {
  const [search, setSearch] = useState("");

  const filtered = CATEGORIES.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#FFFACD] pt-[60px] pb-24 lg:pb-10">
      <div 
        className="py-10 flex flex-col gap-8" 
        style={{ 
          maxWidth: 1200, 
          marginLeft: "auto", 
          marginRight: "auto", 
          paddingLeft: "2rem", 
          paddingRight: "2rem", 
          width: "100%", 
          boxSizing: "border-box" 
        }}
      >
        {/* Header */}
        <div className="text-center">
          <h1 className="font-black text-[#222] text-[28px] lg:text-[36px] mb-2">
            🎓 Skill Learning Categories
          </h1>
          <p className="text-[15px] text-[#555] mb-6">
            Select a category to view matched exchange mentors available to teach you.
          </p>

          <div className="relative max-w-[420px] mx-auto">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#aaa] pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search learning categories..."
              className="w-full pl-11 pr-4 py-3.5 rounded-xl text-[14px] text-[#222] placeholder-[#aaa] bg-white border-2 border-black outline-none focus:border-[#E63946] transition-all"
            />
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filtered.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link href={cat.href} className="block no-underline">
                <div className="sus-card hover:translate-y-[-4px] transition-transform overflow-hidden bg-white">
                  <div className={`relative ${cat.height} overflow-hidden bg-black/5`}>
                    <Image
                      src={cat.image}
                      alt={cat.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-4 flex items-center justify-between border-t-2 border-black bg-white">
                    <h3 className="font-bold text-[#222] text-[14px]">{cat.name}</h3>
                    <ArrowRight size={14} className="text-[#E63946]" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 bg-white rounded-2xl border-2 border-black">
            <div className="text-4xl mb-4">🔍</div>
            <p className="text-[#888] text-[15px]">No categories found for &quot;{search}&quot;</p>
          </div>
        )}
      </div>
    </div>
  );
}
