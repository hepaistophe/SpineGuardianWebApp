import { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
}

export function Card({ hover = true, className = "", children, ...props }: CardProps) {
  return (
    <div
      className={`rounded-3xl border border-sky-100/80 bg-white/90 p-5 shadow-card backdrop-blur-sm dark:border-slate-700/60 dark:bg-slate-800/90 dark:shadow-card-dark ${
        hover ? "transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
