"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { MessageSquare } from "lucide-react";

const SIDEBAR_LINKS = [
  { href: "/dashboard",   label: "Dashboard",    icon: "🏠" },
  { href: "/learning",    label: "Learning",     icon: "🎓" },
  { href: "/teaching",    label: "Teaching",     icon: "🧑‍🏫" },
  { href: "/marketplace", label: "Matches",      icon: "🤝" },
  { href: "#messages",    label: "Messages",     icon: "💬", action: "messages" },
  { href: "/sessions",    label: "Sessions",     icon: "📅" },
  { href: "/dashboard",   label: "Achievements", icon: "🏅", hash: "achievements" },
];

interface SidebarProps {
  onOpenMessages?: () => void;
}

export function Sidebar({ onOpenMessages }: SidebarProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const fromLearning = searchParams.get("from") === "learning";
  const showMatches = pathname.startsWith("/marketplace") && fromLearning;

  const isActive = (href: string) => {
    if (href === "#messages") return false;
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const filteredLinks = SIDEBAR_LINKS.filter((link) => {
    if (link.label === "Matches") {
      return showMatches;
    }
    return true;
  });

  return (
    <div className="hidden lg:block fixed left-0 top-0 bottom-0 w-3 hover:w-[220px] z-50 group transition-all duration-300">
      {/* Floating hint icon that disappears on hover */}
      <div className="absolute top-[80px] left-[16px] w-8 h-8 rounded-full bg-black text-white flex items-center justify-center shadow-lg cursor-pointer transition-opacity duration-200 group-hover:opacity-0 pointer-events-none border border-white/20 text-[12px] font-bold">
        ☰
      </div>

      <aside className="absolute left-0 top-0 w-[200px] h-screen bg-black text-white flex-col pt-6 pb-6 transition-transform duration-300 ease-in-out -translate-x-[calc(100%-8px)] group-hover:translate-x-0 flex shadow-[5px_0_25px_rgba(0,0,0,0.3)] border-r border-white/10">
        {/* Logo */}
        <Link href="/" className="px-5 mb-8 flex items-center gap-2 no-underline">
          <span className="text-2xl font-black text-white tracking-tight">SUS</span>
        </Link>

        {/* Nav items */}
        <nav className="flex-1 px-3 space-y-1">
          {filteredLinks.map((link) => {
            const active = isActive(link.href);

            if (link.action === "messages") {
              return (
                <button
                  key={link.label}
                  onClick={onOpenMessages}
                  className="w-full flex items-center gap-3 px-4 py-3.5 rounded-lg font-bold text-[14px] text-white/80 hover:bg-[#333] transition-colors cursor-pointer text-left border-none bg-transparent"
                >
                  <span>{link.icon}</span>
                  {link.label}
                </button>
              );
            }

            return (
              <Link
                key={link.label}
                href={link.hash ? `${link.href}#${link.hash}` : link.href}
                className={`flex items-center gap-3 px-4 py-3.5 rounded-lg font-bold text-[14px] no-underline transition-colors ${
                  active
                    ? "bg-[#333] text-white"
                    : "text-white/80 hover:bg-[#333]"
                }`}
              >
                <span>{link.icon}</span>
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Bottom CTA */}
        <div className="px-4 mt-auto">
          <Link href="/skills">
            <button className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-[#E63946] text-white font-bold text-[13px] border-none cursor-pointer hover:bg-[#D62828] transition-colors">
              Browse Skills
            </button>
          </Link>
        </div>
      </aside>
    </div>
  );
}

export function MobileBottomNav({ onOpenMessages }: SidebarProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const fromLearning = searchParams.get("from") === "learning";
  const showMatches = pathname.startsWith("/marketplace") && fromLearning;

  const links = [
    { href: "/dashboard", icon: "🏠", label: "Home" },
    ...(showMatches ? [{ href: "/marketplace?from=learning", icon: "🤝", label: "Matches" }] : []),
    { href: "/skills", icon: "📚", label: "Skills" },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-black border-t border-white/10 flex items-center justify-around py-2 px-2">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg no-underline text-[10px] font-bold ${
            pathname.startsWith(link.href) ? "text-[#E63946]" : "text-white/60"
          }`}
        >
          <span className="text-lg">{link.icon}</span>
          {link.label}
        </Link>
      ))}
      <button
        onClick={onOpenMessages}
        className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg bg-transparent border-none cursor-pointer text-white/60 text-[10px] font-bold"
      >
        <MessageSquare size={18} />
        Chat
      </button>
    </nav>
  );
}
