import type { ReactNode } from "react";

export function CrystalBadge({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-white/80 bg-white/55 px-3 py-1 text-xs font-semibold tracking-wide text-ink-700 ${className}`}
    >
      {children}
    </span>
  );
}
