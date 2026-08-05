"use client";

import { useEffect } from "react";
import { useAppStore } from "@/store/appStore";
import { StatCard } from "@/components/ui/StatCard";

export default function StatsPage() {
  const sessions = useAppStore((s) => s.sessions);
  const xp = useAppStore((s) => s.xp);
  const hydrate = useAppStore((s) => s.hydrate);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  const totalChars = sessions.reduce((a, s) => a + s.chars, 0);
  const avgWPM = sessions.length
    ? Math.round(sessions.reduce((a, s) => a + s.wpm, 0) / sessions.length)
    : 0;

  return (
    <div>
      <h2 className="text-[22px] font-semibold text-text mb-1">Statistics</h2>
      <p className="text-sm text-text-dim mb-7">Your typing history and performance</p>

      <div className="grid grid-cols-4 gap-3.5">
        <StatCard label="TOTAL SESSIONS" value={sessions.length} />
        <StatCard label="TOTAL CHARACTERS" value={totalChars} />
        <StatCard label="AVERAGE WPM" value={avgWPM} color="blue" />
        <StatCard label="TOTAL XP" value={xp} color="gold" />
      </div>

      <div className="sys-panel p-5 mt-4">
        <div className="sys-label mb-3">◆ SESSION HISTORY</div>
        {sessions.length === 0 ? (
          <div className="text-xs text-text-dim">No sessions yet — go complete a lesson.</div>
        ) : (
          <div className="font-mono text-xs text-text-dim">
            {sessions
              .slice()
              .reverse()
              .slice(0, 15)
              .map((s, i) => (
                <div key={i} className="py-1.5 border-b border-line last:border-0">
                  {s.title} — {s.wpm} WPM · {s.accuracy}% acc · +{s.xp} XP
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}
