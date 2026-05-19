"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useTheme } from "next-themes";
import { DEFAULT_SETTINGS } from "@/lib/constants";
import { clearProgress, loadSettings, loadStats, saveSettings, saveTimer } from "@/lib/storage";
import { getStats, incrementStretchCount } from "@/lib/stats";
import type { AppSettings, AppStats } from "@/types";
import { useHydrated } from "@/hooks/useHydrated";

interface AppContextValue {
  settings: AppSettings;
  stats: AppStats;
  hydrated: boolean;
  updateSettings: (patch: Partial<AppSettings>) => void;
  refreshStats: () => void;
  completeStretch: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const hydrated = useHydrated();
  const { setTheme } = useTheme();
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [stats, setStats] = useState<AppStats>(() => loadStats());

  useEffect(() => {
    if (!hydrated) return;
    const loaded = loadSettings();
    setSettings(loaded);
    setStats(loadStats());
    setTheme(loaded.darkMode ? "dark" : "light");
  }, [hydrated, setTheme]);

  const updateSettings = useCallback(
    (patch: Partial<AppSettings>) => {
      setSettings((prev) => {
        const next = { ...prev, ...patch };
        saveSettings(next);
        if ("darkMode" in patch) {
          setTheme(next.darkMode ? "dark" : "light");
        }
        return next;
      });
    },
    [setTheme],
  );

  const refreshStats = useCallback(() => {
    setStats(getStats());
  }, []);

  const completeStretch = useCallback(() => {
    setStats(incrementStretchCount());
    clearProgress();
    const current = loadSettings();
    const totalMs = current.intervalMinutes * 60 * 1000;
    saveTimer({
      phase: "idle",
      remainingMs: totalMs,
      totalMs,
      isRunning: false,
      endAt: null,
      sessionFocusSeconds: 0,
    });
  }, []);

  const value = useMemo(
    () => ({
      settings,
      stats,
      hydrated,
      updateSettings,
      refreshStats,
      completeStretch,
    }),
    [settings, stats, hydrated, updateSettings, refreshStats, completeStretch],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
