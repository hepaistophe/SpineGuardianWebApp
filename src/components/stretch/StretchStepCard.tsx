"use client";

import Image from "next/image";
import { formatTimerDisplay } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type { StretchRoutine, StretchStep } from "@/types";

interface StretchStepCardProps {
  routine: StretchRoutine;
  step: StretchStep;
  stepIndex: number;
  totalSteps: number;
  remainingSec: number;
  running: boolean;
  onToggleTimer: () => void;
  onPrev: () => void;
  onNext: () => void;
  canPrev: boolean;
  isLastStep: boolean;
}

export function StretchStepCard({
  routine,
  step,
  stepIndex,
  totalSteps,
  remainingSec,
  running,
  onToggleTimer,
  onPrev,
  onNext,
  canPrev,
  isLastStep,
}: StretchStepCardProps) {
  const stepProgress = 1 - remainingSec / step.durationSeconds;
  const imageKey = `${routine.id}-${stepIndex}-${step.image}`;

  return (
    <Card hover={false} className="overflow-hidden">
      <figure
        key={imageKey}
        className="relative mx-auto mb-4 h-52 w-full max-w-sm animate-fade-in sm:h-56"
      >
        <Image
          src={step.image}
          alt={step.title}
          fill
          sizes="(max-width: 640px) 100vw, 384px"
          className="object-contain transition-opacity duration-300"
          priority={stepIndex === 0}
        />
      </figure>

      <h2 className="text-lg font-bold text-slate-800 dark:text-white">{routine.title}</h2>
      <p className="text-sm text-slate-500 dark:text-slate-400">{routine.subtitle}</p>

      <article className="mt-4 rounded-2xl bg-sky-50 p-4 transition-colors duration-300 dark:bg-slate-700/50">
        <p className="text-xs font-medium text-sky-600 dark:text-sky-300">
          동작 {stepIndex + 1} / {totalSteps}
        </p>
        <h3 className="mt-1 text-lg font-semibold text-slate-800 dark:text-white">{step.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {step.description}
        </p>
      </article>

      <section className="mt-6">
        <p className="mb-2 text-center text-xs text-slate-500">이 동작 진행률</p>
        <div className="h-2 overflow-hidden rounded-full bg-sky-100 dark:bg-slate-700">
          <span
            className="block h-full rounded-full bg-sky-500 transition-all duration-300"
            style={{ width: `${Math.min(100, stepProgress * 100)}%` }}
          />
        </div>
      </section>

      <p className="mt-6 text-center text-4xl font-bold tabular-nums text-sky-600 dark:text-sky-300">
        {formatTimerDisplay(remainingSec * 1000)}
      </p>

      <p className="mt-4 flex justify-center">
        <Button variant={running ? "secondary" : "primary"} onClick={onToggleTimer}>
          {running ? "일시정지" : "시작"}
        </Button>
      </p>

      <p className="mt-6 flex gap-3">
        <Button variant="ghost" className="flex-1" onClick={onPrev} disabled={!canPrev}>
          이전
        </Button>
        <Button className="flex-1" onClick={onNext}>
          {isLastStep ? "완료" : "다음"}
        </Button>
      </p>
    </Card>
  );
}
