import { ProductHCISection } from "@/components/home/ProductHCISection";
import { GlassPanel } from "@/components/crystal/GlassPanel";
import { SectionFrame } from "@/components/crystal/SectionFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Research",
  description:
    "Technical research interests spanning HCI, data quality, responsible engineering and emerging interaction systems.",
  path: "/research",
});

const themes = [
  {
    title: "Human-computer interaction",
    body: "Education and project work in HCI, UI/UX and VR commerce inform how interfaces support complex workflows.",
  },
  {
    title: "Data quality for evaluation",
    body: "Coding-agent evaluation depends on carefully curated tasks, expected behaviour and evidence trails.",
  },
  {
    title: "Responsible engineering",
    body: "Prefer verified claims, visible failure states, traceable decisions and human oversight over spectacle.",
  },
  {
    title: "Neurointerfaces & Emerging Interaction Systems: Research Interest",
    body: "Explored as a research interest only. This is not professional neurointerface design experience, and no EEG, neurotechnology delivery or related publications are claimed.",
  },
];

export default function ResearchPage() {
  return (
    <>
      <ProductHCISection />
      <SectionFrame>
        <SectionHeading
          eyebrow="Research themes"
          title="Technical research, HCI and emerging interaction interests."
          description="These themes connect systems reliability, evaluation discipline and human-centred technology. Interests are labelled carefully and are not inflated into credentials."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {themes.map((theme) => (
            <GlassPanel key={theme.title} className="rounded-[24px] p-6">
              <h2 className="text-xl font-semibold">{theme.title}</h2>
              <p className="mt-3 text-sm text-ink-700">{theme.body}</p>
            </GlassPanel>
          ))}
        </div>
      </SectionFrame>
    </>
  );
}
