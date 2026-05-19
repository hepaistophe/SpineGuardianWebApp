"use client";

import Link from "next/link";
import { MascotPlaceholder } from "@/components/mascot/MascotPlaceholder";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { Button } from "@/components/ui/Button";
import type { TimerPhase } from "@/types";

interface HomeHeroProps {
  phase: TimerPhase;
  isRunning: boolean;
  onStart: () => void;
}

export function HomeHero({ phase, isRunning, onStart }: HomeHeroProps) {
  const isIdle = phase === "idle";

  return (
    <section className="mb-8 grid gap-6 md:grid-cols-2 md:items-center md:gap-8">
      <article className="order-2 space-y-5 md:order-1">
        <header>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-800 dark:text-white md:text-4xl">
            SpineGuardian
          </h1>
          <p className="mt-2 text-base leading-relaxed text-slate-600 dark:text-slate-300 md:text-lg">
            장시간 앉아 있는 당신의 척추를 지켜요.
            <br />
            알림에 맞춰 가볍게 스트레칭하고, 집중과 휴식의 리듬을 찾아보세요.
          </p>
        </header>

        <p>
          <StatusBadge phase={phase} />
        </p>

        <p className="flex flex-wrap gap-3">
          <Button size="lg" onClick={onStart}>
            {isIdle ? "▶ 집중 시작" : isRunning ? "⏸ 일시정지" : "▶ 재개"}
          </Button>
          <Link href="/stretch">
            <Button variant="secondary" size="lg">
              🧘 스트레칭 하기
            </Button>
          </Link>
        </p>
      </article>

      <aside className="order-1 md:order-2">
        <MascotPlaceholder phase={phase} size="hero" />
      </aside>
    </section>
  );
}
