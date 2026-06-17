"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { Star, MessageSquare, BookOpen, GraduationCap, CheckCircle, ChevronDown, ChevronUp, Lock } from "lucide-react";

// Default mentees
const DEFAULT_STUDENTS = [
  {
    id: "op1",
    name: "Aria Chen",
    avatar: "AC",
    skill: "Graphic Design",
    image: "/skills/art and design.jpg",
    rating: 4.9,
    sessionsCount: 12,
    progress: 75,
    bio: "Undergraduate design student. Learning advanced grid layouts and layout theory to build her portfolio.",
    topics: ["Grid Layouts & Composition", "Typography & Color Theory", "Portfolio Development"],
    sessionLogs: [
      { date: "June 14, 2026", topic: "Grid Layouts & Compositions", note: "Aria demonstrated great understanding of rule-of-thirds and standard alignment." },
      { date: "June 10, 2026", topic: "Color Schemes & Contrast", note: "Reviewed warm/cool color palettes and custom SVG icons creation." }
    ]
  },
  {
    id: "op2",
    name: "Marco Rivera",
    avatar: "MR",
    skill: "Canva Design",
    image: "/skills/Business Marketing.webp",
    rating: 4.8,
    sessionsCount: 8,
    progress: 60,
    bio: "Content creator and digital marketer. Wants to learn quick Canva layouts for YouTube thumbnails and Instagram grids.",
    topics: ["Canva Layouts & Assets", "Social Media Graphics", "Branding & Typography"],
    sessionLogs: [
      { date: "June 12, 2026", topic: "Thumbnail CTR Strategies", note: "Optimized typography readability and background shadows for high-contrast thumbnails." },
      { date: "June 08, 2026", topic: "Canva Pro Brand Kit", note: "Imported custom logos and setup color palette constraints." }
    ]
  }
];

const SOFIA_STUDENT = {
  id: "u6",
  name: "Sofia Patel",
  avatar: "SP",
  skill: "Photoshop & Graphic Design",
  image: "/skills/art and design.jpg",
  rating: 5.0,
  sessionsCount: 1,
  progress: 15,
  bio: "ML Researcher at DeepMind. Learning Photoshop and Design to create high-quality figures for research papers.",
  topics: ["Layer Masking & Selections", "Scientific Figures Layout", "Vector Shapes & Paths"],
  sessionLogs: [
    { date: "June 16, 2026", topic: "Photoshop Interface & Masking", note: "Sofia has successfully accepted the request! Session 1 covered basic selections and layer adjustments." }
  ]
};

