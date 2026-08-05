"use client";

import { useEffect } from "react";
import { useAppStore } from "@/store/appStore";
import { WORLDS, LESSONS } from "@/constants/game-data";

export default function WorldsPage() {
  const xp = useAppStore((s) => s.xp);
  const sessions = useAppStore((s) => s.sessions);
  const hydrate = useAppStore((s) => s.hydrate);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  return (
    <div>
      <h2 className="text-[22px] font-semibold text-text mb-1">World Map</h2>
      <p className="text-sm text-text-dim mb-6">Progress through worlds by earning XP</p>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-3.5">
        {WORLDS.map((w) => {
          const unlocked = xp >= w.unlockXP;
          const lessonsInWorld = LESSONS.filter((l) => l.worldId === w.id);
          const done = lessonsInWorld.filter((l) => sessions.some((s) => s.lesson === l.id)).length;

          return (
            <div key={w.id} className={`sys-panel p-4.5 relative overflow-hidden ${unlocked ? "" : "bg-panel-2"}`}>
              <h3 className={`text-[15px] mb-1 ${unlocked ? "text-text" : "text-text-dim"}`}>
                {!unlocked && "🔒 "}
                {w.name}
              </h3>
              <p className="text-xs text-text-dim mb-3">{w.description}</p>
              <div className="text-[11px] text-accent mt-2">
                {unlocked ? `${done}/${lessonsInWorld.length} missions complete` : `Requires ${w.unlockXP} XP`}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
