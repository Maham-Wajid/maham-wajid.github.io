import Link from "next/link";
import { CrystalBadge } from "@/components/crystal/CrystalBadge";
import { CrystalButton } from "@/components/crystal/CrystalButton";
import { GlassPanel } from "@/components/crystal/GlassPanel";
import { SectionFrame } from "@/components/crystal/SectionFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/work/ProjectCard";
import { getLabProjects } from "@/lib/portfolio-data";

export function OpenSourceLabs() {
  const labs = getLabProjects();
  const compact = labs.filter((project) => project.compactCard);
  const detailed = labs.filter((project) => !project.compactCard);

  return (
    <SectionFrame id="labs">
      <SectionHeading
        eyebrow="Open source & labs"
        title="Open Source, Machine Learning & Engineering Labs"
        description="These public repositories sit below professional and evaluation work. ML projects are academic or exploratory, not production medical or agricultural systems."
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {detailed.map((project) => (
          <ProjectCard key={project.slug} project={project} dense />
        ))}
      </div>
      {compact.length ? (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {compact.map((project) => (
            <GlassPanel key={project.slug} className="rounded-[20px] p-4">
              <div className="mb-2 flex flex-wrap gap-1.5">
                {project.category.map((item) => (
                  <CrystalBadge key={item}>{item}</CrystalBadge>
                ))}
                <CrystalBadge>Academic research card</CrystalBadge>
              </div>
              <h3 className="text-base font-semibold md:text-lg">{project.title}</h3>
              <p className="mt-1.5 text-xs text-ink-700 md:text-sm">{project.summary}</p>
              {project.repositoryUrl ? (
                <div className="mt-3">
                  <CrystalButton
                    href={project.repositoryUrl}
                    variant="primary"
                    external
                    className="!min-h-9 !px-3 !text-sm"
                  >
                    Public repository
                  </CrystalButton>
                </div>
              ) : null}
            </GlassPanel>
          ))}
        </div>
      ) : null}
      <p className="mt-4 text-sm text-ink-700">
        Full index also available on the{" "}
        <Link href="/work" className="font-semibold underline-offset-4 hover:underline">
          work page
        </Link>
        .
      </p>
    </SectionFrame>
  );
}
