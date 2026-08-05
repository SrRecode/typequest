/**
 * Pure calculation functions for TypeQuest's typing engine.
 * No DOM or React dependencies — safe to unit test in isolation.
 */

export function calculateWPM(charactersTyped: number, elapsedSeconds: number): number {
  const minutes = elapsedSeconds / 60;
  if (!minutes || minutes <= 0) return 0;
  return Math.round(charactersTyped / 5 / minutes) || 0;
}

export function calculateAccuracy(correctChars: number, totalChars: number): number {
  if (!totalChars || totalChars <= 0) return 100;
  return Math.max(0, Math.round((correctChars / totalChars) * 100));
}

export function xpForLevel(level: number): number {
  return Math.pow(level - 1, 2) * 100;
}

export function getLevel(xp: number): number {
  if (xp < 0) return 1;
  return Math.floor(Math.sqrt(xp / 100)) + 1;
}

export function calculateLessonXP(wpm: number, accuracy: number): number {
  let xp = 100;
  if (wpm > 20) xp += 50;
  if (accuracy > 95) xp += 50;
  if (accuracy === 100) xp += 100;
  return xp;
}

export function isBossDefeated(
  wpm: number,
  accuracy: number,
  requirements: { minWPM: number; minAcc: number }
): boolean {
  return wpm >= requirements.minWPM && accuracy >= requirements.minAcc;
}

export function findWeakKeys(
  keyStats: Record<string, { attempts: number; correct: number }>,
  minAttempts = 3,
  limit = 6
) {
  return Object.entries(keyStats)
    .map(([key, s]) => ({ key, rate: 1 - s.correct / s.attempts, attempts: s.attempts }))
    .filter((x) => x.attempts >= minAttempts && x.rate > 0)
    .sort((a, b) => b.rate - a.rate)
    .slice(0, limit);
}

/**
 * Computes the updated daily streak given the last date the user was active.
 * Dates are compared as calendar days (YYYY-MM-DD), not exact 24h windows,
 * so "today" and "yesterday" mean what a human expects regardless of what
 * time of day they open the app.
 */
export function computeStreak(
  lastActiveDate: string | null,
  currentStreak: number,
  now: Date = new Date()
): { streak: number; lastActiveDate: string } {
  const today = now.toISOString().slice(0, 10);

  if (lastActiveDate === today) {
    return { streak: currentStreak || 1, lastActiveDate: today };
  }

  if (lastActiveDate) {
    const yesterday = new Date(now);
    yesterday.setUTCDate(yesterday.getUTCDate() - 1);
    const yesterdayStr = yesterday.toISOString().slice(0, 10);
    if (lastActiveDate === yesterdayStr) {
      return { streak: (currentStreak || 0) + 1, lastActiveDate: today };
    }
  }

  // First-ever visit, or the streak was broken by a gap of 2+ days.
  return { streak: 1, lastActiveDate: today };
}

export function cn(...inputs: (string | undefined | false | null)[]): string {
  return inputs.filter(Boolean).join(" ");
}
