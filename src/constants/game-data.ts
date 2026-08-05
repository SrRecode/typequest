import type { Lesson, BossLesson, World, Mission, Achievement } from "@/types";

export const LESSONS: Lesson[] = [
  { id: 1, title: "HOME ROW — F AND J", text: "f j f j ff jj fj jf fjf jfj fjfj jfjf", worldId: 1 },
  { id: 2, title: "HOME ROW — D AND K", text: "d k d k dd kk dk kd dkd kdk dkdk kdkd", worldId: 1 },
  { id: 3, title: "HOME ROW — S AND L", text: "s l s l ss ll sl ls sls lsl slsl lsls", worldId: 1 },
  { id: 4, title: "HOME ROW — A AND ;", text: "a ; a ; aa ;; a; ;a a;a ;a; a;a; ;a;a", worldId: 1 },
  { id: 5, title: "HOME ROW COMBINED", text: "asdf jkl; asdf jkl; fdsa ;lkj a s d f j k l ;", worldId: 1 },
  { id: 6, title: "TOP ROW — Q AND P", text: "q p q p qq pp qp pq quiet pique quip", worldId: 2 },
  { id: 7, title: "TOP ROW SENTENCE", text: "the quick brown fox jumps over the lazy dog", worldId: 2 },
  { id: 8, title: "BOTTOM ROW BASICS", text: "z x c v b n m zx cv bn mz zoom vent cab", worldId: 2 },
  { id: 9, title: "SPEED DRILL", text: "type fast and stay accurate every single day of practice", worldId: 3 },
  { id: 10, title: "ACCURACY BOSS", text: "the five boxing wizards jump quickly and precisely without error", worldId: 3 },
];

export const BOSS_LESSONS: BossLesson[] = [
  {
    id: 101, title: "BOSS — THE KEYBOARD GUARDIAN", worldId: 1, boss: true,
    text: "the quick brown fox jumps over the lazy dog while typing all keys with confidence",
    minWPM: 15, minAcc: 90, rewardXP: 600,
  },
  {
    id: 102, title: "BOSS — WARDEN OF THE FOREST", worldId: 2, boss: true,
    text: "every wizard quickly jinxed the grumpy dwarf before the black fox vanished",
    minWPM: 25, minAcc: 93, rewardXP: 900,
  },
  {
    id: 103, title: "BOSS — THE SPEED TITAN", worldId: 3, boss: true,
    text: "practice makes perfect and precision under pressure separates the master from the amateur typist",
    minWPM: 35, minAcc: 95, rewardXP: 1300,
  },
];

export const WORLDS: World[] = [
  { id: 1, name: "Keyboard Village", description: "Learn the home row basics", unlockXP: 0 },
  { id: 2, name: "Forest of Letters", description: "Master the full alphabet", unlockXP: 300 },
  { id: 3, name: "Mountain of Speed", description: "Push your WPM higher", unlockXP: 800 },
  { id: 4, name: "Desert of Accuracy", description: "Perfect your precision", unlockXP: 1500 },
];

export const MISSIONS: Mission[] = [
  { id: 1, title: "First Steps", description: "Complete your first lesson", type: "lessons", target: 1, rewardXP: 100 },
  { id: 2, title: "Getting Warmer", description: "Complete 3 lessons", type: "lessons", target: 3, rewardXP: 150 },
  { id: 3, title: "Speed Reader", description: "Reach 15 WPM in any session", type: "wpm", target: 15, rewardXP: 200 },
  { id: 4, title: "Sharp Shooter", description: "Reach 95% accuracy in any session", type: "accuracy", target: 95, rewardXP: 200 },
  { id: 5, title: "Half Century", description: "Reach 25 WPM in any session", type: "wpm", target: 25, rewardXP: 300 },
  { id: 6, title: "Perfectionist", description: "Complete a lesson with 100% accuracy", type: "perfect", target: 1, rewardXP: 400 },
  { id: 7, title: "Dedicated", description: "Complete 10 lessons total", type: "lessons", target: 10, rewardXP: 500 },
];

export const ACHIEVEMENTS: Achievement[] = [
  { id: "first", icon: "🎯", name: "First Lesson", xp: 50 },
  { id: "20wpm", icon: "⚡", name: "20 WPM Club", xp: 100 },
  { id: "40wpm", icon: "🚀", name: "40 WPM Club", xp: 200 },
  { id: "perfect", icon: "💎", name: "Perfect Accuracy", xp: 300 },
  { id: "streak3", icon: "🔥", name: "3-Day Streak", xp: 150 },
  { id: "tenlessons", icon: "📚", name: "Dedicated Learner", xp: 250 },
  { id: "world2", icon: "🌲", name: "Forest Reached", xp: 200 },
  { id: "world3", icon: "⛰️", name: "Mountain Reached", xp: 300 },
  { id: "boss1", icon: "⚔️", name: "First Boss Defeated", xp: 400 },
];

export const KEY_ROWS: string[][] = [
  "q w e r t y u i o p".split(" "),
  "a s d f g h j k l".split(" "),
  "z x c v b n m".split(" "),
];

export const FINGER_MAP: Record<string, string[]> = {
  "Left Pinky": "qaz".split(""),
  "Left Ring": "wsx".split(""),
  "Left Middle": "edc".split(""),
  "Left Index": "rtfgvb".split(""),
  "Right Index": "yuhjnm".split(""),
  "Right Middle": "ik,".split(""),
  "Right Ring": "ol.".split(""),
  "Right Pinky": "p;/".split(""),
};

export const THEMES = {
  system: { name: "System", bg: "#05070d", panel: "#0c1220", panel2: "#111a2e", line: "#1f2c47", accent: "#4ea1ff", accent2: "#8b6bff", gold: "#ffb63d", good: "#3ddc97", danger: "#ff4d6a", text: "#eef4ff", textDim: "#7a88a8", track: "#0a0f1c" },
  forest: { name: "Forest", bg: "#07120a", panel: "#0e1c12", panel2: "#132818", line: "#22402a", accent: "#5cc98a", accent2: "#a3d977", gold: "#e8c26a", good: "#7fe0a0", danger: "#e0654a", text: "#eaf7ee", textDim: "#7fa98c", track: "#0a160c" },
  cyberpunk: { name: "Cyberpunk", bg: "#0a0510", panel: "#160b22", panel2: "#1f0f30", line: "#3a1a54", accent: "#ff4fd8", accent2: "#3ff0ff", gold: "#ffe14f", good: "#3ff0ff", danger: "#ff4d6a", text: "#fdeffd", textDim: "#a97fb8", track: "#150627" },
  space: { name: "Space", bg: "#05060f", panel: "#0d0f24", panel2: "#141935", line: "#26305a", accent: "#9b8cff", accent2: "#5ed2ff", gold: "#ffd27a", good: "#7fe0d0", danger: "#ff6b8a", text: "#eef0ff", textDim: "#8b93c9", track: "#0a0c22" },
  hacker: { name: "Hacker", bg: "#020402", panel: "#04140a", panel2: "#062010", line: "#0e3a1e", accent: "#33ff77", accent2: "#7dffa8", gold: "#c8ff5c", good: "#33ff77", danger: "#ff5555", text: "#eafff2", textDim: "#63a17c", track: "#041007" },
  light: { name: "Light", bg: "#f4f6fb", panel: "#ffffff", panel2: "#eef1f8", line: "#d8deeb", accent: "#2563eb", accent2: "#7c3aed", gold: "#b45309", good: "#047857", danger: "#b91c1c", text: "#0f172a", textDim: "#5b6b8c", track: "#e2e8f0" },
} as const;
