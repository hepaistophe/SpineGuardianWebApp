"use client";

import { Button } from "@/components/ui/Button";
import type { TimerPhase } from "@/types";

interface ControlButtonsProps {
  phase: TimerPhase;
  isRunning: boolean;
  onToggle: () => void;
  onReset: () => void;
}

export function ControlButtons({
  phase,
  isRunning,
  onToggle,
  onReset,
}: ControlButtonsProps) {
  const isIdle = phase === "idle";
  const isStretch = phase === "stretch_needed";

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button
        size="lg"
        onClick={onToggle}
        disabled={isStretch}
        className="min-w-[140px]"
      >
        {isIdle ? "▶ 시작" : isRunning ? "⏸ 일시정지" : "▶ 재개"}
      </Button>
      {!isIdle && (
        <Button variant="secondary" size="md" onClick={onReset}>
          초기화
        </Button>
      )}
    </div>
  );
}
