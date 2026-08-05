import { useCallback, useEffect, useRef, useState } from "react";
import { calculateWPM, calculateAccuracy, calculateLessonXP, isBossDefeated, getLevel } from "@/lib/calc";
import { useAppStore } from "@/store/appStore";
import { playIfEnabled } from "@/lib/sound";
import type { Lesson, BossLesson, TypingSession } from "@/types";

interface CompletionResult {
  wpm: number;
  accuracy: number;
  mistakes: number;
  seconds: number;
  xpGain: number;
  bossPassed?: boolean;
}

export function useTypingEngine(lesson: Lesson | BossLesson) {
  const [typed, setTyped] = useState("");
  const [mistakes, setMistakes] = useState(0);
  const [finished, setFinished] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [result, setResult] = useState<CompletionResult | null>(null);

  const typedRef = useRef("");
  const mistakesRef = useRef(0);
  const startTimeRef = useRef<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const recordSession = useAppStore((s) => s.recordSession);
  const recordKeystroke = useAppStore((s) => s.recordKeystroke);
  const defeatBoss = useAppStore((s) => s.defeatBoss);
  const soundEnabled = useAppStore((s) => s.settings.sound);

  const reset = useCallback(() => {
    typedRef.current = "";
    mistakesRef.current = 0;
    setTyped("");
    setMistakes(0);
    setFinished(false);
    setElapsed(0);
    setResult(null);
    startTimeRef.current = null;
    if (timerRef.current) clearInterval(timerRef.current);
  }, []);

  useEffect(() => {
    reset();
  }, [lesson, reset]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const complete = useCallback(
    (finalTyped: string, finalMistakes: number) => {
      const seconds = Math.max(1, (Date.now() - (startTimeRef.current ?? Date.now())) / 1000);
      const wpm = calculateWPM(finalTyped.length, seconds);
      const correct = finalTyped.length - finalMistakes;
      const accuracy = calculateAccuracy(correct, finalTyped.length);
      const levelBefore = getLevel(useAppStore.getState().xp);

      if ("boss" in lesson && lesson.boss) {
        const passed = isBossDefeated(wpm, accuracy, { minWPM: lesson.minWPM, minAcc: lesson.minAcc });
        if (!passed) {
          playIfEnabled("wrong", soundEnabled);
          setResult({ wpm, accuracy, mistakes: finalMistakes, seconds, xpGain: 0, bossPassed: false });
          setFinished(true);
          return;
        }
        playIfEnabled("boss", soundEnabled);
        defeatBoss(lesson.id, lesson.rewardXP);
        const session: TypingSession = {
          lesson: lesson.id, title: lesson.title, wpm, accuracy,
          mistakes: finalMistakes, chars: finalTyped.length, xp: lesson.rewardXP,
          date: new Date().toISOString(),
        };
        recordSession(session);
        if (getLevel(useAppStore.getState().xp) > levelBefore) {
          setTimeout(() => playIfEnabled("levelup", soundEnabled), 400);
        }
        setResult({ wpm, accuracy, mistakes: finalMistakes, seconds, xpGain: lesson.rewardXP, bossPassed: true });
        setFinished(true);
        return;
      }

      const xpGain = calculateLessonXP(wpm, accuracy);
      const session: TypingSession = {
        lesson: lesson.id, title: lesson.title, wpm, accuracy,
        mistakes: finalMistakes, chars: finalTyped.length, xp: xpGain,
        date: new Date().toISOString(),
      };
      const achievementsBefore = useAppStore.getState().achievementsUnlocked.length;
      recordSession(session);
      const stateAfter = useAppStore.getState();

      playIfEnabled("success", soundEnabled);
      if (stateAfter.achievementsUnlocked.length > achievementsBefore) {
        setTimeout(() => playIfEnabled("achievement", soundEnabled), 350);
      }
      if (getLevel(stateAfter.xp) > levelBefore) {
        setTimeout(() => playIfEnabled("levelup", soundEnabled), 700);
      }

      setResult({ wpm, accuracy, mistakes: finalMistakes, seconds, xpGain });
      setFinished(true);
    },
    [lesson, recordSession, defeatBoss, soundEnabled]
  );

  // handleKey reads/writes refs directly so it never goes stale and never
  // performs store side effects inside a React state updater function.
  const handleKey = useCallback(
    (key: string) => {
      if (finished || key.length !== 1) return;

      if (!startTimeRef.current) {
        startTimeRef.current = Date.now();
        timerRef.current = setInterval(() => {
          if (startTimeRef.current) setElapsed(Math.round((Date.now() - startTimeRef.current) / 1000));
        }, 200);
      }

      const prevTyped = typedRef.current;
      const expected = lesson.text[prevTyped.length];
      const correct = key === expected;
      recordKeystroke(expected, correct);
      playIfEnabled(correct ? "correct" : "wrong", soundEnabled);

      const nextMistakes = correct ? mistakesRef.current : mistakesRef.current + 1;
      const nextTyped = prevTyped + key;

      typedRef.current = nextTyped;
      mistakesRef.current = nextMistakes;
      setTyped(nextTyped);
      setMistakes(nextMistakes);

      if (nextTyped.length >= lesson.text.length) {
        if (timerRef.current) clearInterval(timerRef.current);
        complete(nextTyped, nextMistakes);
      }
    },
    [lesson, finished, recordKeystroke, complete, soundEnabled]
  );

  const seconds = startTimeRef.current ? elapsed : 0;
  const minutes = seconds / 60;
  const liveWPM = minutes > 0 ? calculateWPM(typed.length, seconds) : 0;
  const correctSoFar = typed.length - mistakes;
  const liveAccuracy = calculateAccuracy(correctSoFar, typed.length);
  const progress = (typed.length / lesson.text.length) * 100;

  return { typed, mistakes, finished, result, liveWPM, liveAccuracy, progress, seconds, handleKey, reset };
}
