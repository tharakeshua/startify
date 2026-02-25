import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

import matter from "gray-matter";

type CaseStudyFrontmatter = {
  title: string;
  slug: string;
  industry: string;
  timeline: string;
  outcome: string;
};

export type CaseStudy = CaseStudyFrontmatter & {
  content: string;
};

const caseStudyDir = path.join(process.cwd(), "src/content/case-studies");

export async function getCaseStudies(): Promise<CaseStudy[]> {
  const files = await readdir(caseStudyDir);
  const caseStudies = await Promise.all(
    files
      .filter((file) => file.endsWith(".mdx"))
      .map(async (file) => {
        const filePath = path.join(caseStudyDir, file);
        const raw = await readFile(filePath, "utf8");
        const parsed = matter(raw);
        const data = parsed.data as CaseStudyFrontmatter;

        return {
          ...data,
          content: parsed.content.trim(),
        };
      }),
  );

  return caseStudies.sort((a, b) => a.title.localeCompare(b.title));
}

export async function getCaseStudyBySlug(slug: string): Promise<CaseStudy | null> {
  const caseStudies = await getCaseStudies();
  return caseStudies.find((item) => item.slug === slug) ?? null;
}
