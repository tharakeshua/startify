import type { Metadata } from "next";
import Link from "next/link";

import { getCaseStudies } from "@/lib/content-provider";

export const metadata: Metadata = {
  title: "Work",
  description: "Case studies showing how Startify delivers measurable outcomes across digital and physical experiences.",
};

export default async function WorkPage() {
  const caseStudies = await getCaseStudies();

  return (
    <main className="bg-brand-bg">
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.2em] text-brand-accent">WORK</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-brand-text">Proof-first case studies</h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-brand-muted">
          Each case is structured around problem, constraints, approach, and outcomes so buyers can evaluate fit quickly.
        </p>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 pb-16 sm:px-6 lg:grid-cols-3 lg:px-8">
        {caseStudies.map((study) => (
          <article key={study.slug} className="rounded-xl border border-brand-border/60 bg-brand-surface p-5">
            <p className="text-xs uppercase tracking-wide text-brand-muted">{study.industry}</p>
            <h2 className="mt-2 text-lg font-semibold text-brand-text">{study.title}</h2>
            <p className="mt-2 text-sm text-brand-muted">{study.outcome}</p>
            <p className="mt-3 text-xs text-brand-muted">Timeline: {study.timeline}</p>
            <Link
              href={`/work/${study.slug}`}
              data-track="work_case_study_open"
              className="mt-4 inline-flex text-sm font-semibold text-brand-accent"
            >
              Read case study →
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}
