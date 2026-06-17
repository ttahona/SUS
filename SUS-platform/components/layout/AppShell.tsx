"use client";

import { usePathname } from "next/navigation";
import { useState, useEffect, Suspense } from "react";
import { Navbar } from "./Navbar";
import { Sidebar, MobileBottomNav } from "./Sidebar";
import { MessagingSidebar } from "./MessagingSidebar";
import { NotificationModal } from "./NotificationModal";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLanding = pathname === "/";
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedChat, setSelectedChat] = useState<any>(null);
  const [notificationOpen, setNotificationOpen] = useState(false);

  useEffect(() => {
    const handleOpenChat = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail) setSelectedChat(customEvent.detail);
      setSidebarOpen(true);
    };
    window.addEventListener("open-chat", handleOpenChat);
    return () => window.removeEventListener("open-chat", handleOpenChat);
  }, []);

  const openMessages = () => setSidebarOpen(true);

  if (isLanding) {
    return (
      <>
        <Navbar onOpenMessages={openMessages} onOpenNotifications={() => setNotificationOpen(true)} minimal />
        <main>{children}</main>
        <MessagingSidebar
          isOpen={sidebarOpen}
          onClose={() => { setSidebarOpen(false); setSelectedChat(null); }}
          selectedChat={selectedChat}
        />
        <NotificationModal isOpen={notificationOpen} onClose={() => setNotificationOpen(false)} />
      </>
    );
  }

  return (
    <>
      <Suspense fallback={null}>
        <Sidebar onOpenMessages={openMessages} />
      </Suspense>
      <Navbar onOpenMessages={openMessages} onOpenNotifications={() => setNotificationOpen(true)} />
      <main className="min-h-screen pb-20 lg:pb-0">{children}</main>
      <Suspense fallback={null}>
        <MobileBottomNav onOpenMessages={openMessages} />
      </Suspense>
      <MessagingSidebar
        isOpen={sidebarOpen}
        onClose={() => { setSidebarOpen(false); setSelectedChat(null); }}
        selectedChat={selectedChat}
      />
      <NotificationModal isOpen={notificationOpen} onClose={() => setNotificationOpen(false)} />
    </>
  );
}
