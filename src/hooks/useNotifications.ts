"use client";

import { useCallback, useEffect, useState } from "react";
import { MASCOT_IMAGE } from "@/lib/mascot";

export function useNotifications(enabled: boolean) {
  const [permission, setPermission] = useState<NotificationPermission>("default");

  useEffect(() => {
    if (typeof window !== "undefined" && "Notification" in window) {
      setPermission(Notification.permission);
    }
  }, []);

  const requestPermission = useCallback(async () => {
    if (!("Notification" in window)) return false;
    const result = await Notification.requestPermission();
    setPermission(result);
    return result === "granted";
  }, []);

  const notifyStretch = useCallback(() => {
    if (!enabled || permission !== "granted") return;
    if (!("Notification" in window)) return;

    const notification = new Notification("SpineGuardian", {
      body: "스트레칭 할 시간이에요!",
      icon: MASCOT_IMAGE,
      tag: "stretch-alert",
    });

    notification.onclick = () => {
      window.focus();
      notification.close();
    };
  }, [enabled, permission]);

  return {
    permission,
    requestPermission,
    notifyStretch,
    isSupported: typeof window !== "undefined" && "Notification" in window,
  };
}
