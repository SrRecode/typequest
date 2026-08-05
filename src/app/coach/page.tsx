"use client";

import { useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/store/appStore";
import { KEY_ROWS, FINGER_MAP } from "@/constants/game-data";
import { findWeakKeys } from "@/lib/calc";

function keyErrorRate(keyStats: Record<string, { attempts: number; correct: number }>, key: string) {
  const s = keyStats[key];
  if (!s || s.attempts < 3) return null;
  return 1 - s.correct / s.attempts;
}

function heatColor(rate: number | null) {
  if (rate === null) return null;
  const r = Math.round(22 + 198 * Math.min(1, rate));
  const g = Math.round(101 - 63 * Math.min(1, rate));
  return `rgb(${r},${g},38)`;
}

export default function CoachPage() {
  const keyStats = useAppStore((s) => s.keyStats);
  const sessions = useAppStore((s) => s.sessions);
  const hydrate = useAppStore((s) => s.hydrate);
  const router = useRouter();

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  const weakKeys = useMemo(() => findWeakKeys(keyStats), [keyStats]);

  const avgAccuracy = sessions.length
    ? Math.round(sessions.reduce((a, s) => a + s.accuracy, 0) / sessions.length)
    : 0;
  const recentWPM = sessions.length
    ? sessions.slice(-3).reduce((a, s) => a + s.wpm, 0) / Math.min(3, sessions.length)
    : 0;

  const coachMessage = useMemo(() => {
    if (sessions.length === 0) return "Complete a few lessons and I'll start analyzing your patterns.";
    let msg = "";
    if (weakKeys.length > 0) {
      msg += `Your accuracy drops most on ${weakKeys.slice(0, 3).map((w) => w.key.toUpperCase()).join(", ")}. `;
    }
    if (avgAccuracy < 90) {
      msg += "Your accuracy is below 90% — try slowing down slightly, speed will follow. ";
    } else if (recentWPM < 20) {
      msg += "Your accuracy is solid. Focus on increasing speed now — try the Speed Drill lesson. ";
    } else {
      msg += "Good balance of speed and accuracy. Keep pushing toward the next world. ";
    }
    return msg;
  }, [sessions.length, weakKeys, avgAccuracy, recentWPM]);

  const fingerStats = useMemo(() => {
    return Object.entries(FINGER_MAP)
      .map(([finger, keys]) => {
        let attempts = 0;
        let correct = 0;
        keys.forEach((k) => {
          const s = keyStats[k];
          if (s) {
            attempts += s.attempts;
            correct += s.correct;
          }
        });
        return { finger, attempts, pct: attempts > 0 ? Math.round((correct / attempts) * 100) : null };
      })
      .filter((f) => f.attempts > 0);
  }, [keyStats]);

  function practiceWeakKeys() {
    // The Practice page currently drives lessons by a fixed ID list; for a
    // dynamically generated drill you'd extend PracticePage to accept a
    // custom lesson via query param or shared store slice. Simplest wiring:
    // store the generated text in the app store, then read it on /practice.
    const keys = weakKeys.map((w) => w.key);
    const drillText = [keys.join(" "), keys.map((k) => k + k).join(" "), keys.join("")].join(" ");
    sessionStorage.setItem("typequest-drill", drillText);
    router.push("/practice?drill=1");
  }

  return (
    <div>
      <h2 className="text-[22px] font-semibold text-text mb-1">AI Coach</h2>
      <p className="text-sm text-text-dim mb-6">
        Local, offline analysis of your typing patterns — no data leaves this device
      </p>

      <div className="p-4 px-4.5 border-l-[3px] border-accent bg-accent/[0.06] text-sm leading-relaxed mb-4">
        {coachMessage}
      </div>

      <div className="grid grid-cols-[1.3fr_1fr] gap-4">
        <div className="sys-panel p-5">
          <div className="sys-label mb-3">◆ KEYBOARD HEATMAP</div>
          <p className="text-[11px] text-text-dim mb-3">Redder keys = more errors</p>
          <div className="flex flex-col gap-1.5 items-center">
            {KEY_ROWS.map((row, i) => (
              <div key={i} className="flex gap-1.5">
                {row.map((k) => {
                  const rate = keyErrorRate(keyStats, k);
                  return (
                    <div
                      key={k}
                      className="w-[38px] h-[38px] rounded-md flex items-center justify-center text-xs font-mono font-bold border border-line"
                      style={{ background: heatColor(rate) ?? "var(--color-panel-2)", color: rate === null ? "var(--color-text-dim)" : "#fff" }}
                    >
                      {k.toUpperCase()}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        <div className="sys-panel p-5">
          <div className="sys-label mb-4">◆ WEAK KEYS</div>
          {weakKeys.length === 0 ? (
            <div className="text-xs text-text-dim mb-4">Not enough data yet — complete a few more lessons.</div>
          ) : (
            <div className="mb-4">
              {weakKeys.map((w) => (
                <span
                  key={w.key}
                  className="inline-flex items-center justify-center w-[34px] h-[34px] rounded-md bg-danger/10 border border-danger text-danger font-mono font-bold text-sm m-0.5"
                >
                  {w.key.toUpperCase()}
                </span>
              ))}
            </div>
          )}
          <button
            disabled={weakKeys.length === 0}
            onClick={practiceWeakKeys}
            className="px-3.5 py-2 rounded-md border border-accent bg-accent/10 text-text text-[11px] font-semibold tracking-wide hover:bg-accent/20 disabled:cursor-not-allowed disabled:border-line disabled:bg-transparent disabled:text-text-dim"
          >
            PRACTICE WEAK KEYS →
          </button>
        </div>
      </div>

      <div className="sys-panel p-5 mt-4">
        <div className="sys-label mb-4">◆ FINGER ACCURACY</div>
        {fingerStats.length === 0 ? (
          <div className="text-xs text-text-dim">Not enough data yet.</div>
        ) : (
          fingerStats.map(({ finger, pct }) => (
            <div key={finger} className="flex items-center gap-2.5 mb-2.5 text-[11px] text-text-dim">
              <div className="w-[110px] shrink-0">{finger}</div>
              <div className="flex-1 h-1.5 bg-track rounded-full overflow-hidden border border-line">
                <div className="h-full bg-gradient-to-r from-good to-accent" style={{ width: `${pct}%` }} />
              </div>
              <div className="w-9 text-right font-mono text-text">{pct}%</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
