"use client";

import { motion } from "framer-motion";

interface AIMatchRingProps {
  partners: any[];
}

export function AIMatchRing({ partners = [] }: AIMatchRingProps) {
  // Fixed-size SVG design (340×340) that scales via CSS
  const SIZE = 340;
  const CX = SIZE / 2; // 170
  const CY = SIZE / 2; // 170
  const R = 120;       // Orbit radius — reduced from 130 so avatars have more breathing room

  return (
    <div className="flex flex-col items-center w-full">
      {/* Responsive wrapper — max 480px to fill the wider (2-col) card */}
      <div className="relative w-full max-w-[480px] aspect-square mx-auto">

        {/* Outer rotating dashed ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 rounded-full"
          style={{ border: "1px dashed rgba(0,255,136,0.14)" }}
        />

        {/* Inner counter-rotating ring */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="absolute rounded-full"
          style={{ inset: "12%", border: "1px dashed rgba(0,212,255,0.12)" }}
        />

        {/* Center ambient glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/3 h-1/3 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(0,255,136,0.18) 0%, transparent 70%)", filter: "blur(10px)" }}
        />

        {/* SVG connector lines — scales with container */}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          fill="none"
          preserveAspectRatio="xMidYMid meet"
        >
          {partners.map((p) => {
            const rad = (p.angle * Math.PI) / 180;
            const x = CX + R * Math.cos(rad);
            const y = CY + R * Math.sin(rad);
            return (
              <motion.line
                key={p.id}
                x1={CX} y1={CY}
                x2={x}  y2={y}
                stroke={p.color}
                strokeWidth="1"
                strokeOpacity="0.4"
                strokeDasharray="8 5"
                animate={{ strokeDashoffset: [0, -26] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />
            );
          })}
        </svg>

        {/* Center user hub */}
        <motion.div
          animate={{ scale: [1, 1.09, 1] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center"
        >
          <div
            className="w-[60px] h-[60px] rounded-2xl flex items-center justify-center font-black text-[13px] text-black"
            style={{
              background: "linear-gradient(135deg, #00ff88, #00d4ff)",
              boxShadow: "0 0 40px rgba(0,255,136,0.45), 0 0 80px rgba(0,212,255,0.15), 0 0 0 3px rgba(0,255,136,0.18)",
            }}
          >
            AK
          </div>
        </motion.div>

        {/* Partner avatars — percentage-based so they scale */}
        {partners.map((p, i) => {
          const rad = (p.angle * Math.PI) / 180;
          const leftPct = ((CX + R * Math.cos(rad)) / SIZE) * 100;
          const topPct  = ((CY + R * Math.sin(rad)) / SIZE) * 100;

          return (
            <motion.div
              key={p.id}
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 3.5 + i * 0.5, delay: i * 0.3, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ scale: 1.3 }}
              className="absolute z-10 cursor-pointer group"
              style={{
                left: `${leftPct}%`,
                top: `${topPct}%`,
                transform: "translate(-50%, -50%)",
              }}
            >
              {/* Tooltip — only on hover, strictly opacity-0 default */}
              <div
                className="absolute -top-10 left-1/2 -translate-x-1/2 pointer-events-none whitespace-nowrap z-20"
                style={{ opacity: 0, transition: "opacity 0.15s" }}
              >
                <div
                  className="rounded-lg px-2.5 py-1 text-[10px] font-semibold"
                  style={{
                    background: "rgba(0,0,0,0.9)",
                    border: `1px solid ${p.color}40`,
                    color: p.color,
                    backdropFilter: "blur(12px)",
                  }}
                >
                  {p.name} · {p.skill}
                </div>
              </div>

              {/* On-hover tooltip via CSS sibling approach */}
              <style>{`
                .partner-node-${i}:hover .partner-tooltip-${i} { opacity: 1 !important; }
              `}</style>

              <div className={`partner-node-${i} relative flex flex-col items-center`}>
                <div className={`partner-tooltip-${i} absolute -top-10 left-1/2 -translate-x-1/2 pointer-events-none whitespace-nowrap z-20`}
                  style={{ opacity: 0, transition: "opacity 0.15s" }}>
                  <div className="rounded-lg px-2.5 py-1 text-[10px] font-semibold"
                    style={{ background: "rgba(0,0,0,0.9)", border: `1px solid ${p.color}40`, color: p.color, backdropFilter: "blur(12px)" }}>
                    {p.name} · {p.skill}
                  </div>
                </div>

                {/* Avatar circle */}
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-[11px] text-black"
                  style={{
                    background: `linear-gradient(135deg, ${p.color}ee, ${p.color}66)`,
                    boxShadow: `0 0 18px ${p.color}50, 0 0 0 2px ${p.color}28`,
                  }}
                >
                  {p.avatar}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Caption */}
      <div className="mt-4 text-center">
        <p className="text-[13px] font-bold text-white">AI Match Orbit</p>
        <p className="text-[11px] mt-0.5" style={{ color: "rgba(255,255,255,0.3)" }}>
          {partners.length} active learning partners
        </p>
      </div>
    </div>
  );
}
