import { GlassPanel } from "@/components/crystal/GlassPanel";
import { SectionFrame } from "@/components/crystal/SectionFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { productPanels } from "@/lib/portfolio-data";

export function ProductHCISection() {
  return (
    <SectionFrame id="product-hci">
      <SectionHeading
        eyebrow="Product, design and HCI"
        title={productPanels.headline}
        description="Product design is presented as a supporting engineering strength grounded in education and delivery evidence."
      />
      <div className="mb-6 flex flex-wrap gap-2">
        {productPanels.evidence.map((item) => (
          <span
            key={item}
            className="rounded-full border border-white/80 bg-white/50 px-3 py-1 text-xs font-semibold text-ink-700"
          >
            {item}
          </span>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {productPanels.panels.map((panel) => (
          <GlassPanel key={panel.title} className="rounded-[24px] p-5">
            <h3 className="text-lg font-semibold">{panel.title}</h3>
            <ul className="mt-4 space-y-2 text-sm text-ink-700">
              {panel.items.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </GlassPanel>
        ))}
      </div>
    </SectionFrame>
  );
}
