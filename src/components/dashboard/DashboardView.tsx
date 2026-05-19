"use client";

import { useCallback, useState } from "react";
import { CircularTimer } from "@/components/dashboard/CircularTimer";
import { ControlButtons } from "@/components/dashboard/ControlButtons";
import { HomeHero } from "@/components/dashboard/HomeHero";
import { StretchAlertModal } from "@/components/dashboard/StretchAlertModal";
import { StatCard } from "@/components/stats/StatCard";
import { MiniBarChart } from "@/components/stats/MiniBarChart";
import { useApp } from "@/context/AppContext";
import { formatDuration } from "@/lib/constants";
import { getChartData } from "@/lib/stats";
import { useFocusTimer, playNotifySound } from "@/hooks/useFocusTimer";
import { useNotifications } from "@/hooks/useNotifications";

export function DashboardView() {
  const { settings, stats, hydrated, refreshStats } = useApp();
  const [showAlert, setShowAlert] = useState(false);
  const { notifyStretch } = useNotifications(settings.notificationsEnabled);

  const onStretchNeeded = useCallback(() => {
    setShowAlert(true);
    playNotifySound(settings.soundEnabled);
    notifyStretch();
    refreshStats();
  }, [settings.soundEnabled, notifyStretch, refreshStats]);

  const { timer, toggle, reset, snooze, progress } = useFocusTimer({
    settings,
    onStretchNeeded,
    onTick: () => refreshStats(),
  });

  const totalFocusSeconds =
    stats.todayFocusSeconds + (timer.phase === "focusing" ? timer.sessionFocusSeconds : 0);

  const chartData = hydrated ? getChartData(stats) : [];

  const timerLabel =
    timer.phase === "break"
      ? "휴식까지"
      : timer.phase === "stretch_needed"
        ? "알림!"
        : "집중까지";

  return (
    <>
      <HomeHero phase={timer.phase} isRunning={timer.isRunning} onStart={toggle} />

      <section className="mb-8 rounded-3xl border border-sky-100/80 bg-white/80 p-6 shadow-card backdrop-blur-sm dark:border-slate-700/60 dark:bg-slate-800/80">
        <h2 className="mb-4 text-center text-sm font-semibold text-slate-600 dark:text-slate-300">
          집중 타이머
        </h2>
        <CircularTimer
          progress={timer.phase === "stretch_needed" ? 1 : progress}
          remainingMs={timer.remainingMs}
          label={timerLabel}
        />
        <section className="mt-6">
          <ControlButtons
            phase={timer.phase}
            isRunning={timer.isRunning}
            onToggle={toggle}
            onReset={reset}
          />
        </section>
      </section>

      <section className="grid grid-cols-2 gap-3 md:grid-cols-3">
        <StatCard icon="⏱️" label="오늘 집중" value={formatDuration(totalFocusSeconds)} />
        <StatCard
          icon="🧘"
          label="오늘 스트레칭"
          value={`${stats.todayStretchCount}회`}
          accent="text-teal-600"
        />
        <StatCard
          icon="🔥"
          label="연속 성공"
          value={`${stats.streak}일`}
          accent="text-amber-600"
        />
      </section>

      <section className="mt-6">
        <MiniBarChart data={chartData} />
      </section>

      <StretchAlertModal
        open={showAlert || timer.phase === "stretch_needed"}
        onSnooze={() => {
          setShowAlert(false);
          snooze();
        }}
        onNow={() => setShowAlert(false)}
      />
    </>
  );
}
