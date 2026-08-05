export interface Lesson {
  id: number;
  title: string;
  text: string;
  worldId: number;
}

export interface BossLesson {
  id: number;
  title: string;
  worldId: number;
  boss: true;
  text: string;
  minWPM: number;
  minAcc: number;
  rewardXP: number;
}

export interface World {
  id: number;
  name: string;
  description: string;
  unlockXP: number;
}

export type MissionType = "lessons" | "wpm" | "accuracy" | "perfect";

export interface Mission {
  id: number;
  title: string;
  description: string;
  type: MissionType;
  target: number;
  rewardXP: number;
}

export interface Achievement {
  id: string;
  icon: string;
  name: string;
  xp: number;
}

export interface TypingSession {
  lesson: number | string;
  title: string;
  wpm: number;
  accuracy: number;
  mistakes: number;
  chars: number;
  xp: number;
  date: string;
}

export interface KeyStat {
  attempts: number;
  correct: number;
}

export interface AppSettings {
  theme: "system" | "forest" | "cyberpunk" | "space" | "hacker" | "light";
  sound: boolean;
  reducedMotion: boolean;
}

export interface AppState {
  xp: number;
  bestWPM: number;
  streak: number;
  lastActiveDate: string | null;
  missionsCompleted: number[];
  achievementsUnlocked: string[];
  bossesDefeated: number[];
  sessions: TypingSession[];
  keyStats: Record<string, KeyStat>;
  settings: AppSettings;
}
