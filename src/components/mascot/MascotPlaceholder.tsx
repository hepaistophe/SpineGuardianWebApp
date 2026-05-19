"use client";

import { MascotImage } from "@/components/mascot/MascotImage";
import type { TimerPhase } from "@/types";

interface MascotPlaceholderProps {
  phase?: TimerPhase;
  size?: "hero" | "compact";
}

const phaseMessage: Record<TimerPhase, string> = {
  idle: "오늘도 척추를 지켜요!",
  focusing: "집중 중…",
  paused: "잠깐 쉬어가요",
  stretch_needed: "스트레칭 할 시간!",
  break: "휴식 중",
};

/** Hero용 큰 마스코트 — 투명 PNG에 맞춰 배경 없이 표시 */
export function MascotPlaceholder({ phase = "idle", size = "hero" }: MascotPlaceholderProps) {
  const isHero = size === "hero";
  const animate =
    phase === "stretch_needed"
      ? "animate-wiggle"
      : phase === "focusing"
        ? "animate-float"
        : "";

  if (!isHero) {
    return (
      <figure className="mascot-placeholder flex flex-col items-center" data-slot="mascot-placeholder">
        <span className={`relative h-28 w-28 ${animate}`}>
          <MascotImage width={112} height={112} priority />
        </span>
      </figure>
    );
  }

  return (
    <figure
      className="mascot-placeholder relative flex min-h-[300px] w-full flex-col items-center justify-center md:min-h-[400px]"
      data-slot="mascot-placeholder"
    >
      <span
        className={`relative flex h-[280px] w-full max-w-sm items-end justify-center md:h-[360px] md:max-w-md ${animate}`}
      >
        <MascotImage
          width={360}
          height={360}
          className="h-full w-auto max-h-full object-contain object-bottom drop-shadow-[0_20px_40px_rgba(14,165,233,0.25)] dark:drop-shadow-[0_20px_40px_rgba(45,212,191,0.15)]"
          priority
        />
      </span>
      <figcaption className="mt-2 text-center text-sm font-medium text-sky-700 dark:text-sky-300">
        {phaseMessage[phase]}
      </figcaption>
    </figure>
  );
}
