import { GlassPanel } from "@/components/crystal/GlassPanel";
import { SectionCard } from "@/components/crystal/SectionCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { principles } from "@/lib/portfolio-data";

export function ResponsibleEngineering() {
  return (
    <SectionCard id="principles">
      <SectionHeading
        className="!mb-6"
        eyebrow="Responsible engineering"
        title="Reliability before spectacle."
        description="Working principles for systems, evaluation and interfaces, not certifications or ethics-researcher claims."
      />
      <GlassPanel className="grid gap-6 p-6 md:grid-cols-[1.1fr_1fr] md:p-8">
        <div className="grid gap-3 sm:grid-cols-2">
          {principles.map((principle) => (
            <div
              key={principle}
              className="rounded-2xl border border-white/75 bg-white/50 px-4 py-3 text-sm font-medium text-ink-900"
            >
              {principle}
            </div>
          ))}
        </div>
        <div className="relative mx-auto flex aspect-square max-w-sm items-center justify-center">
          <div
            aria-hidden="true"
            className="absolute inset-6 rounded-full border border-dashed border-cyan-neon/40"
          />
          <div
            aria-hidden="true"
            className="absolute inset-16 rounded-full border border-periwinkle/40"
          />
          <div className="relative z-[1] liquid-orb flex h-36 w-36 items-center justify-center px-5 text-center">
            <div>
              <p className="crystal-label">Principles orbit</p>
              <p className="mt-2 text-sm font-semibold text-ink-900">
                Verify. Trace. Protect. Oversee.
              </p>
            </div>
          </div>
        </div>
      </GlassPanel>
    </SectionCard>
  );
}
