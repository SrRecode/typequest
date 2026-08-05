"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useAppStore } from "@/store/appStore";
import { StatCard } from "@/components/ui/StatCard";
import { MISSIONS } from "@/constants/game-data";
import { getLevel, xpForLevel } from "@/lib/calc";

export default function DashboardPage() {
  const xp = useAppStore((s) => s.xp);
  const bestWPM = useAppStore((s) => s.bestWPM);
  const sessions = useAppStore((s) => s.sessions);
  const streak = useAppStore((s) => s.streak);
  const missionsCompleted = useAppStore((s) => s.missionsCompleted);
  const hydrate = useAppStore((s) => s.hydrate);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  const level = getLevel(xp);
  const currentLevelXP = xpForLevel(level);
  const nextLevelXP = xpForLevel(level + 1);
  const progressXP = xp - currentLevelXP;
  const neededXP = nextLevelXP - currentLevelXP;
  const avgAccuracy = sessions.length
    ? Math.round(sessions.reduce((a, s) => a + s.accuracy, 0) / sessions.length)
    : 0;

  const activeMissions = MISSIONS.filter((m) => !missionsCompleted.includes(m.id)).slice(0, 3);

  return (
    <div>
      <h2 className="text-[22px] font-semibold text-text mb-1">Welcome back, Hunter</h2>
      <p className="text-sm text-text-dim mb-7">Your typing status window</p>

      <div className="sys-panel p-5 mb-5">
        <div className="sys-label mb-3">◆ STATUS</div>
        <div className="grid grid-cols-4 gap-3.5">
          <StatCard label="LEVEL" value={level} color="blue" />
          <StatCard label="BEST WPM" value={bestWPM} />
          <StatCard label="ACCURACY" value={`${avgAccuracy}%`} color="good" />
          <StatCard label="STREAK" value={streak} color="gold" />
        </div>
        <div className="mt-4">
          <div className="h-2 bg-track rounded-full overflow-hidden border border-line">
            <div
              className="h-full bg-gradient-to-r from-accent to-accent-2 rounded-full transition-all shadow-[0_0_10px_rgba(78,161,255,0.5)]"
              style={{ width: `${Math.min(100, (progressXP / Math.max(1, neededXP)) * 100)}%` }}
            />
          </div>
          <div className="flex justify-between text-[11px] text-text-dim mt-1.5">
            <span>{progressXP} / {neededXP} XP</span>
            <span>Next: Level {level + 1}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-[1.3fr_1fr] gap-4">
        <div className="sys-panel p-5">
          <div className="sys-label mb-3">◆ TODAY&apos;S MISSIONS</div>
          {activeMissions.length === 0 ? (
            <div className="text-xs text-text-dim">All missions complete. Legend status.</div>
          ) : (
            activeMissions.map((m) => (
              <div key={m.id} className="flex justify-between items-center py-2.5 border-b border-line last:border-0 text-sm">
                <span>{m.title}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-gold/10 text-gold tracking-wide">+{m.rewardXP} XP</span>
              </div>
            ))
          )}
          <Link href="/missions" className="inline-block mt-3.5 text-xs text-text-dim hover:text-text">
            View all missions →
          </Link>
        </div>

        <div className="sys-panel p-5">
          <div className="sys-label mb-3">◆ QUICK START</div>
          <p className="text-xs text-text-dim mb-4">Jump into a lesson and keep your streak alive.</p>
          <Link
            href="/practice"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-accent bg-accent/10 text-text font-semibold text-xs tracking-wide hover:bg-accent/20"
          >
            ▶ START TYPING
          </Link>
        </div>
      </div>
    </div>
  );
}
