import type { Metadata } from "next";
import "./globals.css";
import { AppShell } from "@/components/layout/AppShell";

export const metadata: Metadata = {
  title: "SUS — Skill Exchange Platform",
  description:
    "Trade skills, not money. SUS is an AI-powered peer-to-peer learning platform where knowledge is currency.",
  keywords: ["skill exchange", "peer learning", "education", "trade skills", "AI matching"],
  openGraph: {
    title: "SUS — Skill Exchange Platform",
    description: "Knowledge is Currency. Trade Skills, Not Money.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#FFFACD] text-[#222] font-sans antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
