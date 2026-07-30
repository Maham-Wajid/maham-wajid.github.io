import type { ReactNode } from "react";

export function SectionFrame({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`section-frame py-12 md:py-16 ${className}`}>
      {children}
    </section>
  );
}
