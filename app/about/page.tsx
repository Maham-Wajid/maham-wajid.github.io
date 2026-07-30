import Image from "next/image";
import { ExperienceTimeline } from "@/components/home/ExperienceTimeline";
import { EducationRecognition } from "@/components/home/EducationRecognition";
import { ResponsibleEngineering } from "@/components/home/ResponsibleEngineering";
import { GlassPanel } from "@/components/crystal/GlassPanel";
import { SectionFrame } from "@/components/crystal/SectionFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutStory, siteConfig } from "@/lib/portfolio-data";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "About",
  description:
    "Career story, education, working principles and experience for software engineer Maham Wajid.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <SectionFrame className="pt-8">
        <SectionHeading
          eyebrow="About"
          title="Career story and working principles."
          description={aboutStory.intro}
        />
        <div className="grid items-start gap-6 lg:grid-cols-12">
          <GlassPanel className="space-y-4 p-6 lg:col-span-7">
            {aboutStory.body.map((paragraph) => (
              <p key={paragraph} className="text-ink-700">
                {paragraph}
              </p>
            ))}
            <p className="text-sm font-semibold text-ink-900">{siteConfig.headline}</p>
          </GlassPanel>
          <div className="grid gap-4 lg:col-span-5">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[28px] border border-white/80 bg-ice-100">
              <Image
                src={siteConfig.portraits.professional}
                alt="Professional portrait of Maham Wajid"
                width={900}
                height={1200}
                sizes="(max-width: 1024px) 90vw, 380px"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-white/80 bg-ice-100">
              <Image
                src={siteConfig.portraits.workspace}
                alt="Illustrated workspace portrait of Maham Wajid"
                width={800}
                height={1000}
                sizes="(max-width: 1024px) 90vw, 380px"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </SectionFrame>
      <ExperienceTimeline />
      <EducationRecognition />
      <ResponsibleEngineering />
    </>
  );
}
