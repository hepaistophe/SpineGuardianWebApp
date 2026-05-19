"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SNOOZE_MINUTES } from "@/lib/constants";
import { addFocusSeconds } from "@/lib/stats";
import { loadTimer, saveTimer } from "@/lib/storage";
import type { AppSettings, TimerPhase, TimerSnapshot } from "@/types";

function msFromMinutes(minutes: number): number {
  return minutes * 60 * 1000;
}

function computeRemaining(snapshot: TimerSnapshot): number {
  if (!snapshot.isRunning || !snapshot.endAt) {
    return snapshot.remainingMs;
  }
  return Math.max(0, snapshot.endAt - Date.now());
}

interface UseFocusTimerOptions {
  settings: AppSettings;
  onStretchNeeded: () => void;
  onTick?: (snapshot: TimerSnapshot) => void;
}

export function useFocusTimer({
  settings,
  onStretchNeeded,
  onTick,
}: UseFocusTimerOptions) {
  const [timer, setTimer] = useState<TimerSnapshot>(() => {
    const saved = loadTimer();
    const remaining = computeRemaining(saved);
    return { ...saved, remainingMs: remaining };
  });

  const lastTickRef = useRef<number>(Date.now());
  const stretchFiredRef = useRef(false);

  const persist = useCallback((next: TimerSnapshot) => {
    saveTimer(next);
    setTimer(next);
    onTick?.(next);
  }, [onTick]);

  const start = useCallback(() => {
    stretchFiredRef.current = false;
    const total = msFromMinutes(settings.intervalMinutes);
    const next: TimerSnapshot = {
      phase: "focusing",
      remainingMs: total,
      totalMs: total,
      isRunning: true,
      endAt: Date.now() + total,
      sessionFocusSeconds: 0,
    };
    lastTickRef.current = Date.now();
    persist(next);
  }, [persist, settings.intervalMinutes]);

  const pause = useCallback(() => {
    const remaining = computeRemaining(timer);
    persist({
      ...timer,
      phase: "paused",
      remainingMs: remaining,
      isRunning: false,
      endAt: null,
    });
  }, [persist, timer]);

  const resume = useCallback(() => {
    persist({
      ...timer,
      phase: timer.phase === "paused" ? "focusing" : timer.phase,
      isRunning: true,
      endAt: Date.now() + timer.remainingMs,
    });
    lastTickRef.current = Date.now();
  }, [persist, timer]);

  const reset = useCallback(() => {
    stretchFiredRef.current = false;
    const total = msFromMinutes(settings.intervalMinutes);
    const next: TimerSnapshot = {
      phase: "idle",
      remainingMs: total,
      totalMs: total,
      isRunning: false,
      endAt: null,
      sessionFocusSeconds: 0,
    };
    persist(next);
  }, [persist, settings.intervalMinutes]);

  const snooze = useCallback(() => {
    stretchFiredRef.current = false;
    const total = msFromMinutes(SNOOZE_MINUTES);
    const next: TimerSnapshot = {
      phase: "break",
      remainingMs: total,
      totalMs: total,
      isRunning: true,
      endAt: Date.now() + total,
      sessionFocusSeconds: timer.sessionFocusSeconds,
    };
    lastTickRef.current = Date.now();
    persist(next);
  }, [persist, timer.sessionFocusSeconds]);

  const dismissStretch = useCallback(() => {
    stretchFiredRef.current = false;
    const total = msFromMinutes(settings.intervalMinutes);
    const next: TimerSnapshot = {
      phase: "focusing",
      remainingMs: total,
      totalMs: total,
      isRunning: true,
      endAt: Date.now() + total,
      sessionFocusSeconds: timer.sessionFocusSeconds,
    };
    lastTickRef.current = Date.now();
    persist(next);
  }, [persist, settings.intervalMinutes, timer.sessionFocusSeconds]);

  // Tick loop
  useEffect(() => {
    if (!timer.isRunning) return;

    const id = window.setInterval(() => {
      const now = Date.now();
      const deltaSec = Math.floor((now - lastTickRef.current) / 1000);
      lastTickRef.current = now;

      setTimer((prev) => {
        const remaining = prev.endAt
          ? Math.max(0, prev.endAt - now)
          : prev.remainingMs;

        let sessionFocus = prev.sessionFocusSeconds;
        if (prev.phase === "focusing" && deltaSec > 0) {
          sessionFocus += deltaSec;
          addFocusSeconds(deltaSec);
        }

        const next: TimerSnapshot = {
          ...prev,
          remainingMs: remaining,
          sessionFocusSeconds: sessionFocus,
        };

        if (remaining <= 0) {
          if (prev.phase === "focusing") {
            saveTimer({ ...next, phase: "stretch_needed", isRunning: false, endAt: null });
            if (!stretchFiredRef.current) {
              stretchFiredRef.current = true;
              queueMicrotask(() => onStretchNeeded());
            }
            return {
              ...next,
              phase: "stretch_needed" as TimerPhase,
              isRunning: false,
              endAt: null,
              remainingMs: 0,
            };
          }

          if (prev.phase === "break") {
            saveTimer({ ...next, phase: "stretch_needed", isRunning: false, endAt: null });
            if (!stretchFiredRef.current) {
              stretchFiredRef.current = true;
              queueMicrotask(() => onStretchNeeded());
            }
            return {
              ...next,
              phase: "stretch_needed" as TimerPhase,
              isRunning: false,
              endAt: null,
              remainingMs: 0,
            };
          }
        }

        saveTimer(next);
        onTick?.(next);
        return next;
      });
    }, 1000);

    return () => clearInterval(id);
  }, [timer.isRunning, timer.phase, onStretchNeeded, onTick]);

  // Visibility drift correction
  useEffect(() => {
    const onVisibility = () => {
      if (document.visibilityState !== "visible" || !timer.isRunning) return;
      const remaining = computeRemaining(timer);
      setTimer((prev) => {
        const next = { ...prev, remainingMs: remaining };
        saveTimer(next);
        return next;
      });
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [timer]);

  // Sync interval when settings change (next cycle)
  useEffect(() => {
    if (timer.phase === "idle") {
      const total = msFromMinutes(settings.intervalMinutes);
      setTimer((prev) => {
        const next = { ...prev, remainingMs: total, totalMs: total };
        saveTimer(next);
        return next;
      });
    }
  }, [settings.intervalMinutes, timer.phase]);

  const toggle = useCallback(() => {
    if (timer.phase === "idle") {
      start();
      return;
    }
    if (timer.phase === "stretch_needed") return;
    if (timer.isRunning) {
      pause();
    } else if (timer.phase === "paused" || timer.phase === "focusing" || timer.phase === "break") {
      resume();
    }
  }, [pause, resume, start, timer]);

  return {
    timer,
    start,
    pause,
    resume,
    reset,
    snooze,
    dismissStretch,
    toggle,
    progress:
      timer.totalMs > 0
        ? 1 - timer.remainingMs / timer.totalMs
        : 0,
  };
}

export function playNotifySound(enabled: boolean) {
  if (!enabled || typeof window === "undefined") return;
  try {
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.value = 880;
    gain.gain.value = 0.15;
    osc.start();
    osc.stop(ctx.currentTime + 0.2);
    setTimeout(() => void ctx.close(), 300);
  } catch {
    // ignore
  }
}
