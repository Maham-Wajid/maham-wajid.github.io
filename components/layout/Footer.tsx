import Link from "next/link";
import { siteConfig } from "@/lib/portfolio-data";
import { ExternalLink } from "@/components/ui/ExternalLink";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="section-frame border-t border-white/60 pb-10 pt-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg font-semibold">{siteConfig.name}</p>
          <p className="mt-1 max-w-xl text-sm text-ink-700">{siteConfig.tagline}</p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-ink-700">
          <ExternalLink href={siteConfig.github}>GitHub</ExternalLink>
          <ExternalLink href={siteConfig.linkedin}>LinkedIn</ExternalLink>
          <a href={`mailto:${siteConfig.email}`}>Email</a>
          <Link href="/contact">Contact</Link>
          <a href={siteConfig.cvPath} target="_blank" rel="noopener noreferrer">
            CV
          </a>
        </div>
      </div>
      <p className="mt-6 text-xs text-silver-400">
        © {year} {siteConfig.name}. Built as a crystalline research interface for engineering,
        evaluation and product work.
      </p>
    </footer>
  );
}
