"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/work/ProjectCard";
import type { Lens, Project } from "@/lib/project-types";

const filters: { id: Lens | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "engineering", label: "Systems Engineering" },
  { id: "ai-evaluation", label: "AI Evaluation" },
  { id: "product-hci", label: "Product & HCI" },
];

export function ProjectFilter({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Lens | "all">("all");

  const filtered = useMemo(() => {
    if (active === "all") return projects;
    return projects.filter((project) => project.lens.includes(active));
  }, [active, projects]);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter work by lens"
        className="mb-8 flex flex-wrap gap-2"
      >
        {filters.map((filter) => {
          const selected = active === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={selected}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                selected
                  ? "border-cyan-neon/80 bg-white text-ink-900 shadow-[0_0_22px_rgba(88,241,255,0.35)]"
                  : "border-cyan-neon/30 bg-white/40 text-ink-700 hover:border-cyan-neon/70 hover:bg-white/75 hover:shadow-[0_0_16px_rgba(88,241,255,0.22)]"
              }`}
              onClick={() => setActive(filter.id)}
            >
              {filter.label}
            </button>
          );
        })}
      </div>
      <p className="mb-4 text-sm text-ink-700" aria-live="polite">
        Showing {filtered.length} project{filtered.length === 1 ? "" : "s"}
      </p>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
