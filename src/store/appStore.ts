import { create } from "zustand";
import type { AppState, TypingSession } from "@/types";
import { MISSIONS, ACHIEVEMENTS } from "@/constants/game-data";
import { computeStreak } from "@/lib/calc";
import { saveProgress, loadProgress } from "@/lib/db";

interface AppStore extends AppState {
  hydrated: boolean;
  hydrate: () => Promise<void>;
  recordSession: (session: TypingSession) => void;
  recordKeystroke: (key: string, correct: boolean) => void;
  claimMission: (id: number) => void;
  defeatBoss: (id: number, xpGain: number) => void;
  setSettings: (patch: Partial<AppState["settings"]>) => void;
  resetProgress: () => void;
  replaceState: (next: AppState) => void;
}

const defaultState: AppState = {
  xp: 0,
  bestWPM: 0,
  streak: 1,
  lastActiveDate: null,
  missionsCompleted: [],
  achievementsUnlocked: [],
  bossesDefeated: [],
  sessions: [],
  keyStats: {},
  settings: { theme: "system", sound: true, reducedMotion: false },
};

let hydrationPromise: Promise<void> | null = null;

function checkAchievements(state: AppState): string[] {
  const unlocked: string[] = [];
  const has = (id: string) => state.achievementsUnlocked.includes(id);
  const rules: Record<string, boolean> = {
    first: state.sessions.length >= 1,
    "20wpm": state.bestWPM >= 20,
    "40wpm": state.bestWPM >= 40,
    perfect: state.sessions.some((s) => s.accuracy === 100),
    streak3: state.streak >= 3,
    tenlessons: state.sessions.length >= 10,
    world2: state.xp >= 300,
    world3: state.xp >= 800,
    boss1: state.bossesDefeated.length >= 1,
  };
  ACHIEVEMENTS.forEach((a) => {
    if (!has(a.id) && rules[a.id]) unlocked.push(a.id);
  });
  return unlocked;
}

export const useAppStore = create<AppStore>((set, get) => ({
  ...defaultState,
  hydrated: false,

  hydrate: () => {
    // Only ever load from IndexedDB once, no matter how many components
    // call hydrate() across navigations (layout ThemeEffect + every page).
    if (get().hydrated) return Promise.resolve();
    if (!hydrationPromise) {
      hydrationPromise = (async () => {
        const saved = await loadProgress();
        const base = saved ?? defaultState;
        const { streak, lastActiveDate } = computeStreak(base.lastActiveDate ?? null, base.streak);
        const withStreak: AppState = { ...base, streak, lastActiveDate };
        // Only persist if the streak/date actually changed, to avoid a write on every mount.
        if (base.streak !== streak || base.lastActiveDate !== lastActiveDate) {
          await saveProgress(withStreak);
        }
        set({ ...withStreak, hydrated: true });
      })();
    }
    return hydrationPromise;
  },

  recordSession: (session) => {
    const state = get();
    const sessions = [...state.sessions, session];
    const xp = state.xp + session.xp;
    const bestWPM = Math.max(state.bestWPM, session.wpm);
    const next: AppState = { ...state, sessions, xp, bestWPM };
    const newlyUnlocked = checkAchievements(next);
    const achievementsUnlocked = [...state.achievementsUnlocked, ...newlyUnlocked];
    const bonusXP = newlyUnlocked.reduce(
      (sum, id) => sum + (ACHIEVEMENTS.find((a) => a.id === id)?.xp ?? 0),
      0
    );
    const finalState = { ...next, achievementsUnlocked, xp: xp + bonusXP };
    set(finalState);
    saveProgress(finalState);
  },

  recordKeystroke: (key, correct) => {
    if (key === " ") return;
    set((state) => {
      const existing = state.keyStats[key] ?? { attempts: 0, correct: 0 };
      const keyStats = {
        ...state.keyStats,
        [key]: { attempts: existing.attempts + 1, correct: existing.correct + (correct ? 1 : 0) },
      };
      return { keyStats };
    });
  },

  claimMission: (id) => {
    const state = get();
    if (state.missionsCompleted.includes(id)) return;
    const mission = MISSIONS.find((m) => m.id === id);
    if (!mission) return;
    const next: AppState = {
      ...state,
      missionsCompleted: [...state.missionsCompleted, id],
      xp: state.xp + mission.rewardXP,
    };
    set(next);
    saveProgress(next);
  },

  defeatBoss: (id, xpGain) => {
    const state = get();
    const bossesDefeated = state.bossesDefeated.includes(id)
      ? state.bossesDefeated
      : [...state.bossesDefeated, id];
    const next: AppState = { ...state, bossesDefeated, xp: state.xp + xpGain };
    const newlyUnlocked = checkAchievements(next);
    const achievementsUnlocked = [...state.achievementsUnlocked, ...newlyUnlocked];
    const finalState = { ...next, achievementsUnlocked };
    set(finalState);
    saveProgress(finalState);
  },

  setSettings: (patch) => {
    const state = get();
    const next: AppState = { ...state, settings: { ...state.settings, ...patch } };
    set(next);
    saveProgress(next);
  },

  resetProgress: () => {
    const next = { ...defaultState, settings: get().settings };
    saveProgress(next);
    set(next);
  },

  replaceState: (nextState) => {
    set(nextState);
    saveProgress(nextState);
  },
}));
