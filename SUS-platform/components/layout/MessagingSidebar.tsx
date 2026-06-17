"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, ChevronLeft, ChevronRight, Clock, Video, Paperclip, BookOpen, Star, ArrowLeft } from "lucide-react";

interface MessagingSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  selectedChat?: {
    exchangeId: string;
    userId?: string;
    name: string;
    avatar: string;
    skill: string;
  } | null;
}

const DAYS   = ["Su","Mo","Tu","We","Th","Fr","Sa"];
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const SLOTS  = ["10:00 AM","2:00 PM","5:00 PM"];

const MENTORS = [
  { exchangeId: "ses1", name: "Aria Chen", avatar: "AC", skill: "React.js Framework" },
  { exchangeId: "ses2", name: "Marco Rivera", avatar: "MR", skill: "Fluent Spanish" },
  { exchangeId: "ses3", name: "James Okafor", avatar: "JO", skill: "Acoustic Guitar" }
];

const MENTEES_BASE = [
  { exchangeId: "op1", name: "Aria Chen", avatar: "AC", skill: "Graphic Design" },
  { exchangeId: "op2", name: "Marco Rivera", avatar: "MR", skill: "Canva Design" }
];

const SOFIA_MENTEE = { exchangeId: "u6", name: "Sofia Patel", avatar: "SP", skill: "Photoshop & Graphic Design" };

