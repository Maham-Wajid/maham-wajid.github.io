import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <header className={`mb-8 max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow ? <p className="crystal-label mb-3">{eyebrow}</p> : null}
      <h2 className="fluid-h2 text-balance">{title}</h2>
      {description ? <p className="fluid-lead mt-3 text-pretty">{description}</p> : null}
    </header>
  );
}
