export type TimerPhase =
  | "idle"
  | "focusing"
  | "paused"
  | "stretch_needed"
  | "break";

export type StretchCategoryId = "neck" | "shoulder" | "waist";

export interface AppSettings {
  intervalMinutes: number;
  soundEnabled: boolean;
  darkMode: boolean;
  notificationsEnabled: boolean;
}

export interface DailyRecord {
  date: string;
  stretches: number;
  focusMinutes: number;
}

export interface AppStats {
  today: string;
  todayStretchCount: number;
  todayFocusSeconds: number;
  streak: number;
  lastStretchDate: string | null;
  dailyHistory: DailyRecord[];
}

export interface TimerSnapshot {
  phase: TimerPhase;
  remainingMs: number;
  totalMs: number;
  isRunning: boolean;
  endAt: number | null;
  sessionFocusSeconds: number;
  sessionStartAt?: number | null;
}

export interface StretchStep {
  /** public/stretches/{category}/*.png */
  image: string;
  title: string;
  description: string;
  durationSeconds: number;
}

export interface StretchRoutine {
  id: StretchCategoryId;
  title: string;
  subtitle: string;
  image: string;
  steps: StretchStep[];
}

/** 스트레칭 세션 진행 (새로고침 후 복구) */
export interface StretchProgress {
  routineIndex: number;
  stepIndex: number;
  remainingSec: number;
  isTimerRunning: boolean;
  /** 카테고리별 완료한 동작 수 (0~5) */
  completedByCategory: Record<StretchCategoryId, number>;
  updatedAt: string;
}
