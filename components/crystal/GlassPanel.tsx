import type { ReactNode } from "react";

type GlassPanelProps = {
  children: ReactNode;
  className?: string;
  strong?: boolean;
  neon?: boolean;
  interactive?: boolean;
  /** Parent section shell: glass surface without outer glow/drop shadow */
  shell?: boolean;
  /** Allow content (e.g. portraits) to extend past the panel edge */
  overflowVisible?: boolean;
  as?: "div" | "section" | "article" | "aside";
};

export function GlassPanel({
  children,
  className = "",
  strong = false,
  neon = false,
  interactive = true,
  shell = false,
  overflowVisible = false,
  as: Tag = "div",
}: GlassPanelProps) {
  return (
    <Tag
      className={`glass-panel ${strong ? "glass-panel-strong" : ""} ${neon ? "neon-edge" : ""} ${interactive ? "glass-panel-interactive" : ""} ${shell ? "glass-panel-shell" : ""} ${overflowVisible ? "!overflow-visible" : ""} ${className}`}
    >
      {children}
    </Tag>
  );
}
