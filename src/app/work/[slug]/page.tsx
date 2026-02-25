import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getCaseStudies, getCaseStudyBySlug } from "@/lib/content-provider";

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const studies = await getCaseStudies();
  return studies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = await getCaseStudyBySlug(slug);
  if (!study) {
    return {};
  }

  return {
    title: study.title,
    description: study.outcome,
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const study = await getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  return (
    <main className="bg-brand-bg">
      <article className="mx-auto max-w-3xl space-y-6 px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-xs uppercase tracking-wide text-brand-muted">{study.industry}</p>
        <h1 className="text-4xl font-semibold tracking-tight text-brand-text">{study.title}</h1>
        <p className="text-sm text-brand-muted">Timeline: {study.timeline}</p>
        <p className="rounded-lg border border-brand-border/60 bg-brand-surface p-4 text-sm text-brand-text">{study.outcome}</p>
        <div className="prose prose-invert max-w-none whitespace-pre-wrap text-brand-muted">{study.content}</div>
      </article>
    </main>
  );
}
