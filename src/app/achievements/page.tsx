"use client";

import { useEffect } from "react";
import { useAppStore } from "@/store/appStore";
import { ACHIEVEMENTS } from "@/constants/game-data";

export default function AchievementsPage() {
  const unlocked = useAppStore((s) => s.achievementsUnlocked);
  const hydrate = useAppStore((s) => s.hydrate);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  return (
    <div>
      <h2 className="text-[22px] font-semibold text-text mb-1">Achievements</h2>
      <p className="text-sm text-text-dim mb-6">Badges earned along your journey</p>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-3">
        {ACHIEVEMENTS.map((a) => {
          const done = unlocked.includes(a.id);
          return (
            <div key={a.id} className={`sys-panel p-4 text-center ${done ? "" : "bg-panel-2"}`}>
              <div className="text-[26px] mb-2">{a.icon}</div>
              <div className={`text-xs font-semibold ${done ? "text-text" : "text-text-dim"}`}>{a.name}</div>
              <div className="text-[10px] text-gold mt-1">+{a.xp} XP</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
