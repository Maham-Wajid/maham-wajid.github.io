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
      className={`liquid-glass inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide text-ink-700 shadow-[0_0_14px_rgba(88,241,255,0.14)] transition hover:shadow-[0_0_20px_rgba(88,241,255,0.28)] ${className}`}
    >
      <span className="relative z-[1]">{children}</span>
    </span>
  );
}
