"use client";

import { useEffect, useRef, useState } from "react";
import { LESSONS, BOSS_LESSONS, WORLDS } from "@/constants/game-data";
import { useAppStore } from "@/store/appStore";
import { useTypingEngine } from "@/components/typing/useTypingEngine";
import { TextRenderer } from "@/components/typing/TextRenderer";
import { VirtualKeyboard } from "@/components/typing/VirtualKeyboard";
import type { Lesson, BossLesson } from "@/types";

const ALL: (Lesson | BossLesson)[] = [...LESSONS, ...BOSS_LESSONS];
const CUSTOM_DRILL_ID = -1;

export default function PracticePage() {
  const xp = useAppStore((s) => s.xp);
  const [customLesson, setCustomLesson] = useState<Lesson | null>(null);
  const [lessonId, setLessonId] = useState<number>(LESSONS[0].id);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("drill") === "1") {
      const text = sessionStorage.getItem("typequest-drill");
      if (text) {
        setCustomLesson({ id: CUSTOM_DRILL_ID, title: "AI COACH — WEAK KEY DRILL", text: text.trim(), worldId: 1 });
        setLessonId(CUSTOM_DRILL_ID);
        sessionStorage.removeItem("typequest-drill");
      }
    }
  }, []);

  const lesson = customLesson && lessonId === CUSTOM_DRILL_ID
    ? customLesson
    : ALL.find((l) => l.id === lessonId) ?? LESSONS[0];
  const isBoss = "boss" in lesson;

  const { typed, finished, result, liveWPM, liveAccuracy, progress, seconds, handleKey, reset } =
    useTypingEngine(lesson);

  const inputRef = useRef<HTMLInputElement>(null);
  const nextChar = lesson.text[typed.length] ?? "";

  function selectLesson(id: number) {
    setLessonId(id);
    inputRef.current?.focus();
  }

  function continueAfterResult() {
    const idx = LESSONS.findIndex((l) => l.id === lesson.id);
    if (idx === -1) {
      reset();
      inputRef.current?.focus();
      return;
    }
    const next = LESSONS[idx + 1];
    const world = next ? WORLDS.find((w) => w.id === next.worldId) : null;
    if (next && world && xp >= world.unlockXP) setLessonId(next.id);
    else reset();
    inputRef.current?.focus();
  }

  return (
    <div>
      <h2 className="text-[22px] font-semibold text-text mb-1">Practice</h2>
      <p className="text-sm text-text-dim mb-6">Type the text below exactly as shown</p>

      <div className="flex gap-2 flex-wrap mb-5">
        {LESSONS.map((l) => {
          const world = WORLDS.find((w) => w.id === l.worldId)!;
          const unlocked = xp >= world.unlockXP;
          return (
            <button
              key={l.id}
              disabled={!unlocked}
              onClick={() => selectLesson(l.id)}
              className={`px-3.5 py-2 rounded-full text-xs border transition-colors disabled:cursor-not-allowed ${
                lesson.id === l.id ? "border-accent text-text bg-accent/10" : "border-line text-text-dim"
              }`}
            >
              {unlocked ? "" : "🔒 "}
              {l.title.split("—")[1]?.trim() ?? l.title}
            </button>
          );
        })}
        {BOSS_LESSONS.map((b) => {
          const world = WORLDS.find((w) => w.id === b.worldId)!;
          const unlocked = xp >= world.unlockXP;
          return (
            <button
              key={b.id}
              disabled={!unlocked}
              onClick={() => selectLesson(b.id)}
              className={`px-3.5 py-2 rounded-full text-xs border transition-colors disabled:cursor-not-allowed ${
                lesson.id === b.id ? "border-danger text-danger bg-danger/10" : "border-danger/50 text-danger"
              }`}
            >
              {unlocked ? "" : "🔒 "}⚔ {world.name}
            </button>
          );
        })}
      </div>

      <div className="sys-panel p-6">
        <div className="flex justify-between items-center mb-4">
          <div className="text-[13px] text-text-dim tracking-wide">{lesson.title}</div>
          <div className="flex gap-6">
            <Stat label="WPM" value={liveWPM} />
            <Stat label="ACC %" value={liveAccuracy} />
            <Stat label="SEC" value={seconds} />
          </div>
        </div>

        {isBoss && (
          <div className="text-xs tracking-wide text-danger bg-danger/10 border-l-2 border-danger px-3 py-2 mb-4 font-bold">
            ⚔ BOSS BATTLE — REQUIRES {(lesson as BossLesson).minWPM}+ WPM AND {(lesson as BossLesson).minAcc}%+ ACCURACY
          </div>
        )}

        <div className="h-1.5 bg-track rounded-full overflow-hidden border border-line mb-4">
          <div
            className="h-full bg-gradient-to-r from-good to-accent transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div onClick={() => inputRef.current?.focus()}>
          <TextRenderer target={lesson.text} typed={typed} />
        </div>

        <input
          ref={inputRef}
          autoFocus
          aria-label="Typing input"
          className="absolute opacity-0 pointer-events-none"
          onKeyDown={(e) => {
            if (e.key === "Backspace") { e.preventDefault(); return; }
            if (e.key.length !== 1) return;
            e.preventDefault();
            handleKey(e.key);
          }}
        />

        <VirtualKeyboard nextChar={nextChar} />
      </div>

      {finished && result && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="sys-panel w-[380px] p-8 text-center">
            <h2 className="text-white tracking-wide text-lg mb-1">
              {isBoss ? (result.bossPassed ? "BOSS DEFEATED" : "NOT DEFEATED") : "MISSION COMPLETE"}
            </h2>
            <div className="grid grid-cols-2 gap-3 my-6">
              <Result label="WPM" value={result.wpm} />
              <Result label="ACCURACY" value={`${result.accuracy}%`} />
              <Result label="MISTAKES" value={result.mistakes} />
              <Result label="TIME" value={`${Math.round(result.seconds)}s`} />
            </div>
            <div className="text-gold font-mono text-[15px] mb-5">+{result.xpGain} XP EARNED</div>
            <button
              onClick={continueAfterResult}
              className="w-full py-2.5 rounded-md border border-accent bg-accent/10 text-white font-semibold text-xs tracking-wide hover:bg-accent/20"
            >
              CONTINUE
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="text-center">
      <div className="text-[22px] font-bold font-mono text-accent">{value}</div>
      <div className="text-[9px] tracking-widest text-text-dim">{label}</div>
    </div>
  );
}

function Result({ label, value }: { label: string; value: string | number }) {
  return (
    <div>
      <div className="text-2xl font-bold font-mono text-accent">{value}</div>
      <div className="text-[10px] text-text-dim tracking-wide">{label}</div>
    </div>
  );
}
