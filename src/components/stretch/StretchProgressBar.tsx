"use client";

interface StretchProgressBarProps {
  label: string;
  current: number;
  total: number;
  subLabel?: string;
  variant?: "category" | "overall";
}

export function StretchProgressBar({
  label,
  current,
  total,
  subLabel,
  variant = "category",
}: StretchProgressBarProps) {
  const percent = total > 0 ? Math.min(100, Math.round((current / total) * 100)) : 0;
  const barClass =
    variant === "overall"
      ? "bg-gradient-to-r from-sky-500 to-teal-400"
      : "bg-gradient-to-r from-teal-400 to-sky-400";

  return (
    <section className="space-y-2">
      <p className="flex items-end justify-between gap-2">
        <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{label}</span>
        <span className="text-xs font-semibold text-sky-600 dark:text-sky-400">
          {current}/{total} ({percent}%)
        </span>
      </p>
      <p
        className="h-3 overflow-hidden rounded-full bg-sky-100 dark:bg-slate-700"
        role="progressbar"
        aria-valuenow={current}
        aria-valuemin={0}
        aria-valuemax={total}
      >
        <span
          className={`block h-full rounded-full transition-all duration-500 ease-out ${barClass}`}
          style={{ width: `${percent}%` }}
        />
      </p>
      {subLabel ? (
        <p className="text-xs text-slate-500 dark:text-slate-400">{subLabel}</p>
      ) : null}
    </section>
  );
}
