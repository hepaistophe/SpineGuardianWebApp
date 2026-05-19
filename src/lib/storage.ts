import {
  DEFAULT_PROGRESS,
  DEFAULT_SETTINGS,
  DEFAULT_STATS,
  DEFAULT_TIMER,
  STORAGE_KEYS,
  STRETCH_STEP_SECONDS,
  getTodayKey,
} from "@/lib/constants";
import {
  clearStorageData,
  getStorageData,
  setStorageData,
} from "@/lib/storage-utils";
import type { AppSettings, AppStats, StretchProgress, TimerSnapshot } from "@/types";

export { clearStorageData, getStorageData, setStorageData } from "@/lib/storage-utils";
export { STORAGE_KEYS } from "@/lib/constants";

function rolloverStats(stats: AppStats): AppStats {
  const today = getTodayKey();
  if (!stats.today || stats.today === today) {
    return { ...stats, today };
  }

  const yesterday = stats.today;
  const history = [...stats.dailyHistory];
  const entry = {
    date: yesterday,
    stretches: stats.todayStretchCount,
    focusMinutes: Math.floor(stats.todayFocusSeconds / 60),
  };

  const existing = history.find((d) => d.date === yesterday);
  if (existing) {
    Object.assign(existing, entry);
  } else {
    history.push(entry);
  }

  const trimmed = history.filter((d) => d.date !== today).slice(-6);

  return {
    today,
    todayStretchCount: 0,
    todayFocusSeconds: 0,
    streak: stats.streak,
    lastStretchDate: stats.lastStretchDate,
    dailyHistory: trimmed,
  };
}

export function loadSettings(): AppSettings {
  return getStorageData(STORAGE_KEYS.settings, DEFAULT_SETTINGS);
}

export function saveSettings(settings: AppSettings): void {
  setStorageData(STORAGE_KEYS.settings, settings);
}

export function loadStats(): AppStats {
  const stats = getStorageData(STORAGE_KEYS.stats, DEFAULT_STATS);
  return rolloverStats(stats);
}

export function saveStats(stats: AppStats): void {
  setStorageData(STORAGE_KEYS.stats, rolloverStats(stats));
}

export function loadTimer(): TimerSnapshot {
  return getStorageData(STORAGE_KEYS.timer, DEFAULT_TIMER);
}

export function saveTimer(timer: TimerSnapshot): void {
  setStorageData(STORAGE_KEYS.timer, timer);
}

export function clearTimer(): void {
  clearStorageData(STORAGE_KEYS.timer);
}

export function loadProgress(): StretchProgress {
  const data = getStorageData(STORAGE_KEYS.progress, DEFAULT_PROGRESS);
  return {
    ...DEFAULT_PROGRESS,
    ...data,
    completedByCategory: {
      ...DEFAULT_PROGRESS.completedByCategory,
      ...data.completedByCategory,
    },
    remainingSec: data.remainingSec > 0 ? data.remainingSec : STRETCH_STEP_SECONDS,
  };
}

export function saveProgress(progress: StretchProgress): void {
  setStorageData(STORAGE_KEYS.progress, {
    ...progress,
    updatedAt: new Date().toISOString(),
  });
}

export function clearProgress(): void {
  clearStorageData(STORAGE_KEYS.progress);
}

export function clearAllAppData(): void {
  clearStorageData();
}
