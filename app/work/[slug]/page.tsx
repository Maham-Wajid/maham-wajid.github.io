import Link from "next/link";
import { notFound } from "next/navigation";
import { CrystalButton } from "@/components/crystal/CrystalButton";
import { SectionFrame } from "@/components/crystal/SectionFrame";
import { ArchitectureDiagram } from "@/components/work/ArchitectureDiagram";
import { CaseStudyHero } from "@/components/work/CaseStudyHero";
import { CaseStudySection } from "@/components/work/CaseStudySection";
import {
  architectureFlow,
  getProjectBySlug,
  getRelatedProjects,
  projects,
} from "@/lib/portfolio-data";
import { createPageMetadata } from "@/lib/seo";

type Params = { slug: string };

export function generateStaticParams() {
  return projects
    .filter((project) => !project.compactCard)
    .map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project || project.compactCard) {
    return createPageMetadata({
      title: "Project not found",
      description: "The requested case study could not be found.",
      path: `/work/${slug}`,
    });
  }
  return createPageMetadata({
    title: project.title,
    description: project.summary,
    path: `/work/${project.slug}`,
  });
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project || project.compactCard) notFound();

  const related = getRelatedProjects(project);

  return (
    <SectionFrame className="space-y-6 pt-8">
      <CaseStudyHero project={project} />

      <CaseStudySection title="Context">
        <p>{project.context}</p>
      </CaseStudySection>

      {project.problem ? (
        <CaseStudySection title="Problem">
          <p>{project.problem}</p>
        </CaseStudySection>
      ) : null}

      {project.constraints?.length ? (
        <CaseStudySection title="Constraints">
          <ul className="list-disc space-y-1 pl-5">
            {project.constraints.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </CaseStudySection>
      ) : null}

      <CaseStudySection title="Responsibilities">
        <ul className="list-disc space-y-1 pl-5">
          {project.responsibilities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </CaseStudySection>

      {project.approach?.length ? (
        <CaseStudySection title="System or interaction approach">
          <ul className="list-disc space-y-1 pl-5">
            {project.approach.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {project.lens.includes("engineering") ? (
            <div className="pt-4">
              <ArchitectureDiagram steps={architectureFlow} />
            </div>
          ) : null}
        </CaseStudySection>
      ) : null}

      <CaseStudySection title="Technology">
        {project.technologies.length ? (
          <p>{project.technologies.join(" · ")}</p>
        ) : (
          <p>Additional stack details intentionally omitted pending verified sources.</p>
        )}
      </CaseStudySection>

      {project.decisions?.length ? (
        <CaseStudySection title="Decisions and trade-offs">
          <ul className="list-disc space-y-1 pl-5">
            {project.decisions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </CaseStudySection>
      ) : null}

      <CaseStudySection title="Outcome">
        <p>{project.outcome ?? "Outcome unavailable."}</p>
      </CaseStudySection>

      {project.learned?.length ? (
        <CaseStudySection title="What I learned">
          <ul className="list-disc space-y-1 pl-5">
            {project.learned.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </CaseStudySection>
      ) : null}

      {project.responsibleNotes?.length ? (
        <CaseStudySection title="Responsible-engineering considerations">
          <ul className="list-disc space-y-1 pl-5">
            {project.responsibleNotes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </CaseStudySection>
      ) : null}

      {related.length ? (
        <CaseStudySection title="Related work">
          <ul className="space-y-2">
            {related.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/work/${item.slug}`}
                  className="font-semibold underline-offset-4 hover:underline"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </CaseStudySection>
      ) : null}

      <div className="flex flex-wrap gap-3 pb-6">
        {project.repositoryUrl ? (
          <CrystalButton href={project.repositoryUrl} variant="primary" external>
            Public repository
          </CrystalButton>
        ) : null}
        {project.demoUrl ? (
          <CrystalButton href={project.demoUrl} variant="secondary" external>
            Demo
          </CrystalButton>
        ) : null}
        {(project.demoUrls ?? [])
          .filter((url) => url !== project.demoUrl)
          .map((url, index) => (
            <CrystalButton key={url} href={url} variant="ghost" external>
              Demo {index + 2}
            </CrystalButton>
          ))}
        <CrystalButton href="/work" variant="ghost">
          Back to work
        </CrystalButton>
      </div>
    </SectionFrame>
  );
}
