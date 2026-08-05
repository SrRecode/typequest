import type { Metadata } from "next";
import { Chakra_Petch, JetBrains_Mono } from "next/font/google";
import { Sidebar } from "@/components/layout/Sidebar";
import { ThemeEffect } from "@/components/ThemeEffect";
import "./globals.css";

const chakra = Chakra_Petch({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-chakra",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TypeQuest — Master Typing Through Missions",
  description: "An offline-first, gamified, AI-coached typing tutor.",
  manifest: "/manifest.json",
  themeColor: "#05070d",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${chakra.variable} ${jetbrains.variable}`}>
      <body className="bg-bg text-text font-display min-h-screen flex">
        <ThemeEffect />
        <Sidebar />
        <main className="flex-1 px-10 py-8 max-w-[1180px]">{children}</main>
      </body>
    </html>
  );
}
