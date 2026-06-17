"use client";

import { motion } from "framer-motion";
import { Skill } from "@/lib/mock-data";

interface FloatingSkillCardProps {
  skill: Skill;
  style?: React.CSSProperties;
  delay?: number;
  duration?: number;
}

export function FloatingSkillCard({ skill, style, delay = 0, duration = 4.5 }: FloatingSkillCardProps) {
  return (
    <motion.div
      style={style}
      animate={{ y: [-10, 10, -10], rotate: [-1, 1, -1] }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
      whileHover={{ scale: 1.12, y: -18, rotate: 0, transition: { duration: 0.25 } }}
      className="absolute cursor-pointer select-none"
    >
      <div
        className="flex items-center gap-3 px-4 py-3 rounded-2xl"
        style={{
          background: "rgba(0,0,0,0.7)",
          backdropFilter: "blur(20px)",
          border: `1px solid ${skill.color}40`,
          boxShadow: `0 0 24px ${skill.color}22, 0 8px 32px rgba(0,0,0,0.6), inset 0 1px 0 ${skill.color}15`,
        }}
      >
        <span className="text-xl leading-none">{skill.icon}</span>
        <div>
          <p className="text-[13px] font-bold text-white leading-tight whitespace-nowrap">{skill.name}</p>
          <p className="text-[10px] font-semibold uppercase tracking-widest mt-0.5" style={{ color: skill.color }}>
            {skill.category}
          </p>
        </div>

        {/* Neon corner dot */}
        <div
          className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full"
          style={{ background: skill.color, boxShadow: `0 0 6px ${skill.color}` }}
        />
      </div>
    </motion.div>
  );
}
