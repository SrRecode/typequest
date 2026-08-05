import { openDB, IDBPDatabase } from "idb";
import type { AppState } from "@/types";

const DB_NAME = "typequest";
const DB_VERSION = 1;
const STORE = "progress";
const KEY = "user";

let dbPromise: Promise<IDBPDatabase> | null = null;

function getDb() {
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(STORE)) {
          db.createObjectStore(STORE);
        }
      },
    });
  }
  return dbPromise;
}

/**
 * IndexedDB uses the structured-clone algorithm, which throws a DataCloneError
 * on functions. Callers sometimes hand us the whole Zustand store object
 * (which includes action functions), so we defensively pick only the plain
 * data fields that belong in the save before writing or exporting.
 */
export function sanitizeState(state: AppState): AppState {
  return {
    xp: Number(state.xp) || 0,
    bestWPM: Number(state.bestWPM) || 0,
    streak: Number(state.streak) || 1,
    lastActiveDate: typeof state.lastActiveDate === "string" ? state.lastActiveDate : null,
    missionsCompleted: Array.isArray(state.missionsCompleted) ? state.missionsCompleted : [],
    achievementsUnlocked: Array.isArray(state.achievementsUnlocked) ? state.achievementsUnlocked : [],
    bossesDefeated: Array.isArray(state.bossesDefeated) ? state.bossesDefeated : [],
    sessions: Array.isArray(state.sessions) ? state.sessions : [],
    keyStats: state.keyStats && typeof state.keyStats === "object" ? state.keyStats : {},
    settings: state.settings ?? { theme: "system", sound: true, reducedMotion: false },
  };
}

export async function saveProgress(state: AppState): Promise<void> {
  const db = await getDb();
  await db.put(STORE, sanitizeState(state), KEY);
}

export async function loadProgress(): Promise<AppState | undefined> {
  const db = await getDb();
  return db.get(STORE, KEY);
}

export function exportProgress(state: AppState): void {
  const blob = new Blob([JSON.stringify(sanitizeState(state), null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `typequest-save-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export async function importProgress(file: File): Promise<AppState> {
  const text = await file.text();
  const parsed = JSON.parse(text);
  if (typeof parsed.xp !== "number") {
    throw new Error("Not a valid TypeQuest save file");
  }
  return parsed as AppState;
}
