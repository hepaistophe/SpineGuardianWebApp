"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "홈", icon: "🏠" },
  { href: "/stretch", label: "스트레칭", icon: "🧘" },
  { href: "/settings", label: "설정", icon: "⚙️" },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-sky-100/80 bg-white/90 px-4 py-2 backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/95 md:static md:mt-8 md:border-0 md:bg-transparent md:p-0">
      <div className="mx-auto flex max-w-lg items-center justify-around md:max-w-none md:justify-center md:gap-4">
        {links.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex flex-col items-center gap-0.5 rounded-2xl px-5 py-2 text-xs font-medium transition-all md:flex-row md:gap-2 md:px-6 md:py-3 md:text-sm ${
                active
                  ? "bg-sky-100 text-sky-700 dark:bg-sky-900/50 dark:text-sky-300"
                  : "text-slate-500 hover:text-sky-600 dark:text-slate-400"
              }`}
            >
              <span className="text-lg md:text-base">{link.icon}</span>
              {link.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
