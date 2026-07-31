import Image from "next/image";
import { CrystalButton } from "@/components/crystal/CrystalButton";
import { GlassPanel } from "@/components/crystal/GlassPanel";
import { SectionCard } from "@/components/crystal/SectionCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  certifications,
  education,
  languages,
  recognitions,
  siteConfig,
  teachingExperience,
  volunteering,
} from "@/lib/portfolio-data";

export function EducationSection() {
  return (
    <SectionCard id="education">
      <SectionHeading
        className="!mb-6"
        eyebrow="Education"
        title="Foundations in AI, systems and human-computer interaction."
      />

      <div className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="relative mx-auto flex h-[min(70vw,340px)] w-full max-w-md items-center justify-center px-2 lg:col-span-5 lg:mx-0 lg:h-[340px] lg:max-w-none lg:px-3">
          <Image
            src={siteConfig.portraits.workspace}
            alt="Illustrated workspace scene with learning tools and technical books"
            width={455}
            height={636}
            sizes="(max-width: 1024px) 90vw, 380px"
            className="h-full w-auto max-w-full object-contain object-center drop-shadow-[0_18px_40px_rgba(57,100,133,0.12)] [mask-image:linear-gradient(to_right,transparent_0%,black_5%,black_95%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_5%,black_95%,transparent_100%)]"
            priority={false}
          />
        </div>

        <div className="watercolor-glass flex min-h-0 flex-col justify-between overflow-hidden p-5 md:p-6 lg:col-span-7 lg:min-h-[340px]">
          <div>
            <h3 className="text-lg font-semibold md:text-xl">{education.degree}</h3>
            <p className="mt-1 text-sm text-ink-700">
              {education.institution} · {education.location}
            </p>
            <p className="mt-1 text-sm font-semibold text-ink-700">{education.dateRange}</p>
            {education.grade ? (
              <p className="mt-1.5 text-sm text-ink-700">Grade: {education.grade}</p>
            ) : null}
            {education.thesis ? (
              <p className="mt-3 text-sm">
                <span className="font-semibold">Thesis:</span> {education.thesis}
              </p>
            ) : null}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {education.focusAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-white/55 bg-white/25 px-2.5 py-0.5 text-[11px] font-semibold backdrop-blur-sm"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-4">
            <h4 className="text-sm font-semibold">Languages</h4>
            <ul className="mt-1.5 grid gap-0.5 text-sm text-ink-700 sm:grid-cols-2">
              {languages.map((item) => (
                <li key={item.language}>
                  {item.language}: {item.level}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <GlassPanel className="rounded-[24px] p-6">
          <h3 className="text-xl font-semibold">Teaching & mentoring</h3>
          <p className="mt-2 text-sm font-semibold text-ink-900">{teachingExperience.title}</p>
          <p className="mt-1 text-sm text-ink-700">
            {teachingExperience.org} · {teachingExperience.duration}
          </p>
          <p className="mt-3 text-sm text-ink-700">{teachingExperience.summary}</p>
          <ul className="mt-3 space-y-1 text-sm text-ink-700">
            {teachingExperience.contributions.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-ink-700">{teachingExperience.impact}</p>
        </GlassPanel>

        <GlassPanel className="rounded-[24px] p-6">
          <h3 className="text-xl font-semibold">University volunteering</h3>
          <p className="mt-2 text-sm text-ink-700">
            Leadership and membership roles during studies at UET Lahore.
          </p>
          <ul className="mt-4 space-y-3">
            {volunteering.map((item) => (
              <li key={`${item.org}-${item.role}`} className="text-sm">
                <p className="font-semibold text-ink-900">
                  {item.org}: {item.role}
                </p>
                <p className="text-ink-700">
                  {item.dateRange}
                  {item.location ? ` · ${item.location}` : ""}
                </p>
              </li>
            ))}
          </ul>
        </GlassPanel>
      </div>
    </SectionCard>
  );
}

export function RecognitionSection() {
  return (
    <SectionCard id="recognition">
      <SectionHeading
        className="!mb-6"
        eyebrow="Recognition"
        title="Awards and academic recognitions."
        description="Certificate previews where available."
      />
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {recognitions.map((item) => (
          <li
            key={item.title}
            className="liquid-glass flex flex-col overflow-hidden rounded-xl"
          >
            {item.image ? (
              <a
                href={item.image}
                target="_blank"
                rel="noreferrer"
                className="relative block border-b border-white/50 bg-white/35"
              >
                <Image
                  src={item.image}
                  alt={`${item.title} certificate`}
                  width={480}
                  height={320}
                  className="h-24 w-full object-cover object-top sm:h-28"
                />
              </a>
            ) : (
              <div className="flex h-24 items-center justify-center border-b border-white/50 bg-white/30 px-2 sm:h-28">
                <p className="text-center text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-700/70">
                  Recognition
                </p>
              </div>
            )}
            <div className="relative z-[1] flex flex-1 flex-col px-2.5 py-2.5">
              <p className="line-clamp-2 text-xs font-semibold leading-snug text-ink-900">
                {item.title}
              </p>
              <p className="mt-1 line-clamp-1 text-[10px] text-ink-700">{item.org}</p>
              <p className="mt-1 line-clamp-3 text-[10px] leading-snug text-ink-700">
                {item.description}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </SectionCard>
  );
}

export function CertificationsSection() {
  return (
    <SectionCard id="certifications">
      <SectionHeading
        className="!mb-6"
        eyebrow="Certifications"
        title="Licenses and credentials."
        description="LinkedIn and CV credentials with certificate images where available. Open a preview or download the original file when provided."
      />
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {certifications.map((item) => (
          <li
            key={`${item.title}-${item.issuer}`}
            className="liquid-glass flex flex-col overflow-hidden rounded-xl"
          >
            {item.image ? (
              <a
                href={item.fileUrl ?? item.credentialUrl ?? item.image}
                target="_blank"
                rel="noreferrer"
                className="relative block border-b border-white/50 bg-white/35"
              >
                <Image
                  src={item.image}
                  alt={`${item.title} certificate`}
                  width={480}
                  height={320}
                  className="h-24 w-full object-cover object-top sm:h-28"
                />
              </a>
            ) : (
              <div className="flex h-24 items-center justify-center border-b border-white/50 bg-white/30 px-2 sm:h-28">
                <p className="text-center text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-700/70">
                  Certificate
                </p>
              </div>
            )}
            <div className="relative z-[1] flex flex-1 flex-col px-2.5 py-2.5">
              <p className="line-clamp-2 text-xs font-semibold leading-snug text-ink-900">
                {item.title}
              </p>
              <p className="mt-1 line-clamp-2 text-[10px] leading-snug text-ink-700">
                {item.issuer}
                {item.issued ? ` · ${item.issued}` : ""}
              </p>
              <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                {item.credentialUrl ? (
                  <CrystalButton
                    href={item.credentialUrl}
                    variant="secondary"
                    external
                    className="!min-h-7 !px-2 !text-[10px]"
                  >
                    Verify
                  </CrystalButton>
                ) : null}
                {item.fileUrl ? (
                  <CrystalButton
                    href={item.fileUrl}
                    variant="ghost"
                    external
                    className="!min-h-7 !px-2 !text-[10px]"
                  >
                    File
                  </CrystalButton>
                ) : null}
                {!item.credentialUrl && !item.fileUrl && item.image ? (
                  <CrystalButton
                    href={item.image}
                    variant="secondary"
                    external
                    className="!min-h-7 !px-2 !text-[10px]"
                  >
                    View
                  </CrystalButton>
                ) : null}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </SectionCard>
  );
}

/** @deprecated Prefer EducationSection, RecognitionSection, CertificationsSection */
export function EducationRecognition() {
  return (
    <>
      <EducationSection />
      <CertificationsSection />
      <RecognitionSection />
    </>
  );
}
