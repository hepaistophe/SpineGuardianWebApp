import type { AppSettings, AppStats, StretchProgress, TimerSnapshot } from "@/types";

export const STORAGE_KEYS = {
  settings: "spineguardian_settings",
  stats: "spineguardian_stats",
  timer: "spineguardian_timer",
  progress: "spineguardian_progress",
} as const;

export const SNOOZE_MINUTES = 10;
export const STRETCH_STEP_SECONDS = 15;
export const STEPS_PER_CATEGORY = 5;

export const INTERVAL_OPTIONS = [15, 25, 30, 45, 60] as const;

export const DEFAULT_SETTINGS: AppSettings = {
  intervalMinutes: 25,
  soundEnabled: true,
  darkMode: false,
  notificationsEnabled: false,
};

export const DEFAULT_STATS: AppStats = {
  today: "",
  todayStretchCount: 0,
  todayFocusSeconds: 0,
  streak: 0,
  lastStretchDate: null,
  dailyHistory: [],
};

export const DEFAULT_TIMER: TimerSnapshot = {
  phase: "idle",
  remainingMs: 25 * 60 * 1000,
  totalMs: 25 * 60 * 1000,
  isRunning: false,
  endAt: null,
  sessionFocusSeconds: 0,
};

export const DEFAULT_PROGRESS: StretchProgress = {
  routineIndex: 0,
  stepIndex: 0,
  remainingSec: STRETCH_STEP_SECONDS,
  isTimerRunning: false,
  completedByCategory: { neck: 0, shoulder: 0, waist: 0 },
  updatedAt: "",
};

export function getTodayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

export function formatDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) {
    return `${h}시간 ${m}분`;
  }
  if (m > 0) {
    return `${m}분 ${s}초`;
  }
  return `${s}초`;
}

export function formatTimerDisplay(ms: number): string {
  const totalSeconds = Math.ceil(ms / 1000);
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}
