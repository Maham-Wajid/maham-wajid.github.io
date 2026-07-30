import { CrystalBadge } from "@/components/crystal/CrystalBadge";
import { GlassPanel } from "@/components/crystal/GlassPanel";
import type { Project } from "@/lib/project-types";

export function CaseStudyHero({ project }: { project: Project }) {
  return (
    <GlassPanel neon className="overflow-hidden p-6 md:p-10">
      <p className="crystal-label">Case study</p>
      <h1 className="fluid-h1 mt-3 max-w-4xl text-balance">{project.title}</h1>
      <p className="mt-4 max-w-3xl text-lg text-ink-700">{project.summary}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        <CrystalBadge>{project.role}</CrystalBadge>
        {project.category.map((item) => (
          <CrystalBadge key={item}>{item}</CrystalBadge>
        ))}
        <CrystalBadge>{project.publicStatus}</CrystalBadge>
        <CrystalBadge>{project.evidenceLevel}</CrystalBadge>
      </div>
    </GlassPanel>
  );
}
