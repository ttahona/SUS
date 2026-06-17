"use client";

import { motion } from "framer-motion";
import { Achievement } from "@/lib/mock-data";
import { Lock } from "lucide-react";

interface AchievementBadgeProps {
  achievement: Achievement;
  index?: number;
}

export function AchievementBadge({ achievement, index = 0 }: AchievementBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.75, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: index * 0.09 + 0.3 }}
      className="flex flex-col items-center gap-2 cursor-pointer group relative"
    >
      <motion.div
        animate={achievement.earned ? { y: [-3, 3, -3] } : {}}
        transition={{ duration: 4 + index * 0.5, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ scale: 1.08 }}
        className={`relative w-[70px] h-[70px] rounded-2xl flex items-center justify-center transition-all ${
          achievement.earned
            ? "bg-[#E8F5E9] border-2 border-[#B7E4C7] shadow-md"
            : "bg-[#f4f4f4] border-2 border-[#ddd]"
        }`}
      >
        {achievement.earned ? (
          <span className="text-[28px] leading-none">{achievement.icon}</span>
        ) : (
          <Lock size={18} className="text-[#ccc]" />
        )}
      </motion.div>

      <p className={`text-[11px] font-bold text-center leading-tight max-w-[80px] ${
        achievement.earned ? "text-[#2D6A4F]" : "text-[#aaa]"
      }`}>
        {achievement.title}
      </p>

      {/* Tooltip */}
      <div className="absolute -top-12 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20 whitespace-nowrap">
        <div className="px-3 py-1.5 rounded-lg text-[11px] font-medium bg-black text-white">
          {achievement.description}
        </div>
      </div>
    </motion.div>
  );
}
