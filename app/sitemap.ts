import type { MetadataRoute } from "next";
import { projects, siteConfig } from "@/lib/portfolio-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/work",
    "/ai-evaluation",
    "/research",
    "/about",
    "/contact",
    "/lab",
  ].map((path) => ({
    url: `${siteConfig.siteUrl}${path}`,
    lastModified: new Date(),
  }));

  const caseStudies = projects
    .filter((project) => !project.compactCard)
    .map((project) => ({
      url: `${siteConfig.siteUrl}/work/${project.slug}`,
      lastModified: new Date(project.verifiedAt ?? "2026-07-31"),
    }));

  return [...staticRoutes, ...caseStudies];
}