function TeachingPageContent() {
  const searchParams = useSearchParams();
  const studentRequest = searchParams.get("studentRequest");
  
  const [isSofiaAccepted, setIsSofiaAccepted] = useState(false);
  const [isSofiaDeclined, setIsSofiaDeclined] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsSofiaAccepted(localStorage.getItem("accepted_u6") === "true");
    }
  }, []);

  // Auto-expand Sofia Patel if redirected to view her request
  useEffect(() => {
    if (studentRequest === "u6") {
      setExpandedId("u6");
    }
  }, [studentRequest]);

  const handleAccept = () => {
    if (typeof window !== "undefined") {
      localStorage.setItem("accepted_u6", "true");
      setIsSofiaAccepted(true);
      window.dispatchEvent(new Event("student-accepted"));
    }
  };

  const handleDecline = () => {
    setIsSofiaDeclined(true);
  };

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  // Compile active list of students
  const displayStudents = isSofiaDeclined 
    ? DEFAULT_STUDENTS 
    : [...DEFAULT_STUDENTS, SOFIA_STUDENT];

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
            🧑‍🏫 My Students (Mentees)
          </h1>
          <p className="text-[15px] text-[#555]">
            Manage users you are mentoring, review lesson materials, and track study progress.
          </p>
        </div>

        {/* Students List */}
        <div className="flex flex-col gap-6">
          {displayStudents.map((s, idx) => {
            const isExpanded = expandedId === s.id;
            const isSofiaPending = s.id === "u6" && !isSofiaAccepted;
            
            return (
              <div 
                key={s.id} 
                className={`sus-card bg-white overflow-hidden transition-all duration-300 ${
                  s.id === "u6" && studentRequest === "u6" && !isSofiaAccepted
                    ? "border-2 border-[#E63946] ring-4 ring-[#E63946]/20 shadow-[0_0_15px_rgba(230,57,70,0.3)]"
                    : ""
                }`}
                style={{ borderTop: `8px solid ${idx % 2 === 0 ? "#2D6A4F" : "#5B9BD5"}` }}
              >
                {/* Header card area */}
                <div 
                  onClick={() => toggleExpand(s.id)}
                  className="p-6 flex flex-col md:flex-row items-center justify-between gap-6 cursor-pointer hover:bg-black/[0.01] transition-colors"
                >
                  <div className="flex items-center gap-4 w-full md:w-auto">
                    <div className="w-16 h-16 rounded-full bg-[#f4f4f4] flex items-center justify-center text-[2rem] font-bold shrink-0 border-2 border-black">
                      {s.avatar}
                    </div>
                    <div>
                      <h2 className="text-[20px] font-black text-[#222] flex flex-wrap items-center gap-2">
                        {s.name}
                        {isSofiaPending && (
                          <span className="bg-[#E63946] text-white text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider">
                            Pending Request
                          </span>
                        )}
                      </h2>
                      <p className="text-[13px] text-[#555] font-bold">Topic: {s.skill}</p>
                      <p className="text-[12px] text-[#888] mt-0.5">
                        {isSofiaPending ? "Request pending acceptance" : `${s.sessionsCount} sessions completed`}
                      </p>
                    </div>
                  </div>

                  {/* Sofia Accept/Decline Prompt Banner OR Progress bar */}
                  {isSofiaPending ? (
                    <div 
                      className="flex gap-2 items-center bg-white p-2.5 rounded-xl border-2 border-black shadow-[3px_3px_0px_rgba(0,0,0,1)] shrink-0 pointer-events-auto"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span className="text-[11px] font-black text-[#222] uppercase tracking-wider">Accept Student?</span>
                      <button
                        onClick={handleAccept}
                        className="px-3 py-1.5 rounded-lg font-bold text-[11px] text-white bg-[#2D6A4F] border border-[#2D6A4F] hover:bg-[#1b4332] cursor-pointer transition-colors"
                      >
                        Accept
                      </button>
                      <button
                        onClick={handleDecline}
                        className="px-3 py-1.5 rounded-lg font-bold text-[11px] text-[#E63946] bg-white border border-[#E63946] hover:bg-[#E63946]/10 cursor-pointer transition-colors"
                      >
                        Decline
                      </button>
                    </div>
                  ) : (
                    <div className="w-full md:w-[300px] flex flex-col gap-1.5">
                      <div className="flex items-center justify-between text-[13px] font-bold text-[#555]">
                        <span>Progress</span>
                        <span className="text-[#2D6A4F]">{s.progress}%</span>
                      </div>
                      <div className="sus-progress-bar">
                        <div className="sus-progress-fill" style={{ width: `${s.progress}%`, backgroundColor: idx % 2 === 0 ? "#2D6A4F" : "#5B9BD5" }} />
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-4 shrink-0">
                    <div className="flex items-center gap-1 text-[13px] text-[#888]">
                      <Star size={14} className="fill-[#FFB703] text-[#FFB703]" />
                      <strong className="text-black">{s.rating}</strong>
                    </div>
                    <button className="sus-btn-outline !p-2 rounded-full border-2 border-black flex items-center justify-center">
                      {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>
                  </div>
                </div>

                {/* Details collapsible area */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      className="overflow-hidden border-t-2 border-black bg-black/[0.02]"
                    >
                      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
                        {/* Left Info Col */}
                        <div className="lg:col-span-4 flex flex-col gap-4">
                          <div className="relative w-full h-[180px] rounded-xl overflow-hidden border-2 border-black shadow-sm bg-black/5">
                            <Image
                              src={s.image}
                              alt={s.skill}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <h4 className="text-[12px] font-black uppercase text-[#888] tracking-widest mb-1">Bio</h4>
                            <p className="text-[14px] text-[#555] leading-relaxed">{s.bio}</p>
                          </div>
                        </div>

                        {/* Middle Topics Col */}
                        <div className="lg:col-span-4 flex flex-col gap-4">
                          <h3 className="text-[16px] font-black text-[#222] flex items-center gap-2">
                            <GraduationCap size={16} className="text-[#2D6A4F]" /> Topics Learnt
                          </h3>
                          {isSofiaPending ? (
                            <div className="p-5 rounded-xl border-2 border-dashed border-black/20 bg-white flex flex-col items-center justify-center text-center gap-2 py-8">
                              <Lock className="text-[#aaa]" size={20} />
                              <p className="text-[12px] text-[#888] font-bold">Topics Locked</p>
                              <p className="text-[11px] text-[#aaa] max-w-[200px]">Accept this student request to view and log topics.</p>
                            </div>
                          ) : (
                            <ul className="space-y-3">
                              {s.topics.map((t: string, i: number) => (
                                <li key={i} className="flex items-start gap-2.5 text-[14px] text-[#555] font-semibold">
                                  <CheckCircle size={16} className="text-[#2D6A4F] shrink-0 mt-0.5" />
                                  <span>{t}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>

                        {/* Right Logs Col */}
                        <div className="lg:col-span-4 flex flex-col gap-4">
                          <h3 className="text-[16px] font-black text-[#222] flex items-center gap-2">
                            <BookOpen size={16} className="text-[#5B9BD5]" /> Lesson Logs
                          </h3>
                          {isSofiaPending ? (
                            <div className="p-5 rounded-xl border-2 border-dashed border-black/20 bg-white flex flex-col items-center justify-center text-center gap-2 py-8">
                              <Lock className="text-[#aaa]" size={20} />
                              <p className="text-[12px] text-[#888] font-bold">Logs Locked</p>
                              <p className="text-[11px] text-[#aaa] max-w-[200px]">Accept this student request to unlock communication and schedule logs.</p>
                            </div>
                          ) : (
                            <>
                              <div className="flex flex-col gap-4">
                                {s.sessionLogs.map((log: any, i: number) => (
                                  <div key={i} className="bg-white p-4 rounded-xl border border-black/10 shadow-sm">
                                    <div className="flex items-center justify-between text-[11px] text-[#888] font-bold mb-1">
                                      <span>{log.date}</span>
                                      <span className="text-[#5B9BD5]">{log.topic}</span>
                                    </div>
                                    <p className="text-[13px] text-[#555] italic leading-relaxed">&quot;{log.note}&quot;</p>
                                  </div>
                                ))}
                              </div>
                              
                              <button 
                                onClick={() => window.dispatchEvent(new CustomEvent("open-chat", { detail: { exchangeId: s.id, name: s.name, avatar: s.avatar, skill: s.skill } }))}
                                className="sus-btn-primary w-full mt-2 flex items-center justify-center gap-2 !py-2.5 text-[13px]"
                              >
                                <MessageSquare size={14} /> Send Message / Notes
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function TeachingPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#FFFACD] pt-[60px] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-black/20 border-t-black rounded-full animate-spin mx-auto mb-4" />
      </div>
    }>
      <TeachingPageContent />
    </Suspense>
  );
}
