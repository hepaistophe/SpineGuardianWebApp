"use client";

import { Header } from "@/components/layout/Header";
import { Card } from "@/components/ui/Card";
import { Toggle } from "@/components/ui/Toggle";
import { Button } from "@/components/ui/Button";
import { INTERVAL_OPTIONS } from "@/lib/constants";
import { clearAllAppData } from "@/lib/storage";
import { useApp } from "@/context/AppContext";
import { useNotifications } from "@/hooks/useNotifications";

export default function SettingsPage() {
  const { settings, updateSettings } = useApp();
  const { permission, requestPermission, isSupported } = useNotifications(
    settings.notificationsEnabled,
  );

  const handleClearData = () => {
    if (!confirm("모든 설정, 통계, 타이머, 스트레칭 진행을 초기화할까요?")) return;
    clearAllAppData();
    window.location.reload();
  };

  return (
    <>
      <Header title="설정" subtitle="알림과 테마를 맞춰 보세요" />

      <section className="space-y-4">
        <Card>
          <label className="block">
            <span className="font-medium text-slate-800 dark:text-slate-100">알림 간격</span>
            <p className="mb-3 text-sm text-slate-500">
              집중 후 스트레칭 알림까지의 시간 (다음 사이클부터 적용)
            </p>
            <select
              value={settings.intervalMinutes}
              onChange={(e) =>
                updateSettings({ intervalMinutes: Number(e.target.value) })
              }
              className="w-full rounded-2xl border-2 border-sky-100 bg-white px-4 py-3 text-slate-800 focus:border-sky-400 focus:outline-none dark:border-slate-600 dark:bg-slate-800 dark:text-white"
            >
              {INTERVAL_OPTIONS.map((m) => (
                <option key={m} value={m}>
                  {m}분
                </option>
              ))}
            </select>
          </label>
        </Card>

        <Card className="space-y-5">
          <Toggle
            label="사운드"
            description="스트레칭 알림 시 효과음 재생"
            checked={settings.soundEnabled}
            onChange={(soundEnabled) => updateSettings({ soundEnabled })}
          />
          <Toggle
            label="다크 모드"
            checked={settings.darkMode}
            onChange={(darkMode) => updateSettings({ darkMode })}
          />
          <Toggle
            label="브라우저 알림"
            description="탭을 보고 있지 않을 때도 알림"
            checked={settings.notificationsEnabled}
            onChange={(notificationsEnabled) =>
              updateSettings({ notificationsEnabled })
            }
          />
          {settings.notificationsEnabled && isSupported && permission !== "granted" && (
            <Button variant="accent" size="sm" onClick={() => void requestPermission()}>
              알림 권한 허용하기
            </Button>
          )}
          {permission === "granted" && (
            <p className="text-sm text-teal-600 dark:text-teal-400">알림 권한이 허용되었습니다</p>
          )}
        </Card>

        <Card>
          <h3 className="font-medium text-slate-800 dark:text-slate-100">데이터</h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            데이터는 사용자 브라우저 localStorage에 저장되며 서버로 전송되지 않습니다.
          </p>
          <Button variant="ghost" size="sm" className="mt-3" onClick={handleClearData}>
            데이터 초기화
          </Button>
        </Card>
      </section>
    </>
  );
}
