"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Calendar, Video, Clock, Star, MessageSquare } from "lucide-react";

const UPCOMING_SESSIONS = [
  {
    id: "ses1",
    mentorName: "Aria Chen",
    avatar: "AC",
    skill: "React.js Framework",
    image: "/skills/Technology Programming.jpg",
    time: "Today, 4:00 PM",
    rating: 4.9,
    progress: 72,
    totalSessions: 12,
    sessionsDone: 9,
    bio: "Senior Frontend Developer. Helping you master React state hooks, context API, and component logic.",
    agenda: "Review state management & custom hook creation."
  },
  {
    id: "ses2",
    mentorName: "Marco Rivera",
    avatar: "MR",
    skill: "Fluent Spanish",
    image: "/skills/Languages.jpg",
    time: "Tomorrow, 10:00 AM",
    rating: 4.8,
    progress: 45,
    totalSessions: 11,
    sessionsDone: 5,
    bio: "Native Spanish educator. Focused on immersive conversation, vocabulary, and correct accent rules.",
    agenda: "Conversational practice & past tense conjugation."
  },
  {
    id: "ses3",
    mentorName: "James Okafor",
    avatar: "JO",
    skill: "Acoustic Guitar",
    image: "/skills/Music Arts.webp",
    time: "June 19, 2:00 PM",
    rating: 4.9,
    progress: 28,
    totalSessions: 10,
    sessionsDone: 3,
    bio: "Session musician and guitar tutor. Teaching fingerstyle techniques and music theory.",
    agenda: "Strumming patterns & basic scale shapes."
  }
];

export default function SessionsPage() {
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
            📅 Upcoming Mentorship Sessions
          </h1>
          <p className="text-[15px] text-[#555]">
            View calendar logs, check study path progress, and join virtual video classes.
          </p>
        </div>

        {/* Sessions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {UPCOMING_SESSIONS.map((session, idx) => (
            <motion.div
              key={session.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              className="sus-card bg-white flex flex-col justify-between overflow-hidden"
              style={{ borderTop: "8px solid #E63946" }}
            >
              {/* Header Image */}
              <div className="relative h-[160px] w-full bg-black/5">
                <Image
                  src={session.image}
                  alt={session.skill}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <span className="inline-block text-[9px] font-bold tracking-wider bg-[#E63946] px-2 py-0.5 rounded-full uppercase mb-1">
                    MENTOR
                  </span>
                  <h3 className="text-[18px] font-black">{session.mentorName}</h3>
                </div>
              </div>

              {/* Session Info */}
              <div className="p-5 flex-1 flex flex-col justify-between gap-5 bg-white">
                <div className="space-y-3">
                  {/* Topic & Time */}
                  <div>
                    <h4 className="text-[15px] font-black text-[#222]">{session.skill}</h4>
                    <p className="text-[12px] text-[#E63946] font-bold mt-1 flex items-center gap-1.5">
                      <Clock size={12} /> {session.time}
                    </p>
                  </div>

                  <p className="text-[13px] text-[#555] leading-relaxed">{session.bio}</p>

                  <div className="bg-[#f9f9f9] p-3 rounded-lg border border-black/10">
                    <p className="text-[11px] font-black uppercase text-[#888] tracking-widest mb-0.5">Today&apos;s Agenda</p>
                    <p className="text-[13px] text-[#222] italic font-semibold">&quot;{session.agenda}&quot;</p>
                  </div>
                </div>

                {/* Progress Details */}
                <div className="space-y-3 border-t border-black/5 pt-4">
                  <div className="flex justify-between items-center text-[12px] font-bold text-[#555]">
                    <span>Path progress: {session.sessionsDone}/{session.totalSessions} sessions</span>
                    <span className="text-[#2D6A4F]">{session.progress}%</span>
                  </div>
                  <div className="sus-progress-bar">
                    <div className="sus-progress-fill" style={{ width: `${session.progress}%`, backgroundColor: "#2D6A4F" }} />
                  </div>
                </div>

                {/* Join & Message */}
                <div className="flex gap-2">
                  <button 
                    onClick={() => window.dispatchEvent(new CustomEvent("open-chat", { detail: { exchangeId: session.id, name: session.mentorName, avatar: session.avatar, skill: session.skill } }))}
                    className="sus-btn-outline flex-1 flex items-center justify-center gap-1.5 !text-[12px] !py-2.5"
                  >
                    <MessageSquare size={13} /> Chat
                  </button>
                  <button 
                    onClick={() => alert(`Launching call with ${session.mentorName} for ${session.skill}...`)}
                    className="sus-btn-primary flex-1 flex items-center justify-center gap-1.5 !text-[12px] !py-2.5 !bg-[#2D6A4F] hover:!bg-[#1B4332]"
                  >
                    <Video size={13} /> Join Call
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
