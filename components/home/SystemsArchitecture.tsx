import { CrystalBadge } from "@/components/crystal/CrystalBadge";
import { GlassPanel } from "@/components/crystal/GlassPanel";
import { SectionFrame } from "@/components/crystal/SectionFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArchitectureDiagram } from "@/components/work/ArchitectureDiagram";
import { architectureFlow, skillGroups } from "@/lib/portfolio-data";

export function SystemsArchitecture() {
  return (
    <SectionFrame id="systems">
      <SectionHeading
        eyebrow="Systems engineering"
        title="Architecture that stays inspectable."
        description="Capability groups use evidence-based maturity labels rather than invented percentage bars."
      />
      <GlassPanel className="p-6 md:p-8">
        <ArchitectureDiagram
          steps={architectureFlow}
          label="Systems architecture flow"
          caption="Simplified conceptual diagram, not a proprietary architecture. Scroll sideways for full labels."
        />
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.title} className="rounded-[22px] border border-white/70 bg-white/45 p-4">
              <h3 className="font-semibold">{group.title}</h3>
              <ul className="mt-3 space-y-2">
                {group.items.map((item) => (
                  <li key={item.name} className="flex flex-wrap items-center justify-between gap-2 text-sm">
                    <span>{item.name}</span>
                    <CrystalBadge>{item.maturity}</CrystalBadge>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </GlassPanel>
    </SectionFrame>
  );
}
