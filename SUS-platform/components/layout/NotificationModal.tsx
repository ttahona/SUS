"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, MessageSquare, UserPlus, ArrowRight } from "lucide-react";
import Link from "next/link";

interface NotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NotificationModal({ isOpen, onClose }: NotificationModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Blurry backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-md cursor-pointer"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 z-[101] flex items-center justify-center pointer-events-none p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className="pointer-events-auto w-full max-w-[500px] bg-[#FFFACD] rounded-2xl border-2 border-black shadow-[8px_8px_0px_rgba(0,0,0,1)] overflow-hidden flex flex-col"
            >
              {/* Header */}
              <div className="bg-black text-white px-6 py-4 flex items-center justify-between border-b-2 border-black">
                <div className="flex items-center gap-2">
                  <span className="text-xl">🔔</span>
                  <h2 className="text-[18px] font-black tracking-tight m-0">Notifications</h2>
                </div>
                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-white/70 hover:text-white bg-transparent hover:bg-white/10 border-none cursor-pointer transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Body */}
              <div className="p-6 flex flex-col gap-5 max-h-[500px] overflow-y-auto">
                
                {/* 1. Upcoming Session */}
                <div className="bg-white p-4 rounded-xl border-2 border-black shadow-[4px_4px_0px_rgba(0,0,0,1)] flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#5B9BD5]/10 border border-[#5B9BD5] flex items-center justify-center shrink-0 text-[#5B9BD5]">
                    <Calendar size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="inline-block text-[9px] font-black uppercase tracking-wider text-[#5B9BD5] mb-0.5">Upcoming Session</span>
                    <h4 className="text-[14px] font-black text-[#222] m-0">React.js Framework with Aria Chen</h4>
                    <p className="text-[12px] text-[#555] mt-1 font-semibold">Today, 4:00 PM (In 3 hours)</p>
                    <p className="text-[11px] text-[#888] mt-0.5 italic">&quot;Agenda: Review state management & custom hooks.&quot;</p>
                  </div>
                </div>

                {/* 2. Unread Message */}
                <div className="bg-white p-4 rounded-xl border-2 border-black shadow-[4px_4px_0px_rgba(0,0,0,1)] flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#FFB703]/10 border border-[#FFB703] flex items-center justify-center shrink-0 text-[#FFB703]">
                    <MessageSquare size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <span className="text-[9px] font-black uppercase tracking-wider text-[#FFB703]">Unread Message</span>
                      <span className="text-[10px] text-[#888] font-bold">10m ago</span>
                    </div>
                    <h4 className="text-[14px] font-black text-[#222] m-0">James Okafor</h4>
                    <p className="text-[12px] text-[#555] mt-1 italic truncate font-medium bg-[#f9f9f9] p-2 rounded border border-black/5">
                      &quot;Hey, are we still on for Friday&apos;s acoustic guitar session? I prepared the scale sheet.&quot;
                    </p>
                  </div>
                </div>

                {/* 3. Student Request */}
                <div className="bg-white p-4 rounded-xl border-2 border-black shadow-[4px_4px_0px_rgba(0,0,0,1)] flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#E63946]/10 border border-[#E63946] flex items-center justify-center shrink-0 text-[#E63946]">
                    <UserPlus size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="inline-block text-[9px] font-black uppercase tracking-wider text-[#E63946] mb-0.5">Student Request</span>
                    <h4 className="text-[14px] font-black text-[#222] m-0">Sofia Patel</h4>
                    <p className="text-[12px] text-[#555] mt-1">Wants to learn: <strong className="text-black">Photoshop & Graphic Design</strong></p>
                    <p className="text-[11px] text-[#888] mt-0.5 truncate">&quot;ML researcher at DeepMind. I want to learn graphic design...&quot;</p>
                    
                    <Link
                      href="/teaching?studentRequest=u6"
                      onClick={onClose}
                      className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-black text-[#E63946] hover:underline no-underline"
                    >
                      View Request & Profile <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>

              </div>

              {/* Footer */}
              <div className="bg-white px-6 py-4 flex justify-end border-t border-black/10 gap-3">
                <button
                  onClick={onClose}
                  className="sus-btn-outline !py-2 !px-4 text-[12px]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
