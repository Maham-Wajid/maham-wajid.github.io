import type { ReactNode } from "react";

type GlassPanelProps = {
  children: ReactNode;
  className?: string;
  strong?: boolean;
  neon?: boolean;
  as?: "div" | "section" | "article" | "aside";
};

export function GlassPanel({
  children,
  className = "",
  strong = false,
  neon = false,
  as: Tag = "div",
}: GlassPanelProps) {
  return (
    <Tag
      className={`glass-panel ${strong ? "glass-panel-strong" : ""} ${neon ? "neon-edge" : ""} ${className}`}
    >
      {children}
    </Tag>
  );
}
