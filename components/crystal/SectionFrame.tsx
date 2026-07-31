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
    <section id={id} className={`section-frame py-8 md:py-10 ${className}`}>
      {children}
    </section>
  );
}
