"use client";

import { MascotImage } from "@/components/mascot/MascotImage";
import type { TimerPhase } from "@/types";

interface MascotSlotProps {
  phase: TimerPhase;
}

const phaseMessage: Record<TimerPhase, string> = {
  idle: "오늘도 척추를 지켜요!",
  focusing: "집중 중… 화이팅!",
  paused: "잠깐 쉬어가요",
  stretch_needed: "스트레칭 할 시간!",
  break: "휴식 중이에요",
};

export function MascotSlot({ phase }: MascotSlotProps) {
  const animate =
    phase === "stretch_needed"
      ? "animate-wiggle"
      : phase === "focusing"
        ? "animate-float"
        : "";

  return (
    <figure className="flex flex-col items-center gap-2 py-2">
      <span className={`relative h-28 w-28 ${animate}`}>
        <MascotImage width={112} height={112} priority />
      </span>
      <figcaption className="text-sm font-medium text-sky-700 dark:text-sky-300">
        {phaseMessage[phase]}
      </figcaption>
    </figure>
  );
}
