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

  const stretchFiredRef = useRef(false);

  // Refs for callbacks and timer state to prevent unnecessary interval restarts and side-effect issues
  const onTickRef = useRef(onTick);
  const onStretchNeededRef = useRef(onStretchNeeded);
  const timerRef = useRef(timer);

  // Synchronize refs on every render
  useEffect(() => {
    onTickRef.current = onTick;
    onStretchNeededRef.current = onStretchNeeded;
  }, [onTick, onStretchNeeded]);

  useEffect(() => {
    timerRef.current = timer;
  }, [timer]);

  const persist = useCallback((next: TimerSnapshot) => {
    saveTimer(next);
    setTimer(next);
    onTickRef.current?.(next);
  }, []);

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
      sessionStartAt: Date.now(),
    };
    persist(next);
  }, [persist, settings.intervalMinutes]);

  const pause = useCallback(() => {
    const currentTimer = timerRef.current;
    const remaining = computeRemaining(currentTimer);

    if (currentTimer.phase === "focusing" && currentTimer.sessionFocusSeconds > 0) {
      addFocusSeconds(currentTimer.sessionFocusSeconds);
    }

    persist({
      ...currentTimer,
      phase: "paused",
      remainingMs: remaining,
      isRunning: false,
      endAt: null,
      sessionFocusSeconds: 0,
      sessionStartAt: null,
    });
  }, [persist]);

  const resume = useCallback(() => {
    const currentTimer = timerRef.current;
    const remaining = computeRemaining(currentTimer);
    persist({
      ...currentTimer,
      phase: currentTimer.phase === "paused" ? "focusing" : currentTimer.phase,
      isRunning: true,
      endAt: Date.now() + remaining,
      totalMs: currentTimer.totalMs, // Retain original totalMs to preserve Circular UI progress
      remainingMs: remaining,
      sessionFocusSeconds: 0,
      sessionStartAt: Date.now(), // Reset stopwatch sub-session start point
    });
  }, [persist]);

  const reset = useCallback(() => {
    stretchFiredRef.current = false;
    const currentTimer = timerRef.current;

    if (currentTimer.phase === "focusing" && currentTimer.sessionFocusSeconds > 0) {
      addFocusSeconds(currentTimer.sessionFocusSeconds);
    }

    const total = msFromMinutes(settings.intervalMinutes);
    const next: TimerSnapshot = {
      phase: "idle",
      remainingMs: total,
      totalMs: total,
      isRunning: false,
      endAt: null,
      sessionFocusSeconds: 0,
      sessionStartAt: null,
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
      sessionFocusSeconds: 0,
      sessionStartAt: null,
    };
    persist(next);
  }, [persist]);

  const dismissStretch = useCallback(() => {
    stretchFiredRef.current = false;
    const total = msFromMinutes(settings.intervalMinutes);
    const next: TimerSnapshot = {
      phase: "focusing",
      remainingMs: total,
      totalMs: total,
      isRunning: true,
      endAt: Date.now() + total,
      sessionFocusSeconds: 0,
      sessionStartAt: Date.now(),
    };
    persist(next);
  }, [persist, settings.intervalMinutes]);

  // Tick loop
  useEffect(() => {
    if (!timer.isRunning) return;

    const id = window.setInterval(() => {
      const now = Date.now();
      const currentTimer = timerRef.current;
      
      const remaining = currentTimer.endAt
        ? Math.max(0, currentTimer.endAt - now)
        : currentTimer.remainingMs;

      let sessionFocus = currentTimer.sessionFocusSeconds;
      if (currentTimer.phase === "focusing" && currentTimer.sessionStartAt) {
        // Calculate absolute elapsed focus seconds in this sub-session
        const elapsedMs = Math.max(0, now - currentTimer.sessionStartAt);
        sessionFocus = Math.floor(elapsedMs / 1000);
      }

      let next: TimerSnapshot = {
        ...currentTimer,
        remainingMs: remaining,
        sessionFocusSeconds: sessionFocus,
      };

      if (remaining <= 0) {
        if (currentTimer.phase === "focusing") {
          if (sessionFocus > 0) {
            addFocusSeconds(sessionFocus);
          }
          next = {
            ...next,
            phase: "stretch_needed" as TimerPhase,
            isRunning: false,
            endAt: null,
            remainingMs: 0,
            sessionFocusSeconds: 0,
            sessionStartAt: null,
          };
          saveTimer(next);
          setTimer(next);
          onTickRef.current?.(next); // Sync stats

          if (!stretchFiredRef.current) {
            stretchFiredRef.current = true;
            queueMicrotask(() => {
              onStretchNeededRef.current?.();
            });
          }
          return;
        }

        if (currentTimer.phase === "break") {
          next = {
            ...next,
            phase: "stretch_needed" as TimerPhase,
            isRunning: false,
            endAt: null,
            remainingMs: 0,
            sessionFocusSeconds: 0,
            sessionStartAt: null,
          };
          saveTimer(next);
          setTimer(next);
          onTickRef.current?.(next);

          if (!stretchFiredRef.current) {
            stretchFiredRef.current = true;
            queueMicrotask(() => {
              onStretchNeededRef.current?.();
            });
          }
          return;
        }
      }

      saveTimer(next);
      setTimer(next);
    }, 1000);

    return () => clearInterval(id);
  }, [timer.isRunning, timer.phase]);

  // Visibility drift correction
  useEffect(() => {
    const onVisibility = () => {
      const currentTimer = timerRef.current;
      if (document.visibilityState !== "visible" || !currentTimer.isRunning) return;
      const remaining = computeRemaining(currentTimer);
      const next = { ...currentTimer, remainingMs: remaining };
      saveTimer(next);
      setTimer(next);
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []); // Registered once!

  // Sync interval when settings change (next cycle)
  useEffect(() => {
    const currentTimer = timerRef.current;
    if (currentTimer.phase === "idle") {
      const total = msFromMinutes(settings.intervalMinutes);
      const next = { ...currentTimer, remainingMs: total, totalMs: total };
      saveTimer(next);
      setTimer(next);
    }
  }, [settings.intervalMinutes, timer.phase]);

  const toggle = useCallback(() => {
    const currentTimer = timerRef.current;
    if (currentTimer.phase === "idle") {
      start();
      return;
    }
    if (currentTimer.phase === "stretch_needed") return;
    if (currentTimer.isRunning) {
      pause();
    } else if (
      currentTimer.phase === "paused" ||
      currentTimer.phase === "focusing" ||
      currentTimer.phase === "break"
    ) {
      resume();
    }
  }, [pause, resume, start]);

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
