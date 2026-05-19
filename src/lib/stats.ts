import { getTodayKey } from "@/lib/constants";
import { loadStats, saveStats } from "@/lib/storage";
import type { AppStats } from "@/types";

export function getStats(): AppStats {
  return loadStats();
}

export function addFocusSeconds(seconds: number): AppStats {
  const stats = loadStats();
  stats.todayFocusSeconds += seconds;
  saveStats(stats);
  return stats;
}

export function incrementStretchCount(): AppStats {
  const stats = loadStats();
  const today = getTodayKey();

  stats.todayStretchCount += 1;

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayKey = yesterday.toISOString().slice(0, 10);

  if (stats.lastStretchDate === today) {
    // same day, streak unchanged
  } else if (stats.lastStretchDate === yesterdayKey) {
    stats.streak += 1;
  } else if (!stats.lastStretchDate) {
    stats.streak = 1;
  } else {
    stats.streak = 1;
  }

  stats.lastStretchDate = today;
  saveStats(stats);
  return stats;
}

export function getChartData(stats: AppStats): DailyRecordWithToday[] {
  const today = getTodayKey();
  const todayEntry = {
    date: today,
    stretches: stats.todayStretchCount,
    focusMinutes: Math.floor(stats.todayFocusSeconds / 60),
    isToday: true,
  };

  const history = stats.dailyHistory.slice(-6);
  const filled: DailyRecordWithToday[] = history.map((d) => ({
    ...d,
    isToday: false,
  }));

  const withoutToday = filled.filter((d) => d.date !== today);
  return [...withoutToday, todayEntry].slice(-7);
}

export interface DailyRecordWithToday {
  date: string;
  stretches: number;
  focusMinutes: number;
  isToday?: boolean;
}
