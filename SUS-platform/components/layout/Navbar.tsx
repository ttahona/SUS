"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, MessageSquare, Bell } from "lucide-react";

const NAV_LINKS = [
  { href: "/",            label: "Home" },
  { href: "/dashboard",  label: "Dashboard" },
  { href: "/marketplace",label: "Marketplace" },
  { href: "/skills",     label: "Browse Skills" },
];

interface NavbarProps {
  onOpenMessages?: () => void;
  onOpenNotifications?: () => void;
  minimal?: boolean;
}

export function Navbar({ onOpenMessages, onOpenNotifications, minimal = false }: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  if (minimal) {
    return (
      <motion.nav
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45 }}
        className={`fixed top-0 left-0 right-0 z-50 h-[60px] transition-all ${
          scrolled ? "bg-[#FFFACD]/95 backdrop-blur-md shadow-sm" : "bg-transparent"
        }`}
      >
        <div className="h-full px-6 flex items-center justify-between max-w-[1400px] mx-auto">
          <Link href="/" className="flex items-center gap-2 no-underline">
            <span className="font-black text-[22px] text-black tracking-tight">SUS</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/marketplace">
              <button className="sus-btn-primary text-[13px] py-2.5 px-5 hidden sm:inline-flex">
                Get Started
              </button>
            </Link>
            <Link href="/dashboard" className="hidden sm:block">
              <div className="w-9 h-9 rounded-lg bg-black text-white flex items-center justify-center font-black text-[11px] cursor-pointer">
                AK
              </div>
            </Link>
          </div>
        </div>
      </motion.nav>
    );
  }

  return (
    <>
      <motion.nav
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45 }}
        className="fixed top-0 left-0 right-0 z-30 h-[60px] bg-[#FFFACD]/95 backdrop-blur-md border-b border-black/5"
      >
        <div 
          className="h-full flex items-center justify-between"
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
          {/* Mobile logo */}
          <Link href="/" className="lg:hidden flex items-center gap-2 no-underline">
            <span className="font-black text-[20px] text-black">SUS</span>
          </Link>

          {/* Page title area - desktop */}
          <div className="hidden lg:block">
            <p className="text-[13px] text-[#555] font-medium">
              {pathname === "/dashboard" && "Your Learning Hub"}
              {pathname === "/marketplace" && "AI Match Suggestions"}
              {pathname === "/skills" && "Select Your Skills"}
              {pathname === "/" && "Welcome to SUS"}
            </p>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={onOpenNotifications}
              className="relative w-9 h-9 rounded-lg bg-white border border-[#ddd] flex items-center justify-center text-[#555] cursor-pointer hover:bg-[#f9f9f9] transition-colors shadow-sm"
            >
              <Bell size={15} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#E63946]" />
            </button>

            <button
              onClick={onOpenMessages}
              className="w-9 h-9 rounded-lg bg-white border border-[#ddd] flex items-center justify-center text-[#555] cursor-pointer hover:bg-[#f9f9f9] transition-colors shadow-sm"
            >
              <MessageSquare size={15} />
            </button>

            <Link href="/dashboard">
              <div className="w-9 h-9 rounded-lg bg-black text-white flex items-center justify-center font-black text-[11px] cursor-pointer hover:bg-[#333] transition-colors">
                AK
              </div>
            </Link>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-9 h-9 rounded-lg bg-white border border-[#ddd] flex items-center justify-center text-[#555] cursor-pointer"
            >
              {mobileOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-b border-[#eee] px-5 py-3 shadow-md"
            >
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-4 py-3 rounded-lg text-[14px] font-semibold no-underline mb-1 ${
                    pathname === link.href
                      ? "bg-black text-white"
                      : "text-[#555] hover:bg-[#f5f5f5]"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
