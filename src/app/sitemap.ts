import type { MetadataRoute } from "next";

import { insightPosts } from "@/content/insights";
import { getCaseStudies } from "@/lib/content-provider";
import { env } from "@/lib/env";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = env.NEXT_PUBLIC_SITE_URL;
  const studies = await getCaseStudies();

  const coreRoutes: MetadataRoute.Sitemap = [
    "",
    "/services",
    "/work",
    "/about",
    "/insights",
    "/contact",
    "/privacy",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const caseStudyRoutes: MetadataRoute.Sitemap = studies.map((study) => ({
    url: `${baseUrl}/work/${study.slug}`,
    lastModified: new Date(),
  }));

  const insightRoutes: MetadataRoute.Sitemap = insightPosts.map((post) => ({
    url: `${baseUrl}/insights#${post.slug}`,
    lastModified: new Date(post.publishedAt),
  }));

  return [...coreRoutes, ...caseStudyRoutes, ...insightRoutes];
}
