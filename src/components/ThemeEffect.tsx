"use client";

import { useEffect } from "react";
import { useAppStore } from "@/store/appStore";
import { THEMES } from "@/constants/game-data";

export function ThemeEffect() {
  const theme = useAppStore((s) => s.settings.theme);
  const reducedMotion = useAppStore((s) => s.settings.reducedMotion);
  const hydrated = useAppStore((s) => s.hydrated);
  const hydrate = useAppStore((s) => s.hydrate);

  useEffect(() => {
    if (!hydrated) hydrate();
  }, [hydrated, hydrate]);

  useEffect(() => {
    const t = THEMES[theme] ?? THEMES.system;
    const root = document.documentElement.style;
    root.setProperty("--color-bg", t.bg);
    root.setProperty("--color-panel", t.panel);
    root.setProperty("--color-panel-2", t.panel2);
    root.setProperty("--color-line", t.line);
    root.setProperty("--color-accent", t.accent);
    root.setProperty("--color-accent-2", t.accent2);
    root.setProperty("--color-gold", t.gold);
    root.setProperty("--color-good", t.good);
    root.setProperty("--color-danger", t.danger);
    root.setProperty("--color-text", t.text);
    root.setProperty("--color-text-dim", t.textDim);
    root.setProperty("--color-track", t.track);
  }, [theme]);

  useEffect(() => {
    document.documentElement.classList.toggle("reduce-motion", reducedMotion);
  }, [reducedMotion]);

  return null;
}
