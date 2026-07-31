import { GlassPanel } from "@/components/crystal/GlassPanel";
import { SectionCard } from "@/components/crystal/SectionCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experiences } from "@/lib/portfolio-data";

export function ExperienceTimeline() {
  return (
    <SectionCard id="experience">
      <SectionHeading
        className="!mb-6"
        eyebrow="Experience"
        title="A clear professional timeline."
        description="Chronology combines verified CV roles with additional LinkedIn experience. Confidential internals stay unpublished."
      />
      <ol className="space-y-4">
        {experiences.map((item) => (
          <li key={item.id}>
            <GlassPanel as="article" className="rounded-[24px] p-5 md:p-6">
              <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                <div>
                  <h3 className="text-xl font-semibold">{item.role}</h3>
                  <p className="text-ink-700">
                    {item.organization} · {item.location}
                  </p>
                </div>
                <p className="text-sm font-semibold text-ink-700">{item.dateRange}</p>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-ink-700">
                {item.responsibilities.map((line) => (
                  <li key={line}>• {line}</li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {item.technicalFocus.map((focus) => (
                  <span
                    key={focus}
                    className="rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-ink-700"
                  >
                    {focus}
                  </span>
                ))}
              </div>
            </GlassPanel>
          </li>
        ))}
      </ol>
    </SectionCard>
  );
}
