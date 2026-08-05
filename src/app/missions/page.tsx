"use client";

import { useEffect } from "react";
import { useAppStore } from "@/store/appStore";
import { MISSIONS } from "@/constants/game-data";
import type { AppState } from "@/types";

function missionProgress(m: (typeof MISSIONS)[number], state: Pick<AppState, "sessions" | "bestWPM">) {
  switch (m.type) {
    case "lessons":
      return state.sessions.length;
    case "wpm":
      return state.bestWPM;
    case "accuracy":
      return state.sessions.reduce((a, s) => Math.max(a, s.accuracy), 0);
    case "perfect":
      return state.sessions.some((s) => s.accuracy === 100) ? 1 : 0;
    default:
      return 0;
  }
}

export default function MissionsPage() {
  const missionsCompleted = useAppStore((s) => s.missionsCompleted);
  const sessions = useAppStore((s) => s.sessions);
  const bestWPM = useAppStore((s) => s.bestWPM);
  const hydrate = useAppStore((s) => s.hydrate);
  const claimMission = useAppStore((s) => s.claimMission);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  const data = { sessions, bestWPM };

  return (
    <div>
      <h2 className="text-[22px] font-semibold text-text mb-1">Missions</h2>
      <p className="text-sm text-text-dim mb-6">Complete missions to earn XP and unlock new worlds</p>

      <div className="flex flex-col gap-2.5">
        {MISSIONS.map((m) => {
          const done = missionsCompleted.includes(m.id);
          const progress = missionProgress(m, data);
          const readyToClaim = !done && progress >= m.target;

          return (
            <div key={m.id} className={`sys-panel p-4 px-5 flex justify-between items-center ${done ? "bg-panel-2" : ""}`}>
              <div>
                <div className="font-semibold text-sm text-text">
                  {m.title} {done && "✓"}
                </div>
                <div className="text-[11px] text-text-dim mt-0.5">
                  {m.description} · progress {Math.min(progress, m.target)}/{m.target}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-[11px] text-gold font-mono">+{m.rewardXP} XP</div>
                {readyToClaim && (
                  <button
                    onClick={() => claimMission(m.id)}
                    className="px-3.5 py-1.5 rounded-md border border-accent bg-accent/10 text-text text-[11px] font-semibold tracking-wide hover:bg-accent/20"
                  >
                    CLAIM
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
