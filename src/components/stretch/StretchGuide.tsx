"use client";

import { useCallback, useEffect, useState } from "react";
import { STRETCH_ROUTINES, TOTAL_STRETCH_STEPS } from "@/data/stretches";
import { STEPS_PER_CATEGORY, STRETCH_STEP_SECONDS } from "@/lib/constants";
import { loadProgress, saveProgress } from "@/lib/storage";
import { useApp } from "@/context/AppContext";
import { useHydrated } from "@/hooks/useHydrated";
import { CategoryTabs } from "@/components/stretch/CategoryTabs";
import { StretchProgressBar } from "@/components/stretch/StretchProgressBar";
import { StretchStepCard } from "@/components/stretch/StretchStepCard";
import { StretchComplete } from "@/components/stretch/StretchComplete";
import type { StretchCategoryId, StretchProgress } from "@/types";

export function StretchGuide() {
  const hydrated = useHydrated();
  const { completeStretch } = useApp();

  const [routineIndex, setRoutineIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [remainingSec, setRemainingSec] = useState(STRETCH_STEP_SECONDS);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const [completedByCategory, setCompletedByCategory] = useState<
    StretchProgress["completedByCategory"]
  >({ neck: 0, shoulder: 0, waist: 0 });
  const [progressReady, setProgressReady] = useState(false);

  const routine = STRETCH_ROUTINES[routineIndex];
  const step = routine.steps[stepIndex];
  const isLastStep = stepIndex === routine.steps.length - 1;
  const isLastRoutine = routineIndex === STRETCH_ROUTINES.length - 1;

  useEffect(() => {
    if (!hydrated) return;
    const saved = loadProgress();
    setRoutineIndex(saved.routineIndex);
    setStepIndex(saved.stepIndex);
    setRemainingSec(saved.remainingSec);
    setRunning(saved.isTimerRunning);
    setCompletedByCategory(saved.completedByCategory);
    setProgressReady(true);
  }, [hydrated]);

  const persist = useCallback(
    (
      patch: Partial<{
        routineIndex: number;
        stepIndex: number;
        remainingSec: number;
        isTimerRunning: boolean;
        completedByCategory: StretchProgress["completedByCategory"];
      }>,
    ) => {
      if (!hydrated) return;
      const next = {
        routineIndex: patch.routineIndex ?? routineIndex,
        stepIndex: patch.stepIndex ?? stepIndex,
        remainingSec: patch.remainingSec ?? remainingSec,
        isTimerRunning: patch.isTimerRunning ?? running,
        completedByCategory: patch.completedByCategory ?? completedByCategory,
        updatedAt: new Date().toISOString(),
      };
      saveProgress(next);
    },
    [hydrated, routineIndex, stepIndex, remainingSec, running, completedByCategory],
  );

  useEffect(() => {
    if (!progressReady) return;
    persist({});
  }, [routineIndex, stepIndex, remainingSec, running, completedByCategory, progressReady, persist]);

  useEffect(() => {
    setRemainingSec(step.durationSeconds);
    setRunning(false);
  }, [routineIndex, stepIndex, step.durationSeconds]);

  useEffect(() => {
    if (!running || remainingSec <= 0) return;
    const id = setInterval(() => {
      setRemainingSec((s) => (s <= 1 ? 0 : s - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [running, remainingSec]);

  useEffect(() => {
    if (running && remainingSec === 0) {
      setRunning(false);
    }
  }, [remainingSec, running]);

  const overallCurrent = routineIndex * STEPS_PER_CATEGORY + stepIndex + 1;

  const markCategoryProgress = useCallback(
    (id: StretchCategoryId, count: number) => {
      setCompletedByCategory((prev) => {
        const next = { ...prev, [id]: Math.min(STEPS_PER_CATEGORY, Math.max(prev[id], count)) };
        return next;
      });
    },
    [],
  );

  const goNext = useCallback(() => {
    markCategoryProgress(routine.id, stepIndex + 1);

    if (stepIndex < routine.steps.length - 1) {
      setStepIndex((i) => i + 1);
      return;
    }

    markCategoryProgress(routine.id, STEPS_PER_CATEGORY);

    if (routineIndex < STRETCH_ROUTINES.length - 1) {
      setRoutineIndex((i) => i + 1);
      setStepIndex(0);
      return;
    }

    completeStretch();
    setDone(true);
  }, [stepIndex, routineIndex, routine, markCategoryProgress, completeStretch]);

  const goPrev = () => {
    if (stepIndex > 0) {
      setStepIndex((i) => i - 1);
      return;
    }
    if (routineIndex > 0) {
      const prevRoutine = STRETCH_ROUTINES[routineIndex - 1];
      setRoutineIndex((i) => i - 1);
      setStepIndex(prevRoutine.steps.length - 1);
    }
  };

  const selectCategory = (index: number) => {
    setRoutineIndex(index);
    const id = STRETCH_ROUTINES[index].id;
    const resume = completedByCategory[id];
    setStepIndex(resume >= STEPS_PER_CATEGORY ? 0 : Math.min(resume, STEPS_PER_CATEGORY - 1));
    setRunning(false);
  };

  if (done) {
    return <StretchComplete />;
  }

  const categoryDone = completedByCategory[routine.id] ?? 0;
  const categoryDisplay = Math.max(categoryDone, stepIndex + 1);

  return (
    <section className="space-y-5">
      <CategoryTabs
        routines={STRETCH_ROUTINES}
        activeIndex={routineIndex}
        completedByCategory={completedByCategory}
        onSelect={selectCategory}
      />

      <section className="space-y-3 rounded-3xl border border-sky-100/80 bg-white/60 p-4 dark:border-slate-700 dark:bg-slate-800/60">
        <StretchProgressBar
          label={`${routine.title} 완료율`}
          current={categoryDisplay}
          total={STEPS_PER_CATEGORY}
          subLabel="현재 카테고리 진행"
          variant="category"
        />
        <StretchProgressBar
          label="전체 진행률"
          current={overallCurrent}
          total={TOTAL_STRETCH_STEPS}
          subLabel="목 · 어깨 · 허리 전체"
          variant="overall"
        />
      </section>

      <section className="transition-all duration-300 ease-in-out">
        <StretchStepCard
          routine={routine}
          step={step}
          stepIndex={stepIndex}
          totalSteps={routine.steps.length}
          remainingSec={remainingSec}
          running={running}
          onToggleTimer={() => setRunning((r) => !r)}
          onPrev={goPrev}
          onNext={goNext}
          canPrev={routineIndex > 0 || stepIndex > 0}
          isLastStep={isLastStep && isLastRoutine}
        />
      </section>
    </section>
  );
}
