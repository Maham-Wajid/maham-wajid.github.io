import { CrystalBadge } from "@/components/crystal/CrystalBadge";
import { GlassPanel } from "@/components/crystal/GlassPanel";
import { SectionFrame } from "@/components/crystal/SectionFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { labItems } from "@/lib/portfolio-data";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Lab",
  description:
    "Small interface experiments, design explorations and research prototypes from Maham Wajid.",
  path: "/lab",
});

export default function LabPage() {
  return (
    <SectionFrame className="pt-8">
      <SectionHeading
        eyebrow="Lab"
        title="Interface experiments and research prototypes."
        description="A lightweight space for explorations that support the portfolio’s crystalline systems language."
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {labItems.map((item) => (
          <GlassPanel key={item.title} className="rounded-[22px] p-5">
            <CrystalBadge>{item.status}</CrystalBadge>
            <h2 className="mt-3 text-lg font-semibold">{item.title}</h2>
            <p className="mt-2 text-sm text-ink-700">{item.description}</p>
          </GlassPanel>
        ))}
      </div>
    </SectionFrame>
  );
}
