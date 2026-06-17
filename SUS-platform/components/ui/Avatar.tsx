"use client";

import { motion } from "framer-motion";

interface AvatarProps {
  initials: string;
  size?: "sm" | "md" | "lg" | "xl";
  glow?: boolean;
  color?: string;
  className?: string;
}

const sizes = {
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-12 h-12 text-base",
  xl: "w-16 h-16 text-lg",
};

// Generate gradient from initials for deterministic coloring
function getGradient(initials: string) {
  const gradients = [
    "from-cyan-400 to-violet-400",
    "from-violet-400 to-pink-400",
    "from-pink-400 to-orange-400",
    "from-emerald-400 to-cyan-400",
    "from-orange-400 to-pink-400",
  ];
  const code = initials.charCodeAt(0) + (initials.charCodeAt(1) || 0);
  return gradients[code % gradients.length];
}

export function Avatar({ initials, size = "md", glow = false, color, className = "" }: AvatarProps) {
  const gradient = getGradient(initials);

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className={`
        relative rounded-full bg-gradient-to-br ${gradient}
        flex items-center justify-center font-bold text-midnight
        ${sizes[size]}
        ${glow ? "shadow-glow-sm-cyan ring-2 ring-cyan-400/30" : ""}
        ${className}
      `}
      style={color ? { background: `linear-gradient(135deg, ${color}88, ${color}44)` } : undefined}
    >
      {initials}
      {/* Online indicator */}
      <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-midnight shadow-glow-sm-cyan" />
    </motion.div>
  );
}
