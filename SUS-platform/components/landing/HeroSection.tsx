'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Users, Globe, Sparkles } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 pb-16 px-6 overflow-hidden bg-[#FFFACD]">
      {/* Decorative background circles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-[10%] w-64 h-64 rounded-full bg-[#E63946]/5 blur-3xl" />
        <div className="absolute bottom-20 right-[10%] w-72 h-72 rounded-full bg-[#2D6A4F]/5 blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto">
        {/* SUS Logo Animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative mb-10"
        >
          <div className="w-[280px] h-[280px] sm:w-[300px] sm:h-[300px] rounded-3xl bg-white shadow-[0_20px_60px_rgba(0,0,0,0.08)] flex items-center justify-center overflow-hidden border-4 border-black/5">
            <div className="absolute inset-0 bg-gradient-to-br from-[#FFFACD] via-white to-[#E8F5E9]" />
            <div className="relative flex items-center gap-3 sm:gap-4">
              <span className="sus-letter">S</span>
              <span className="sus-letter">U</span>
              <span className="sus-letter">S</span>
            </div>
          </div>
        </motion.div>

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2, duration: 0.5 }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#E63946]/20 text-[#E63946] text-sm font-bold shadow-sm">
            <Sparkles size={14} />
            AI-Powered Skill Exchange
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.4, duration: 0.5 }}
          className="text-3xl sm:text-4xl xl:text-5xl font-black leading-tight text-[#222] mb-5"
        >
          Knowledge is{' '}
          <span className="text-[#E63946]">Currency.</span>
          <br />
          Trade Skills, Not Money.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.6, duration: 0.5 }}
          className="text-[#555] text-base sm:text-lg leading-relaxed mb-10 max-w-xl"
        >
          Connect with people who have what you need, and need what you have.
          Our AI matches your skills with the perfect exchange partners — no cash required.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.8, duration: 0.5 }}
          className="flex flex-col sm:flex-row items-center gap-4 mb-14"
        >
          <Link href="/skills">
            <button className="sus-enter-btn !opacity-100 !animate-none inline-flex items-center gap-2 px-10 py-4">
              ENTER <ArrowRight size={18} />
            </button>
          </Link>
          <Link href="/dashboard">
            <button className="sus-btn-outline text-[14px] py-3.5 px-8">
              View Dashboard
            </button>
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3, duration: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-8 sm:gap-12"
        >
          {[
            { icon: Users, value: '12,400+', label: 'Skill Traders' },
            { icon: Sparkles, value: '94%', label: 'Match Accuracy' },
            { icon: Globe, value: '87', label: 'Countries' },
          ].map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex flex-col items-center gap-1 sus-card-sm px-6 py-4">
              <Icon size={18} className="text-[#E63946] mb-1" />
              <span className="text-[#222] font-black text-xl">{value}</span>
              <span className="text-[#888] text-xs font-medium">{label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
