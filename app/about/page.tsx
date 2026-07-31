import { ExperienceTimeline } from "@/components/home/ExperienceTimeline";
import {
  CertificationsSection,
  EducationSection,
  RecognitionSection,
} from "@/components/home/EducationRecognition";
import { ResponsibleEngineering } from "@/components/home/ResponsibleEngineering";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { GlassPanel } from "@/components/crystal/GlassPanel";
import { SectionCard } from "@/components/crystal/SectionCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutStory, siteConfig } from "@/lib/portfolio-data";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "About",
  description:
    "Career story, experience, education, certifications and LinkedIn recommendations for software engineer Maham Wajid.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <SectionCard
        id="about"
        overflowVisible
        frameClassName="!overflow-visible !pt-8 !pb-6 md:!pt-10 md:!pb-8"
      >
        <div className="relative overflow-visible pb-2 lg:pb-0">
          {/* Intro: eyebrow → title → lead */}
          <div className="relative z-[1] max-w-full lg:max-w-[56%]">
            <SectionHeading
              className="!mb-4"
              eyebrow="About"
              title="Career story and working principles."
              description={aboutStory.intro}
            />
          </div>

          {/* Portrait: between intro and body on mobile; right column on desktop */}
          <div className="pointer-events-none relative z-[4] mx-auto flex h-[380px] w-full max-w-[240px] items-end justify-center sm:h-[400px] sm:max-w-[260px] md:h-[420px] lg:pointer-events-auto lg:absolute lg:-right-2 lg:top-0 lg:mt-0 lg:h-[520px] lg:max-w-none lg:w-[40%]">
            <div className="relative flex h-full w-full items-end justify-center">
              <div className="figure-pop-glow" aria-hidden="true" />
              <div className="figure-pop-ground" aria-hidden="true" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={siteConfig.portraits.professional}
                alt="Professional portrait of Maham Wajid"
                width={265}
                height={561}
                className="figure-pop relative z-[2] h-full w-auto max-h-full select-none bg-transparent object-contain object-bottom"
                draggable={false}
              />
            </div>
          </div>

          {/* Body copy: below portrait on mobile; continues under intro on desktop */}
          <div className="relative z-[1] mt-6 max-w-full lg:mt-0 lg:max-w-[56%]">
            <GlassPanel className="flex flex-col justify-between gap-3 p-4 md:gap-4 md:p-5">
              <div className="space-y-2.5">
                {aboutStory.body.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="hyphens-auto text-justify text-sm leading-relaxed text-ink-700"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
              <p className="shrink-0 text-sm font-semibold leading-snug text-ink-900">
                {siteConfig.headline}
              </p>
            </GlassPanel>
          </div>
        </div>
      </SectionCard>

      <ExperienceTimeline />
      <EducationSection />
      <CertificationsSection />
      <RecognitionSection />
      <TestimonialsSection />
      <ResponsibleEngineering />
    </>
  );
}
