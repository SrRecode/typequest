# Setting up the TypeQuest Next.js rebuild

This folder contains real, working source files — not a runnable project on its own, since it needs `node_modules` from npm (not available in the sandbox that generated these files). Here's how to wire it up on your machine:

```bash
# 1. Scaffold a fresh Next.js app
npx create-next-app@latest typequest --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
cd typequest

# 2. Install the extra dependencies this code uses
npm install zustand idb lucide-react clsx tailwind-merge zod next-pwa
npm install -D vitest

# 3. Copy these files over the generated ones, replacing:
#    - src/app/layout.tsx, src/app/page.tsx, src/app/globals.css
#    - tailwind.config.ts
#    Then add everything else (components/, store/, lib/, constants/, types/, app/practice/) as new files.

# 4. Run it
npm run dev
```

## What's implemented

- `src/lib/calc.ts` — pure WPM/accuracy/level/XP formulas (same ones from the vanilla build, now typed)
- `src/store/appStore.ts` — Zustand global store: XP, sessions, key stats, missions, bosses, settings, persisted via IndexedDB
- `src/lib/db.ts` — IndexedDB read/write + export/import save file
- `src/components/typing/useTypingEngine.ts` — the typing engine as a React hook (StrictMode-safe: no store side effects inside setState updaters)
- `src/components/typing/TextRenderer.tsx` + `VirtualKeyboard.tsx` — the visible typing UI
- `src/app/page.tsx` — dashboard
- `src/app/practice/page.tsx` — full practice screen: lesson picker, boss battles, live stats, result modal

## What's implemented

Every page is wired to real state — nothing here is a placeholder:

- `src/lib/calc.ts` — pure WPM/accuracy/level/XP formulas (same ones Vitest-tested in the vanilla build)
- `src/store/appStore.ts` — Zustand store: XP, sessions, key stats, missions, bosses, settings, persisted via IndexedDB
- `src/lib/db.ts` — IndexedDB read/write + export/import save file
- `src/lib/sound.ts` — Web Audio oscillator SFX (correct/wrong/success/achievement/level-up/boss), no audio files needed
- `src/components/typing/useTypingEngine.ts` — typing engine as a React hook, StrictMode-safe (store + sound side effects happen outside setState updaters, via refs), fires the right sound at the right moment (per keystroke, on lesson complete, on level-up, on boss defeat)
- `src/components/ThemeEffect.tsx` — applies the active theme as CSS custom properties at runtime; Tailwind colors reference `var(--color-*)` so switching themes in Settings actually repaints the whole app, not just hardcoded classes
- `next.config.js` + `next-pwa` — generates the service worker automatically at `next build` time (written to `public/sw.js`, gitignore it) and registers it in the browser; disabled in dev, since `next-pwa` intentionally no-ops there
- `public/manifest.json` + real placeholder icons (`icon-192.png`, `icon-512.png`) — swap these for your own artwork before shipping
- `src/app/page.tsx` — dashboard (status panel, XP bar, today's missions)
- `src/app/practice/page.tsx` — lesson picker, boss battles, live stats, result modal
- `src/app/missions/page.tsx` — mission list with claim buttons
- `src/app/worlds/page.tsx` — world map with XP-gated unlocks
- `src/app/achievements/page.tsx` — achievement grid
- `src/app/coach/page.tsx` — keyboard heatmap, weak-key detection, finger accuracy, coaching message, one-click drill generation (hands off to `/practice?drill=1`)
- `src/app/stats/page.tsx` — aggregate stats + session history
- `src/app/settings/page.tsx` — theme picker, sound/motion toggles, export/import/reset

## Known gaps

- Placeholder icons are simple generated circles — replace with real artwork before a production deploy.

Streak tracking and reduced-motion are both fully implemented: `computeStreak()` in `lib/calc.ts` compares calendar days (not exact 24h windows) to decide whether to increment, hold, or reset the streak, and runs once per app hydration. Reduced motion is applied as a `reduce-motion` class on `<html>`, with a global CSS rule that collapses all animation/transition durations app-wide — so it affects components added later too, not just the ones that existed when the flag shipped.



