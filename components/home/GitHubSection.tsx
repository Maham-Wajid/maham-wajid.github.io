import { GlassPanel } from "@/components/crystal/GlassPanel";
import { SectionFrame } from "@/components/crystal/SectionFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { curatedRepos, siteConfig } from "@/lib/portfolio-data";

export function GitHubSection() {
  return (
    <SectionFrame id="github">
      <SectionHeading
        eyebrow="Curated GitHub"
        title="Selected public repositories."
        description="Cards are curated from local verified data so the page never depends on live GitHub API access. Follower and contribution counts are intentionally omitted."
      />
      <p className="mb-6 text-sm text-ink-700">
        Profile:{" "}
        <ExternalLink href={siteConfig.github} className="font-semibold">
          {siteConfig.github}
        </ExternalLink>
      </p>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {curatedRepos.map((repo) => (
          <GlassPanel key={repo.name} className="rounded-[22px] p-5">
            <h3 className="font-semibold">{repo.name}</h3>
            <p className="mt-2 text-sm text-ink-700">{repo.description}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {repo.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-white/70 px-2.5 py-1 text-xs font-semibold text-ink-700"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between gap-3 text-sm">
              <ExternalLink href={repo.url} className="font-semibold">
                Open repository
              </ExternalLink>
              <span className="text-xs text-silver-400">Verified {repo.verifiedAt}</span>
            </div>
          </GlassPanel>
        ))}
      </div>
    </SectionFrame>
  );
}
