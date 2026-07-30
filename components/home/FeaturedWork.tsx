import Link from "next/link";
import { SectionFrame } from "@/components/crystal/SectionFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/work/ProjectCard";
import { getFeaturedProjects, getSecondaryProjects } from "@/lib/portfolio-data";

export function FeaturedWork() {
  const featured = getFeaturedProjects();
  const secondary = getSecondaryProjects();

  return (
    <SectionFrame id="work">
      <SectionHeading
        eyebrow="Featured case studies"
        title="Evidence-backed systems, evaluation and interaction work."
        description="Primary featured work comes from professional and academic evidence. Secondary projects expand the delivery range without inventing metrics."
      />
      <div className="grid gap-5 lg:grid-cols-3">
        {featured.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
      <div className="mt-10 flex items-end justify-between gap-4">
        <h3 className="text-xl font-semibold">Secondary project grid</h3>
        <Link href="/work" className="text-sm font-semibold underline-offset-4 hover:underline">
          View all
        </Link>
      </div>
      <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {secondary.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </SectionFrame>
  );
}
