"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  variant?: "default" | "match" | "progress" | "request";
  onClick?: () => void;
}

export function GlassCard({
  children,
  className = "",
  hover = false,
  variant = "default",
  onClick,
}: GlassCardProps) {
  const variantClass = {
    default: "sus-card",
    match: "sus-match-card",
    progress: "sus-progress-card",
    request: "sus-request-card",
  }[variant];

  return (
    <motion.div
      whileHover={hover ? { y: -4 } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      onClick={onClick}
      className={`${variantClass} ${hover ? "cursor-pointer" : ""} ${className}`}
    >
      {children}
    </motion.div>
  );
}
