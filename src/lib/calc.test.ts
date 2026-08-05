import { describe, it, expect } from "vitest";
import {
  calculateWPM,
  calculateAccuracy,
  xpForLevel,
  getLevel,
  calculateLessonXP,
  isBossDefeated,
  computeStreak,
} from "./calc";

describe("calculateWPM", () => {
  it("computes 60 WPM for 300 characters in 1 minute", () => {
    expect(calculateWPM(300, 60)).toBe(60);
  });
  it("returns 0 when no time has elapsed", () => {
    expect(calculateWPM(50, 0)).toBe(0);
  });
  it("rounds to the nearest whole number", () => {
    expect(calculateWPM(37, 30)).toBe(15);
  });
});

describe("calculateAccuracy", () => {
  it("returns 100 for a fresh session with no typed characters", () => {
    expect(calculateAccuracy(0, 0)).toBe(100);
  });
  it("computes 95% for 95 correct out of 100", () => {
    expect(calculateAccuracy(95, 100)).toBe(95);
  });
  it("never returns negative values", () => {
    expect(calculateAccuracy(-5, 10)).toBe(0);
  });
});

describe("level curve", () => {
  it("starts at level 1 with 0 XP", () => {
    expect(getLevel(0)).toBe(1);
  });
  it("xpForLevel and getLevel are inverses at level boundaries", () => {
    for (let level = 1; level <= 10; level++) {
      const xp = xpForLevel(level);
      expect(getLevel(xp)).toBe(level);
    }
  });
  it("rejects negative XP by clamping to level 1", () => {
    expect(getLevel(-100)).toBe(1);
  });
});

describe("calculateLessonXP", () => {
  it("awards base 100 XP for a slow, low-accuracy lesson", () => {
    expect(calculateLessonXP(10, 80)).toBe(100);
  });
  it("awards bonus XP for speed and high accuracy", () => {
    expect(calculateLessonXP(25, 97)).toBe(200);
  });
  it("awards maximum bonus for a perfect run", () => {
    expect(calculateLessonXP(30, 100)).toBe(300);
  });
});

describe("isBossDefeated", () => {
  const requirements = { minWPM: 20, minAcc: 90 };
  it("passes when both thresholds are met", () => {
    expect(isBossDefeated(25, 95, requirements)).toBe(true);
  });
  it("fails when WPM is too low", () => {
    expect(isBossDefeated(15, 95, requirements)).toBe(false);
  });
  it("fails when accuracy is too low", () => {
    expect(isBossDefeated(25, 85, requirements)).toBe(false);
  });
});

describe("computeStreak", () => {
  it("starts a new streak on first-ever visit", () => {
    const result = computeStreak(null, 1);
    expect(result.streak).toBe(1);
  });
  it("does not increment when reopening the same day", () => {
    const now = new Date("2026-07-17T10:00:00Z");
    const result = computeStreak("2026-07-17", 4, now);
    expect(result.streak).toBe(4);
  });
  it("increments by 1 on a consecutive day", () => {
    const now = new Date("2026-07-17T10:00:00Z");
    const result = computeStreak("2026-07-16", 4, now);
    expect(result.streak).toBe(5);
    expect(result.lastActiveDate).toBe("2026-07-17");
  });
  it("resets to 1 after a gap of 2+ days", () => {
    const now = new Date("2026-07-17T10:00:00Z");
    const result = computeStreak("2026-07-14", 7, now);
    expect(result.streak).toBe(1);
  });
});
