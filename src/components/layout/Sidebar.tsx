"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Keyboard, Target, Map, Trophy, Brain, BarChart3, Settings } from "lucide-react";

const NAV = [
  { href: "/", label: "Dashboard", icon: Home },
  { href: "/practice", label: "Practice", icon: Keyboard },
  { href: "/missions", label: "Missions", icon: Target },
  { href: "/worlds", label: "World Map", icon: Map },
  { href: "/achievements", label: "Achievements", icon: Trophy },
  { href: "/coach", label: "AI Coach", icon: Brain },
  { href: "/stats", label: "Statistics", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-[220px] shrink-0 border-r border-line px-4 py-7 flex flex-col gap-1">
      <div className="flex items-center gap-2.5 px-2 pb-6">
        <div className="w-[30px] h-[30px] border-[1.5px] border-accent rotate-45 flex items-center justify-center relative">
          <div className="w-2 h-2 bg-accent -rotate-45 shadow-[0_0_12px_theme(colors.accent)]" />
        </div>
        <div>
          <h1 className="text-[15px] font-bold tracking-[3px] text-text m-0">TYPEQUEST</h1>
          <span className="block text-[9px] text-text-dim tracking-[2px] mt-0.5">MASTER SYSTEM</span>
        </div>
      </div>

      {NAV.map(({ href, label, icon: Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-[13px] tracking-wide font-medium transition-colors border ${
              active
                ? "text-text bg-accent/10 border-accent/35"
                : "text-text-dim border-transparent hover:text-text hover:bg-accent/5"
            }`}
          >
            <Icon size={16} />
            {label}
          </Link>
        );
      })}
    </aside>
  );
}
