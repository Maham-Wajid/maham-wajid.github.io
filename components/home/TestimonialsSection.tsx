"use client";

import { motion, useReducedMotion } from "framer-motion";
import { GlassPanel } from "@/components/crystal/GlassPanel";
import { SectionCard } from "@/components/crystal/SectionCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { testimonials } from "@/lib/portfolio-data";

export function TestimonialsSection() {
  const reduceMotion = useReducedMotion();

  return (
    <SectionCard id="recommendations">
      <SectionHeading
        className="!mb-6"
        eyebrow="Recommendations"
        title="What collaborators say."
        description="Public LinkedIn recommendations from collaborators. Quotes match the wording on LinkedIn."
      />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {testimonials.map((item, index) => {
          const initials = item.name
            .split(" ")
            .filter(Boolean)
            .map((part) => part[0])
            .join("")
            .slice(0, 2)
            .toUpperCase();

          return (
            <motion.div
              key={item.name}
              className="h-full"
              initial={reduceMotion ? false : { opacity: 0, y: 28 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: reduceMotion ? 0 : index * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <GlassPanel
                neon
                className="recommendation-card flex h-full flex-col rounded-[28px] p-6 md:p-7"
              >
                <div className="recommendation-card__glow" aria-hidden="true" />
                <div className="recommendation-card__quote-mark" aria-hidden="true">
                  “
                </div>

                <blockquote className="recommendation-card__quote relative z-[1] flex-1 text-sm leading-relaxed text-ink-700 md:text-[0.9375rem] md:leading-relaxed">
                  {item.quote}
                </blockquote>

                <footer className="recommendation-card__footer relative z-[1] mt-6 flex items-start gap-3 pt-5">
                  <span className="recommendation-card__avatar" aria-hidden="true">
                    {initials}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-ink-900">{item.name}</p>
                    <p className="mt-1 text-xs leading-snug text-ink-700">{item.relationship}</p>
                    {item.linkedinUrl ? (
                      <p className="mt-2.5">
                        <ExternalLink
                          href={item.linkedinUrl}
                          className="recommendation-card__link text-xs font-semibold"
                        >
                          View on LinkedIn
                        </ExternalLink>
                      </p>
                    ) : null}
                  </div>
                </footer>
              </GlassPanel>
            </motion.div>
          );
        })}
      </div>
    </SectionCard>
  );
}
