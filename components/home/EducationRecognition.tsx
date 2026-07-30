import { GlassPanel } from "@/components/crystal/GlassPanel";
import { SectionFrame } from "@/components/crystal/SectionFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certifications, education, recognitions } from "@/lib/portfolio-data";

export function EducationRecognition() {
  return (
    <SectionFrame id="education">
      <SectionHeading
        eyebrow="Education and recognition"
        title="Foundations in AI, systems and human-computer interaction."
      />
      <div className="grid gap-4 lg:grid-cols-2">
        <GlassPanel className="rounded-[24px] p-6">
          <h3 className="text-xl font-semibold">{education.degree}</h3>
          <p className="mt-1 text-ink-700">
            {education.institution} · {education.location}
          </p>
          <p className="mt-1 text-sm font-semibold text-ink-700">{education.dateRange}</p>
          {education.grade ? (
            <p className="mt-2 text-sm text-ink-700">Grade: {education.grade}</p>
          ) : null}
          {education.thesis ? (
            <p className="mt-4 text-sm">
              <span className="font-semibold">Thesis:</span> {education.thesis}
            </p>
          ) : null}
          <div className="mt-4 flex flex-wrap gap-2">
            {education.focusAreas.map((area) => (
              <span
                key={area}
                className="rounded-full border border-white/80 bg-white/55 px-3 py-1 text-xs font-semibold"
              >
                {area}
              </span>
            ))}
          </div>
        </GlassPanel>
        <div className="space-y-4">
          {recognitions.map((item) => (
            <GlassPanel key={item.title} className="rounded-[24px] p-5">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="mt-1 text-sm text-ink-700">{item.org}</p>
              <p className="mt-2 text-sm text-ink-700">{item.description}</p>
            </GlassPanel>
          ))}
          <GlassPanel className="rounded-[24px] p-5">
            <h3 className="font-semibold">Certificates</h3>
            <ul className="mt-3 space-y-2 text-sm text-ink-700">
              {certifications.map((item) => (
                <li key={item.title}>
                  {item.title} — {item.issuer}
                </li>
              ))}
            </ul>
          </GlassPanel>
        </div>
      </div>
    </SectionFrame>
  );
}
