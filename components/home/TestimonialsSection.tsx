import { GlassPanel } from "@/components/crystal/GlassPanel";
import { SectionCard } from "@/components/crystal/SectionCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { testimonials } from "@/lib/portfolio-data";

export function TestimonialsSection() {
  return (
    <SectionCard id="recommendations">
      <SectionHeading
        className="!mb-6"
        eyebrow="Recommendations"
        title="What collaborators say."
        description="Public LinkedIn recommendations from collaborators. Quotes match the wording on LinkedIn."
      />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {testimonials.map((item) => (
          <GlassPanel key={item.name} neon className="rounded-[24px] p-6">
            <blockquote className="text-sm leading-relaxed text-ink-700">
              “{item.quote}”
            </blockquote>
            <footer className="mt-5">
              <p className="font-semibold text-ink-900">{item.name}</p>
              <p className="mt-1 text-xs text-ink-700">{item.relationship}</p>
              {item.linkedinUrl ? (
                <p className="mt-2 text-xs">
                  <ExternalLink href={item.linkedinUrl} className="font-semibold">
                    View on LinkedIn
                  </ExternalLink>
                </p>
              ) : null}
            </footer>
          </GlassPanel>
        ))}
      </div>
    </SectionCard>
  );
}
