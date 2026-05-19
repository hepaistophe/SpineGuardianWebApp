"use client";

import { Card } from "@/components/ui/Card";
import type { DailyRecordWithToday } from "@/lib/stats";

interface MiniBarChartProps {
  data: DailyRecordWithToday[];
  title?: string;
}

function formatDay(date: string): string {
  const d = new Date(date + "T12:00:00");
  return `${d.getMonth() + 1}/${d.getDate()}`;
}

export function MiniBarChart({ data, title = "최근 7일 스트레칭" }: MiniBarChartProps) {
  const max = Math.max(1, ...data.map((d) => d.stretches));

  return (
    <Card>
      <h3 className="mb-4 text-sm font-semibold text-slate-700 dark:text-slate-200">
        {title}
      </h3>
      <section className="flex h-32 items-end justify-between gap-2">
        {data.length === 0 ? (
          <p className="w-full text-center text-sm text-slate-400">아직 기록이 없어요</p>
        ) : (
          data.map((day) => (
            <section key={day.date} className="flex flex-1 flex-col items-center gap-1">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                {day.stretches}
              </span>
              <span
                className={`w-full max-w-[2rem] rounded-t-xl transition-all ${
                  day.isToday
                    ? "bg-gradient-to-t from-sky-500 to-teal-400"
                    : "bg-sky-200 dark:bg-sky-800"
                }`}
                style={{ height: `${Math.max(8, (day.stretches / max) * 100)}%` }}
              />
              <span className="text-[10px] text-slate-400">{formatDay(day.date)}</span>
            </section>
          ))
        )}
      </section>
    </Card>
  );
}