function MiniCalendar() {
  const today = new Date();
  const [cur, setCur]     = useState({ m: today.getMonth(), y: today.getFullYear() });
  const [sel, setSel]     = useState(today.getDate());
  const [selSlot, setSelSlot] = useState("");

  const firstDay     = new Date(cur.y, cur.m, 1).getDay();
  const daysInMonth  = new Date(cur.y, cur.m + 1, 0).getDate();

  const prev = () => setCur((c) => c.m === 0  ? { m: 11, y: c.y - 1 } : { m: c.m - 1, y: c.y });
  const next = () => setCur((c) => c.m === 11 ? { m: 0,  y: c.y + 1 } : { m: c.m + 1, y: c.y });

  return (
    <div className="sus-card-sm p-4 bg-white">
      <div className="flex items-center justify-between mb-4">
        <span className="text-[14px] font-bold text-[#222]">{MONTHS[cur.m]} {cur.y}</span>
        <div className="flex gap-1">
          {[prev, next].map((fn, i) => (
            <button key={i} onClick={fn}
              className="w-7 h-7 rounded-lg flex items-center justify-center text-[#888] hover:bg-[#f0f0f0] border-none cursor-pointer bg-transparent">
              {i === 0 ? <ChevronLeft size={13} /> : <ChevronRight size={13} />}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-7 mb-1">
        {DAYS.map((d) => (
          <div key={d} className="text-center text-[10px] font-semibold py-1 text-[#aaa]">{d}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-y-1">
        {Array.from({ length: firstDay }).map((_, i) => <div key={`e${i}`} />)}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1;
          const isToday = day === today.getDate() && cur.m === today.getMonth() && cur.y === today.getFullYear();
          const isSel   = day === sel;
          return (
            <button
              key={day}
              onClick={() => setSel(day)}
              className={`mx-auto w-7 h-7 flex items-center justify-center rounded-lg text-[11px] font-semibold cursor-pointer border-none transition-all ${
                isSel ? "bg-black text-white" : isToday ? "border border-[#E63946] text-[#E63946] bg-transparent" : "text-[#888] bg-transparent hover:bg-[#f0f0f0]"
              }`}
            >
              {day}
            </button>
          );
        })}
      </div>

      <div className="mt-4 pt-4 border-t border-[#eee]">
        <p className="text-[10px] font-bold uppercase tracking-widest mb-2.5 flex items-center gap-1.5 text-[#888]">
          <Clock size={10} /> Available slots
        </p>
        <div className="flex gap-2 flex-wrap mb-3">
          {SLOTS.map((slot) => (
            <button
              key={slot}
              onClick={() => setSelSlot(slot)}
              className={`px-3 py-1.5 text-[11px] font-semibold rounded-lg cursor-pointer border transition-all ${
                selSlot === slot
                  ? "bg-[#E63946] text-white border-[#E63946]"
                  : "bg-white text-[#555] border-[#ddd] hover:border-black"
              }`}
            >
              {slot}
            </button>
          ))}
        </div>
        <button className="sus-btn-primary w-full py-2.5 text-[13px] flex items-center justify-center gap-2">
          <Video size={13} /> Schedule Session
        </button>
      </div>
    </div>
  );
}

export function MessagingSidebar({ isOpen, onClose, selectedChat }: MessagingSidebarProps) {
  const [activeChat, setActiveChat] = useState<any>(null);
  const [contactsTab, setContactsTab] = useState<"mentors" | "mentees">("mentors");
  const [isSofiaAccepted, setIsSofiaAccepted] = useState(false);
  const [input, setInput]   = useState("");
  const [msgs, setMsgs]     = useState<any[]>([]);
  const [tab, setTab]       = useState<"chat" | "schedule">("chat");

  // Sync prop changes
  useEffect(() => {
    if (isOpen) {
      if (selectedChat) {
        setActiveChat(selectedChat);
      } else {
        setActiveChat(null);
      }
      
      // Check if Sofia is accepted
      if (typeof window !== "undefined") {
        setIsSofiaAccepted(localStorage.getItem("accepted_u6") === "true");
      }
    }
  }, [selectedChat, isOpen]);

  // Load message logs when activeChat changes
  useEffect(() => {
    if (!isOpen || !activeChat) return;
    fetch(`/api/messages?exchange_id=${encodeURIComponent(activeChat.exchangeId)}`)
      .then((res) => res.json())
      .then((data) => setMsgs(data.messages || []))
      .catch(console.error);
  }, [activeChat, isOpen]);

  const send = () => {
    if (!input.trim() || !activeChat) return;
    const text = input;
    setInput("");
    fetch("/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ exchange_id: activeChat.exchangeId, text }),
    })
      .then((res) => res.json())
      .then((data) => { if (data.message) setMsgs((p) => [...p, data.message]); })
      .catch(console.error);
  };

  // Compile mentees dynamically
  const mentees = isSofiaAccepted ? [...MENTEES_BASE, SOFIA_MENTEE] : MENTEES_BASE;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 320 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full sm:w-[420px] flex flex-col bg-[#FFFACD] border-l-2 border-black"
          >
            {activeChat ? (
              // ── Active Chat View ──────────────────────────────────────────
              <>
                {/* Header */}
                <div className="sus-chat-header flex items-center gap-3 bg-black text-white px-5 py-4 border-b-2 border-black">
                  <button
                    onClick={() => setActiveChat(null)}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-white/70 hover:text-white bg-white/10 hover:bg-white/20 border-none cursor-pointer transition-colors"
                  >
                    <ArrowLeft size={16} />
                  </button>
                  
                  <div className="w-10 h-10 rounded-full bg-[#333] flex items-center justify-center text-[1.2rem] shrink-0 font-bold border border-white/20">
                    {activeChat.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h2 className="text-[14px] font-black text-white m-0 truncate">{activeChat.name}</h2>
                    <p className="text-[11px] text-[#bbb] m-0 truncate">Topic: {activeChat.skill}</p>
                  </div>
                  <button onClick={onClose} className="w-8 h-8 rounded-lg flex items-center justify-center text-white/60 hover:text-white bg-transparent border-none cursor-pointer">
                    <X size={18} />
                  </button>
                </div>

                {/* Tabs */}
                <div className="flex bg-white border-b border-[#eee]">
                  {(["chat","schedule"] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => setTab(t)}
                      className={`flex-1 py-3 text-[13px] font-bold capitalize cursor-pointer border-none transition-colors ${
                        tab === t ? "text-[#E63946] bg-[#FFFACD] border-b-2 border-black" : "text-[#888] bg-white"
                      }`}
                    >
                      {t === "chat" ? "💬 Messages" : "📅 Schedule"}
                    </button>
                  ))}
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-4 bg-[#fdfdfd]">
                  {tab === "chat" ? (
                    <div className="flex flex-col gap-4">
                      {msgs.length === 0 ? (
                        <div className="bubble sus-bubble-received max-w-[80%] px-4 py-3 rounded-[20px] text-[14px] self-start border border-black/10">
                          Hi! Let&apos;s schedule our first {activeChat.skill} session!
                          <span className="block text-[11px] mt-1 opacity-70 text-right">Just now</span>
                        </div>
                      ) : (
                        msgs.map((msg) => (
                          <motion.div
                            key={msg.id}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`max-w-[75%] px-4 py-3 rounded-[20px] text-[14px] leading-relaxed border border-black/10 ${
                              msg.isMe ? "sus-bubble-sent self-end" : "sus-bubble-received self-start"
                            }`}
                          >
                            {msg.text}
                            <span className="block text-[11px] mt-1 opacity-70 text-right">{msg.time}</span>
                          </motion.div>
                        ))
                      )}
                    </div>
                  ) : (
                    <MiniCalendar />
                  )}
                </div>

                {/* Quick actions bar */}
                {tab === "chat" && (
                  <>
                    <div className="flex items-center gap-3 px-5 py-2.5 bg-[#f0f0f0] border-t border-[#ddd]">
                      <span className="text-[12px] font-bold text-[#555] mr-auto">Quick Actions:</span>
                      {[
                        { icon: Paperclip, title: "Share File" },
                        { icon: BookOpen, title: "Lesson Material" },
                        { icon: Clock, title: "Set Reminder" },
                      ].map(({ icon: Icon, title }) => (
                        <button key={title} title={title}
                          className="w-10 h-10 rounded-full bg-white border border-[#ccc] flex items-center justify-center cursor-pointer hover:bg-black hover:text-white hover:border-black transition-all shadow-sm">
                          <Icon size={16} />
                        </button>
                      ))}
                      <button title="Review Student"
                        className="w-10 h-10 rounded-full bg-white border border-[#FFB703] text-[#FFB703] flex items-center justify-center cursor-pointer hover:bg-[#FFB703] hover:text-white transition-all shadow-sm ml-auto">
                        <Star size={16} />
                      </button>
                    </div>

                    <div className="flex gap-3 p-4 bg-white border-t border-[#eee]">
                      <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && send()}
                        placeholder="Type your message here..."
                        className="flex-1 rounded-[30px] px-5 py-3 border-2 border-[#eee] bg-[#f9f9f9] text-[14px] text-[#222] outline-none focus:border-black focus:bg-white transition-all"
                      />
                      <button onClick={send} className="sus-btn-primary px-6 py-3 rounded-[30px] uppercase text-[13px] tracking-wide hover:!bg-[#E63946]">
                        Send
                      </button>
                    </div>
                  </>
                )}
              </>
            ) : (
              // ── Contacts Switcher List View ──────────────────────────────
              <>
                {/* Header */}
                <div className="flex items-center justify-between bg-black text-white px-5 py-4 border-b-2 border-black">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">💬</span>
                    <h2 className="text-[16px] font-black tracking-tight m-0">Chats & Contacts</h2>
                  </div>
                  <button onClick={onClose} className="w-8 h-8 rounded-lg flex items-center justify-center text-white/60 hover:text-white bg-transparent border-none cursor-pointer">
                    <X size={18} />
                  </button>
                </div>

                {/* Mentor / Mentee Switcher Tabs */}
                <div className="flex bg-white border-b-2 border-black">
                  <button
                    onClick={() => setContactsTab("mentors")}
                    className={`flex-1 py-3 text-[13px] font-bold cursor-pointer border-none transition-all ${
                      contactsTab === "mentors"
                        ? "text-[#E63946] bg-[#FFFACD] border-r-2 border-black font-black"
                        : "text-[#888] bg-white hover:text-black border-r border-[#eee]"
                    }`}
                  >
                    🧑‍🏫 Mentors (Teachers)
                  </button>
                  <button
                    onClick={() => setContactsTab("mentees")}
                    className={`flex-1 py-3 text-[13px] font-bold cursor-pointer border-none transition-all ${
                      contactsTab === "mentees"
                        ? "text-[#2D6A4F] bg-[#FFFACD] border-l-2 border-black font-black"
                        : "text-[#888] bg-white hover:text-black border-l border-[#eee]"
                    }`}
                  >
                    🎓 Mentees (Students)
                  </button>
                </div>

                {/* Contacts List Body */}
                <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
                  {contactsTab === "mentors" ? (
                    MENTORS.map((contact) => (
                      <div
                        key={contact.exchangeId}
                        onClick={() => setActiveChat(contact)}
                        className="bg-white p-4 rounded-xl border-2 border-black shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_rgba(0,0,0,1)] transition-all cursor-pointer flex items-center gap-4"
                      >
                        <div className="w-12 h-12 rounded-full bg-[#5B9BD5]/10 border-2 border-[#5B9BD5] flex items-center justify-center text-[1.4rem] font-bold shrink-0">
                          {contact.avatar}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-[15px] font-black text-[#222] m-0">{contact.name}</h4>
                          <p className="text-[12px] text-[#888] mt-0.5 font-semibold">Teaches: <span className="text-[#E63946]">{contact.skill}</span></p>
                        </div>
                        <span className="text-[11px] font-bold text-[#E63946]">Chat →</span>
                      </div>
                    ))
                  ) : (
                    mentees.map((contact) => (
                      <div
                        key={contact.exchangeId}
                        onClick={() => setActiveChat(contact)}
                        className="bg-white p-4 rounded-xl border-2 border-black shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_rgba(0,0,0,1)] transition-all cursor-pointer flex items-center gap-4"
                      >
                        <div className="w-12 h-12 rounded-full bg-[#2D6A4F]/10 border-2 border-[#2D6A4F] flex items-center justify-center text-[1.4rem] font-bold shrink-0">
                          {contact.avatar}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-[15px] font-black text-[#222] m-0">{contact.name}</h4>
                          <p className="text-[12px] text-[#888] mt-0.5 font-semibold">Learning: <span className="text-[#2D6A4F]">{contact.skill}</span></p>
                        </div>
                        <span className="text-[11px] font-bold text-[#2D6A4F]">Chat →</span>
                      </div>
                    ))
                  )}

                  {contactsTab === "mentees" && mentees.length === 0 && (
                    <div className="text-center py-12 text-[#888] italic text-[14px]">
                      No active students yet.
                    </div>
                  )}
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
