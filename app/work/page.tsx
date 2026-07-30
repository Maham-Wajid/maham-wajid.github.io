import { SectionFrame } from "@/components/crystal/SectionFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectFilter } from "@/components/work/ProjectFilter";
import { projects } from "@/lib/portfolio-data";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Work",
  description:
    "Filterable portfolio of Maham Wajid’s backend systems, full-stack products, AI evaluation and HCI projects.",
  path: "/work",
});

export default function WorkPage() {
  const listable = projects.filter((project) => !project.compactCard || project.secondaryLab);

  return (
    <SectionFrame className="pt-8">
      <SectionHeading
        eyebrow="Work"
        title="Case studies and engineering labs."
        description="Filter by systems engineering, AI evaluation or product/HCI. Compact research cards remain available in the labs section."
      />
      <ProjectFilter projects={listable.filter((p) => !p.compactCard)} />
    </SectionFrame>
  );
}
