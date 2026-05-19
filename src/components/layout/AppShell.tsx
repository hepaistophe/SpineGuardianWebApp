import { BottomNav } from "./BottomNav";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-white to-teal-50/40 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <div className="mx-auto min-h-screen max-w-lg px-4 pb-28 pt-6 md:max-w-2xl md:pb-8 md:pt-10">
        <div className="mb-4 flex items-center gap-2">
          <span className="text-2xl">🦴</span>
          <span className="bg-gradient-to-r from-sky-600 to-teal-500 bg-clip-text text-lg font-bold text-transparent">
            SpineGuardian
          </span>
        </div>
        {children}
        <BottomNav />
      </div>
    </div>
  );
}
