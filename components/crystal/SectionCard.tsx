import type { ReactNode } from "react";
import { GlassPanel } from "@/components/crystal/GlassPanel";
import { SectionFrame } from "@/components/crystal/SectionFrame";

/** Full-width glass card for page sections (About and similar). */
export function SectionCard({
  children,
  className = "",
  id,
  frameClassName = "",
  overflowVisible = false,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  frameClassName?: string;
  overflowVisible?: boolean;
}) {
  return (
    <SectionFrame id={id} className={frameClassName}>
      <GlassPanel
        interactive={false}
        shell
        overflowVisible={overflowVisible}
        className={`liquid-section rounded-[40px] p-5 md:p-7 lg:p-8 ${className}`}
      >
        {children}
      </GlassPanel>
    </SectionFrame>
  );
}
