"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { AchievementBadge } from "@/components/dashboard/AchievementBadge";
import { Star, Calendar, MessageSquare, BookOpen, Users, Zap, GraduationCap, ArrowRight } from "lucide-react";
import Link from "next/link";

const STAT_META: Record<string, { icon: any; color: string }> = {
  "Exchanges Completed": { icon: BookOpen, color: "#2D6A4F" },
  "Match Score":         { icon: Zap,      color: "#E63946" },
  "Active Partners":     { icon: Users,    color: "#5B9BD5" },
  "Skills Rating":       { icon: Star,     color: "#FFB703" },
};

export default function DashboardPage() {
  const [stats,         setStats]         = useState<any[]>([]);
  const [upcoming,      setUpcoming]      = useState<any[]>([]);
  const [learningPaths, setLearningPaths] = useState<any[]>([]);
  const [achievements,  setAchievements]  = useState<any[]>([]);
  const [orbitPartners, setOrbitPartners] = useState<any[]>([]);
  const [isLoading,     setIsLoading]     = useState(true);
  const [studentsCount, setStudentsCount] = useState(2);

  useEffect(() => {
    let active = true;
    fetch("/api/dashboard")
      .then((r) => r.json())
      .then((data) => {
        if (active) {
          setStats(data.stats || []);
          setUpcoming(data.upcoming || []);
          setLearningPaths(data.learningPaths || []);
          setAchievements(data.achievements || []);
          setOrbitPartners(data.orbitPartners || []);
          setIsLoading(false);
        }
      })
      .catch(() => { if (active) setIsLoading(false); });

    // Track active students dynamically based on Sofia's acceptance state
    if (typeof window !== "undefined") {
      const accepted = localStorage.getItem("accepted_u6") === "true";
      setStudentsCount(accepted ? 3 : 2);

      const handleAcceptedChange = () => {
        setStudentsCount(localStorage.getItem("accepted_u6") === "true" ? 3 : 2);
      };
      window.addEventListener("student-accepted", handleAcceptedChange);
      return () => {
        active = false;
        window.removeEventListener("student-accepted", handleAcceptedChange);
      };
    }
    return () => { active = false; };
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#FFFACD] pt-[60px] flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-black/20 border-t-black rounded-full animate-spin mx-auto mb-4" />
          <p className="text-[13px] text-[#888]">Loading your dashboard…</p>
        </div>
      </div>
    );
  }

  // Get primary active items
  const primaryPath = learningPaths[0] || null;
  const nextSession = upcoming[0] || null;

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
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center relative"
        >
          <h1 className="font-black text-[#222] text-[28px] lg:text-[36px] mb-2">
            Welcome back, Ahmed 👋
          </h1>
          <p className="text-[15px] text-[#555]">
            Here is a summary of your active skill trades, sessions, and learning paths.
          </p>
        </motion.div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => {
            const meta = Object.values(STAT_META)[i] || { icon: Star, color: "#2D6A4F" };
            const Icon = meta.icon;
            // Overwrite partner count dynamically based on Sofia Patel state
            let value = s.value;
            if (s.label === "Active Partners") {
              value = studentsCount + 3; // students + 3 mentors
            }
            return (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="sus-card p-5 text-center bg-white"
              >
                <div className="w-10 h-10 rounded-xl mx-auto mb-3 flex items-center justify-center bg-[#f4f4f4] border border-black/10">
                  <Icon size={18} style={{ color: meta.color }} />
                </div>
                <p className="text-[28px] font-black text-[#222] tabular-nums leading-tight">{value}</p>
                <p className="text-[12px] text-[#888] mt-1">{s.label}</p>
                <p className="text-[11px] font-semibold mt-1" style={{ color: meta.color }}>{s.change}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Summaries Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Learning Summary */}
          <div className="sus-card bg-white p-6 flex flex-col justify-between" style={{ borderTop: "8px solid #E63946" }}>
            <div>
              <span className="sus-step-indicator mb-2 block">Learning Summary</span>
              <h3 className="text-[18px] font-bold text-[#222] mb-4 flex items-center gap-2">
                <GraduationCap className="text-[#E63946]" size={20} /> My Study Paths
              </h3>
              {primaryPath ? (
                <div className="space-y-4">
                  <div>
                    <p className="text-[14px] text-[#555] font-semibold">Active: <span className="text-[#222] font-black">{primaryPath.skill}</span></p>
                    <p className="text-[12px] text-[#888] mt-0.5">{primaryPath.sessions} of {primaryPath.totalSessions} sessions completed</p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[12px] font-bold text-[#555]">
                      <span>Progress</span>
                      <span>{primaryPath.progress}%</span>
                    </div>
                    <div className="sus-progress-bar">
                      <div className="sus-progress-fill" style={{ width: `${primaryPath.progress}%`, backgroundColor: "#E63946" }} />
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-[14px] text-[#888] italic">No active paths. Go to categories to start.</p>
              )}
            </div>

            <Link href="/learning" className="mt-6 block">
              <button className="sus-btn-outline w-full text-[12px] py-2.5 flex items-center justify-center gap-1">
                Go to Learning page <ArrowRight size={13} />
              </button>
            </Link>
          </div>

          {/* Teaching Summary */}
          <div className="sus-card bg-white p-6 flex flex-col justify-between" style={{ borderTop: "8px solid #2D6A4F" }}>
            <div>
              <span className="sus-step-indicator mb-2 block">Teaching Summary</span>
              <h3 className="text-[18px] font-bold text-[#222] mb-4 flex items-center gap-2">
                <Users className="text-[#2D6A4F]" size={20} /> Active Mentees
              </h3>
              <div className="space-y-3">
                <p className="text-[14px] text-[#555]">
                  Active Students: <strong className="text-[#222] font-black">{studentsCount}</strong>
                </p>
                <p className="text-[14px] text-[#555]">
                  Mentor Rating: <strong className="text-[#FFB703] font-black">⭐ 4.9 / 5</strong>
                </p>
                <div className="bg-[#f9f9f9] p-3 rounded-lg border border-black/10">
                  <p className="text-[11px] font-black uppercase text-[#888] tracking-widest mb-0.5">Teaching Skills</p>
                  <p className="text-[13px] text-[#222] font-semibold">Graphic Design · Canva · Photoshop</p>
                </div>
              </div>
            </div>

            <Link href="/teaching" className="mt-6 block">
              <button className="sus-btn-outline w-full text-[12px] py-2.5 flex items-center justify-center gap-1" style={{ borderColor: "#2D6A4F", color: "#2D6A4F" }}>
                Go to Teaching page <ArrowRight size={13} />
              </button>
            </Link>
          </div>

          {/* Sessions Summary */}
          <div className="sus-card bg-white p-6 flex flex-col justify-between" style={{ borderTop: "8px solid #5B9BD5" }}>
            <div>
              <span className="sus-step-indicator mb-2 block">Sessions Summary</span>
              <h3 className="text-[18px] font-bold text-[#222] mb-4 flex items-center gap-2">
                <Calendar className="text-[#5B9BD5]" size={20} /> Next Up
              </h3>
              {nextSession ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#f4f4f4] flex items-center justify-center text-[1.2rem] font-bold border border-black/10">
                      {nextSession.avatar}
                    </div>
                    <div>
                      <h4 className="text-[14px] font-black text-[#222]">{nextSession.partner}</h4>
                      <p className="text-[12px] text-[#888]">{nextSession.skill}</p>
                    </div>
                  </div>

                  <div className="bg-[#5B9BD5]/10 p-2.5 rounded-lg border border-[#5B9BD5]/20">
                    <p className="text-[11px] font-black uppercase text-[#888] tracking-widest">Scheduled Time</p>
                    <p className="text-[12px] text-[#5B9BD5] font-black mt-0.5">{nextSession.time}</p>
                  </div>
                </div>
              ) : (
                <p className="text-[14px] text-[#888] italic">No upcoming sessions scheduled.</p>
              )}
            </div>

            <Link href="/sessions" className="mt-6 block">
              <button className="sus-btn-outline w-full text-[12px] py-2.5 flex items-center justify-center gap-1" style={{ borderColor: "#5B9BD5", color: "#5B9BD5" }}>
                Go to Sessions page <ArrowRight size={13} />
              </button>
            </Link>
          </div>
        </div>

        {/* Achievements */}
        <div id="achievements">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-[20px] font-bold text-[#222]">🏅 Achievements</h2>
              <p className="text-[13px] text-[#888] mt-1">
                {achievements.filter((a) => a.earned).length} of {achievements.length} unlocked
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-24 rounded-full overflow-hidden bg-[#eee] border border-black/10">
                <div
                  className="h-full rounded-full bg-[#2D6A4F] transition-all duration-1000"
                  style={{ width: achievements.length > 0 ? `${(achievements.filter(a => a.earned).length / achievements.length) * 100}%` : "0%" }}
                />
              </div>
              <span className="text-[13px] font-bold text-[#2D6A4F]">
                {achievements.length > 0 ? Math.round((achievements.filter(a => a.earned).length / achievements.length) * 100) : 0}%
              </span>
            </div>
          </div>
          <div className="sus-card p-6 bg-white">
            <div className="flex gap-5 flex-wrap justify-center">
              {achievements.map((a, i) => (
                <AchievementBadge key={a.id} achievement={a} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
