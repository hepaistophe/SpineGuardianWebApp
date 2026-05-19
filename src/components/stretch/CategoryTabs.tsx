"use client";

import type { StretchRoutine } from "@/types";

interface CategoryTabsProps {
  routines: StretchRoutine[];
  activeIndex: number;
  completedByCategory: Record<string, number>;
  onSelect: (index: number) => void;
}

export function CategoryTabs({
  routines,
  activeIndex,
  completedByCategory,
  onSelect,
}: CategoryTabsProps) {
  return (
    <section className="flex gap-2 overflow-x-auto pb-2">
      {routines.map((r, i) => {
        const done = completedByCategory[r.id] ?? 0;
        const isActive = i === activeIndex;
        return (
          <button
            key={r.id}
            type="button"
            onClick={() => onSelect(i)}
            className={`shrink-0 rounded-2xl px-4 py-2 text-sm font-medium transition-all duration-300 ${
              isActive
                ? "bg-sky-500 text-white shadow-lg scale-105"
                : "bg-white text-slate-600 hover:bg-sky-50 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            }`}
          >
            {r.title}
            {done > 0 ? (
              <span className="ml-1.5 text-xs opacity-80">({done}/5)</span>
            ) : null}
          </button>
        );
      })}
    </section>
  );
}
