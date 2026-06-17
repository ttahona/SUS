"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Star, MapPin, MessageSquare, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

interface ExchangeCardProps {
  user: any;
  index?: number;
}

export function ExchangeCard({ user, index = 0 }: ExchangeCardProps) {
  const [extraExpanded, setExtraExpanded] = useState(false);
  const hasExtra = user.extraTeachSkills && user.extraTeachSkills.length > 0;

  const matchLabel =
    user.matchScore >= 90 ? "Excellent" :
    user.matchScore >= 80 ? "Great" : "Good";

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, delay: index * 0.06 }}
      className="sus-match-card w-[300px] text-center relative"
    >
      {/* Match score badge */}
      <div className="sus-match-score absolute top-4 right-4">
        {user.matchScore}% Match
      </div>

      {/* Avatar */}
      <div className="w-20 h-20 rounded-full bg-[#eee] mx-auto mb-4 flex items-center justify-center text-[2.5rem]">
        {user.avatar?.length <= 3 ? user.avatar : "👤"}
      </div>

      <h3 className="text-[1.5rem] text-[#222] font-bold mb-4">{user.name}</h3>

      {/* Match details box */}
      <div className="bg-[#f9f9f9] rounded-[10px] p-4 mb-5 text-left">
        <p className="text-[15px] text-[#555] my-1">
          <strong className="text-[#222]">Wants:</strong>{" "}
          <span className="sus-tag-red">{user.teaches?.name}</span>
        </p>
        <p className="text-[15px] text-[#555] my-1">
          <strong className="text-[#222]">Offers:</strong> {user.learns?.name}
        </p>
        {user.location && (
          <p className="text-[12px] text-[#888] mt-2 flex items-center gap-1">
            <MapPin size={10} /> {user.location}
          </p>
        )}
      </div>

      {/* Extra skills */}
      {hasExtra && (
        <div className="mb-4 text-left">
          <button
            onClick={(e) => { e.stopPropagation(); setExtraExpanded(!extraExpanded); }}
            className="flex items-center gap-1 text-[12px] font-bold text-[#E63946] bg-transparent border-none cursor-pointer p-0"
          >
            Also teaches {user.extraTeachSkills.length} more
            {extraExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
          </button>
          <AnimatePresence>
            {extraExpanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="flex flex-wrap gap-2 pt-2">
                  {user.extraTeachSkills.map((skill: any, idx: number) => (
                    <span key={idx} className="sus-skill-badge text-[11px] py-1 px-3">
                      {skill.icon} {skill.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Rating */}
      <div className="flex items-center justify-center gap-2 text-[12px] text-[#888] mb-5">
        <Star size={12} className="fill-[#FFB703] text-[#FFB703]" />
        <span className="font-bold text-[#222]">{user.rating}</span>
        <span>·</span>
        <span>{user.sessions} sessions</span>
        <span>·</span>
        <span className="text-[#2D6A4F] font-semibold">{matchLabel}</span>
      </div>

      {/* Actions */}
      <div className="flex gap-2.5">
        <button className="sus-btn-view flex-1 text-[12px] py-2.5">
          View
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            window.dispatchEvent(new CustomEvent("open-chat", {
              detail: { exchangeId: user.id, userId: user.userId || user.id, name: user.name, avatar: user.avatar, skill: user.teaches?.name },
            }));
          }}
          className="sus-btn-connect flex-1 text-[12px] py-2.5 inline-flex items-center justify-center gap-1.5"
        >
          <MessageSquare size={12} /> Connect
        </button>
      </div>
    </motion.div>
  );
}
