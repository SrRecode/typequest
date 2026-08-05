"use client";

import { useEffect, useRef, useState } from "react";
import { useAppStore } from "@/store/appStore";
import { THEMES } from "@/constants/game-data";
import { exportProgress, importProgress } from "@/lib/db";
import type { AppSettings } from "@/types";

export default function SettingsPage() {
  const settings = useAppStore((s) => s.settings);
  const hydrate = useAppStore((s) => s.hydrate);
  const setSettings = useAppStore((s) => s.setSettings);
  const resetProgress = useAppStore((s) => s.resetProgress);
  const replaceState = useAppStore((s) => s.replaceState);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<{ text: string; error?: boolean } | null>(null);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  function showMessage(text: string, error = false) {
    setMessage({ text, error });
    setTimeout(() => setMessage(null), 4000);
  }

  function updateTheme(theme: AppSettings["theme"]) {
    setSettings({ theme });
  }

  async function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = await importProgress(file);
      replaceState({
        ...parsed,
        settings: parsed.settings ?? settings,
      });
      showMessage("Save imported successfully.");
    } catch {
      showMessage("Import failed: file is not a valid save.", true);
    } finally {
      e.target.value = "";
    }
  }

  function handleReset() {
    if (!confirm("Reset all progress? This cannot be undone unless you have an exported backup.")) return;
    resetProgress();
    showMessage("Progress reset.");
  }

  return (
    <div>
      <h2 className="text-[22px] font-semibold text-text mb-1">Settings</h2>
      <p className="text-sm text-text-dim mb-7">Themes and preferences</p>

      <div className="sys-panel p-5 mb-4">
        <div className="sys-label mb-3">◆ THEME</div>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-3 mb-2">
          {Object.entries(THEMES).map(([key, t]) => (
            <button
              key={key}
              onClick={() => updateTheme(key as AppSettings["theme"])}
              className={`sys-panel p-4 text-center border-2 transition-colors ${
                settings.theme === key ? "border-accent shadow-[0_0_14px_rgba(78,161,255,0.3)]" : "border-line"
              }`}
            >
              <div className="flex justify-center gap-1.5 mb-2.5">
                <span className="w-4 h-4 rounded-full" style={{ background: t.accent }} />
                <span className="w-4 h-4 rounded-full" style={{ background: t.gold }} />
                <span className="w-4 h-4 rounded-full" style={{ background: t.good }} />
              </div>
              <div className="text-xs text-text">{t.name}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="sys-panel p-5 mb-4">
        <div className="sys-label mb-1">◆ PREFERENCES</div>
        <ToggleRow
          label="Sound effects"
          on={settings.sound}
          onToggle={() => setSettings({ sound: !settings.sound })}
        />
        <ToggleRow
          label="Reduced motion"
          on={settings.reducedMotion}
          onToggle={() => setSettings({ reducedMotion: !settings.reducedMotion })}
          last
        />
      </div>

      <div className="sys-panel p-5">
        <div className="sys-label mb-3">◆ DATA</div>
        <p className="text-[11px] text-text-dim mb-4">
          Progress is saved automatically on this device. Export a backup or move your save to another device.
        </p>
        <div className="flex gap-2.5 flex-wrap">
          <button
            onClick={() => exportProgress(useAppStore.getState())}
            className="px-3.5 py-2 rounded-md border border-accent bg-accent/10 text-text text-[11px] font-semibold tracking-wide hover:bg-accent/20"
          >
            ⬇ EXPORT SAVE
          </button>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-3.5 py-2 rounded-md border border-line text-text-dim text-[11px] font-semibold tracking-wide hover:border-accent hover:text-text"
          >
            ⬆ IMPORT SAVE
          </button>
          <button
            onClick={handleReset}
            className="px-3.5 py-2 rounded-md border border-danger text-danger text-[11px] font-semibold tracking-wide hover:bg-danger/10"
          >
            RESET PROGRESS
          </button>
          <input ref={fileInputRef} type="file" accept="application/json" onChange={handleImport} className="hidden" />
        </div>
        {message && (
          <div className={`text-[11px] mt-2.5 h-3.5 ${message.error ? "text-danger" : "text-good"}`}>
            {message.text}
          </div>
        )}
      </div>
    </div>
  );
}

function ToggleRow({ label, on, onToggle, last }: { label: string; on: boolean; onToggle: () => void; last?: boolean }) {
  return (
    <div className={`flex justify-between items-center py-3.5 ${last ? "" : "border-b border-line"}`}>
      <span className="text-sm">{label}</span>
      <button
        onClick={onToggle}
        className={`w-[42px] h-6 rounded-full relative transition-colors shrink-0 ${on ? "bg-accent" : "bg-line"}`}
      >
        <span
          className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all ${on ? "left-5" : "left-0.5"}`}
        />
      </button>
    </div>
  );
}
