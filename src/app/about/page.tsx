import type { Metadata } from "next";
import Link from "next/link";

import { processSteps } from "@/content/site-config";

export const metadata: Metadata = {
  title: "About",
  description: "Senior-led Brand Experience Studio in Dubai focused on clarity, conversion, and accountable delivery.",
};

export default function AboutPage() {
  return (
    <main className="bg-brand-bg">
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.2em] text-brand-accent">ABOUT</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-brand-text">Senior-led execution for high-stakes launches</h1>
        <p className="mt-5 text-base leading-8 text-brand-muted">
          Startify is built for teams that cannot afford fragmented execution. We combine product UX, brand systems,
          and exhibition experience design into one accountable workflow.
        </p>
      </section>

      <section className="mx-auto max-w-5xl space-y-4 px-4 pb-16 sm:px-6 lg:px-8">
        {processSteps.map((step) => (
          <article key={step.title} className="rounded-xl border border-brand-border/60 bg-brand-surface p-5">
            <h2 className="text-lg font-semibold text-brand-text">{step.title}</h2>
            <p className="mt-2 text-sm leading-7 text-brand-muted">{step.description}</p>
          </article>
        ))}
        <div className="rounded-xl border border-brand-border/60 bg-brand-surface p-6">
          <h3 className="text-xl font-semibold text-brand-text">Need accountable support now?</h3>
          <p className="mt-2 text-sm text-brand-muted">Share your constraints and we will map the highest-leverage path forward.</p>
          <Link
            href="/contact"
            data-track="about_cta"
            className="mt-4 inline-flex rounded-full bg-brand-accent px-5 py-3 text-sm font-semibold text-brand-card"
          >
            Talk to Startify
          </Link>
        </div>
      </section>
    </main>
  );
}
