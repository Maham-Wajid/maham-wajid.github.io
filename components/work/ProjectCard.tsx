import Link from "next/link";
import { CrystalBadge } from "@/components/crystal/CrystalBadge";
import { GlassPanel } from "@/components/crystal/GlassPanel";
import type { Project } from "@/lib/project-types";

export function ProjectCard({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  return (
    <GlassPanel
      as="article"
      className={`flex h-full flex-col p-5 transition hover:-translate-y-0.5 hover:shadow-[0_28px_70px_rgba(57,100,133,0.18)] ${
        compact ? "rounded-[22px]" : ""
      }`}
    >
      <div className="mb-4 flex aspect-[16/10] items-center justify-center overflow-hidden rounded-[18px] bg-gradient-to-br from-ice-100 via-white/70 to-periwinkle/20">
        <ArchitectureMini lens={project.lens[0]} title={project.shortTitle ?? project.title} />
      </div>
      <div className="mb-3 flex flex-wrap gap-2">
        {project.category.map((item) => (
          <CrystalBadge key={item}>{item}</CrystalBadge>
        ))}
        <CrystalBadge>{statusLabel(project.publicStatus)}</CrystalBadge>
      </div>
      <h3 className="text-xl font-semibold tracking-tight">{project.title}</h3>
      <p className="mt-2 text-sm text-ink-700">{project.summary}</p>
      {!compact ? (
        <>
          <p className="mt-3 text-sm">
            <span className="font-semibold text-ink-900">Role:</span>{" "}
            <span className="text-ink-700">{project.role}</span>
          </p>
          <ul className="mt-3 space-y-1 text-sm text-ink-700">
            {project.responsibilities.slice(0, 3).map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.technologies.slice(0, 5).map((tech) => (
              <CrystalBadge key={tech}>{tech}</CrystalBadge>
            ))}
          </div>
        </>
      ) : null}
      <div className="mt-auto flex flex-wrap gap-3 pt-5 text-sm font-semibold">
        {!project.compactCard ? (
          <Link href={`/work/${project.slug}`} className="text-ink-900 underline-offset-4 hover:underline">
            Case study
          </Link>
        ) : null}
        {project.repositoryUrl ? (
          <a
            href={project.repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink-700 underline-offset-4 hover:underline"
          >
            Repository
          </a>
        ) : null}
        {project.demoUrl ? (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink-700 underline-offset-4 hover:underline"
          >
            Demo
          </a>
        ) : null}
      </div>
    </GlassPanel>
  );
}

function statusLabel(status: Project["publicStatus"]) {
  if (status === "public") return "Public";
  if (status === "private") return "Private";
  return "Anonymized";
}

function ArchitectureMini({
  lens,
  title,
}: {
  lens: Project["lens"][number];
  title: string;
}) {
  const accent =
    lens === "ai-evaluation"
      ? "#58F1FF"
      : lens === "product-hci"
        ? "#B9A7FF"
        : "#8BA7FF";

  return (
    <svg viewBox="0 0 320 180" className="h-full w-full p-4" aria-hidden="true">
      <rect x="16" y="24" width="288" height="132" rx="24" fill="rgba(255,255,255,0.55)" stroke="rgba(255,255,255,0.9)" />
      <circle cx="70" cy="90" r="22" fill={accent} fillOpacity="0.35" stroke={accent} />
      <rect x="110" y="68" width="80" height="44" rx="12" fill="rgba(16,37,56,0.08)" />
      <rect x="206" y="58" width="70" height="64" rx="14" fill="rgba(88,241,255,0.18)" stroke="rgba(88,241,255,0.5)" />
      <text x="28" y="48" fill="#294158" fontSize="11" fontFamily="sans-serif">
        {title.slice(0, 28)}
      </text>
      <path d="M92 90h18M190 90h16" stroke="#9DB9CB" strokeWidth="2" />
    </svg>
  );
}
