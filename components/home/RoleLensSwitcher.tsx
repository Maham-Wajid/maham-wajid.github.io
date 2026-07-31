"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { GlassPanel } from "@/components/crystal/GlassPanel";
import { SectionFrame } from "@/components/crystal/SectionFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/work/ProjectCard";
import { getFeaturedProjects, projects, roleLenses } from "@/lib/portfolio-data";
import type { Lens } from "@/lib/project-types";

export function RoleLensSwitcher() {
  const [active, setActive] = useState<Lens>("engineering");
  const featured = getFeaturedProjects();

  const emphasized = useMemo(() => {
    const matched = projects.filter(
      (project) => project.lens.includes(active) && !project.compactCard,
    );
    return matched.slice(0, 3);
  }, [active]);

  return (
    <SectionFrame id="lenses">
      <SectionHeading
        eyebrow="Role lenses"
        title="Choose how you want to read the work."
        description="Selecting a lens emphasizes related case studies. Filtering stays available without relying on animation."
      />
      <div className="grid gap-4 lg:grid-cols-3">
        {roleLenses.map((lens) => {
          const selected = active === lens.id;
          return (
            <button
              key={lens.id}
              type="button"
              aria-pressed={selected}
              onClick={() => setActive(lens.id)}
              className="cursor-pointer text-left"
            >
              <GlassPanel
                neon={selected}
                className={`h-full rounded-[28px] p-6 transition ${
                  selected ? "bg-white/80" : "hover:bg-white/60"
                }`}
              >
                <p className="crystal-label">{selected ? "Active lens" : "Lens"}</p>
                <h3 className="mt-3 text-2xl font-semibold">{lens.title}</h3>
                <p className="mt-3 text-sm text-ink-700">{lens.description}</p>
              </GlassPanel>
            </button>
          );
        })}
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3" aria-live="polite">
        {(emphasized.length ? emphasized : featured).map((project) => (
          <ProjectCard key={`${active}-${project.slug}`} project={project} />
        ))}
      </div>
      <p className="mt-4 text-sm text-ink-700">
        Prefer a full index?{" "}
        <Link href="/work" className="font-semibold underline-offset-4 hover:underline">
          Browse all work
        </Link>
      </p>
    </SectionFrame>
  );
}
