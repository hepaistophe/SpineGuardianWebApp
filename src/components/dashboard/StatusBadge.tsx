import type { TimerPhase } from "@/types";

const config: Record<
  TimerPhase,
  { label: string; className: string }
> = {
  idle: {
    label: "대기 중",
    className: "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300",
  },
  focusing: {
    label: "집중 중",
    className: "bg-sky-100 text-sky-700 dark:bg-sky-900/50 dark:text-sky-300",
  },
  paused: {
    label: "일시정지",
    className: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
  },
  stretch_needed: {
    label: "스트레칭 필요",
    className: "bg-teal-100 text-teal-800 dark:bg-teal-900/50 dark:text-teal-300",
  },
  break: {
    label: "휴식 시간",
    className: "bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300",
  },
};

export function StatusBadge({ phase }: { phase: TimerPhase }) {
  const { label, className } = config[phase];
  return (
    <span
      className={`inline-flex items-center rounded-full px-4 py-1.5 text-sm font-semibold ${className}`}
    >
      <span className="mr-2 h-2 w-2 rounded-full bg-current opacity-70" />
      {label}
    </span>
  );
}
