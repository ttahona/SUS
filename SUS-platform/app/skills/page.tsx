"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Search } from "lucide-react";
import { useState } from "react";

const CATEGORIES = [
  { name: "💻 Technology & Programming", image: "/skills/Technology Programming.jpg", href: "/marketplace?category=Engineering", height: "h-[250px]" },
  { name: "🎨 Design & Creativity",       image: "/skills/art and design.jpg",          href: "/marketplace?category=Design",      height: "h-[120px]" },
  { name: "🌍 Languages",                 image: "/skills/Languages.jpg",               href: "/marketplace?category=Language",    height: "h-[180px]" },
  { name: "🎵 Music & Arts",              image: "/skills/Music Arts.webp",             href: "/marketplace?category=Music",       height: "h-[250px]" },
  { name: "📈 Business & Marketing",      image: "/skills/Business Marketing.webp",     href: "/marketplace?category=Business",    height: "h-[120px]" },
  { name: "💰 Finance",                   image: "/skills/Finance.webp",                href: "/marketplace?category=Business",    height: "h-[180px]" },
  { name: "🎓 Academic Skills",           image: "/skills/Academic Skills.jpg",         href: "/marketplace?category=Engineering", height: "h-[250px]" },
  { name: "🎤 Communication & Career",    image: "/skills/Communication Career.png",    href: "/marketplace?category=Business",    height: "h-[120px]" },
  { name: "🏃 Health & Lifestyle",        image: "/skills/Health Lifestyle.avif",       href: "/marketplace?category=Creative",    height: "h-[180px]" },
  { name: "🛠 Practical Skills",          image: "/skills/Practical Skills.webp",       href: "/marketplace?category=Creative",    height: "h-[250px]" },
  { name: "🌟 Emerging Skills",           image: "/skills/Emerging Skills.avif",        href: "/marketplace?category=Engineering", height: "h-[120px]" },
];

export default function SkillBrowserPage() {
  const [search, setSearch] = useState("");

  const filtered = CATEGORIES.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#FFFACD] pt-[60px] pb-24 lg:pb-10">
      <div 
        className="py-10" 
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
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h1 className="font-black text-[#222] mb-2" style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)" }}>
            Select Your Skills
          </h1>
          <p className="text-[16px] text-[#555] mb-8">
            Choose the paths you want to master.
          </p>

          <div className="relative max-w-[420px] mx-auto">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#aaa] pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search skill categories..."
              className="w-full pl-11 pr-4 py-3.5 rounded-xl text-[14px] text-[#222] placeholder-[#aaa] bg-white border border-[#ccc] outline-none focus:border-black transition-all"
            />
          </div>
        </motion.div>

        {/* Masonry grid — matches design folder */}
        <div className="sus-masonry">
          {filtered.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link href={cat.href} className="block no-underline">
                <div className="sus-skill-card group">
                  <div className={`relative ${cat.height} overflow-hidden bg-[#222]`}>
                    <Image
                      src={cat.image}
                      alt={cat.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-5 text-center">
                    <h3 className="font-bold text-[#333] text-[15px]">{cat.name}</h3>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <div className="text-4xl mb-4">🔍</div>
            <p className="text-[#888] text-[15px]">No categories found for &quot;{search}&quot;</p>
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-14 text-center"
        >
          <p className="text-[14px] text-[#888] mb-4">Ready to find your match?</p>
          <Link href="/marketplace">
            <button className="sus-btn-primary inline-flex items-center gap-2">
              Browse AI Matches <ArrowRight size={15} />
            </button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
