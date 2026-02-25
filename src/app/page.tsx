import Link from "next/link";

import { SectionHeading } from "@/components/sections/section-heading";
import { faqs, processSteps, siteConfig, valuePillars } from "@/content/site-config";
import { getCaseStudies } from "@/lib/content-provider";

export default async function Home() {
  const caseStudies = await getCaseStudies();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.name,
    description: siteConfig.description,
    areaServed: "Dubai, UAE",
    telephone: siteConfig.phone,
    email: siteConfig.email,
    url: siteConfig.url,
  };

  return (
    <main>
      <section className="relative overflow-hidden bg-brand-bg">
        <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-brand-accent-soft blur-3xl" />
        <div className="pointer-events-none absolute -right-20 top-1/3 h-72 w-72 rounded-full bg-brand-secondary/20 blur-3xl" />
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:px-8 lg:py-24">
          <div className="space-y-6">
            <p className="text-xs font-semibold tracking-[0.2em] text-brand-accent">BRAND EXPERIENCE STUDIO | DUBAI</p>
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-brand-text sm:text-5xl">
              Digital and physical brand systems that convert attention into qualified pipeline.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-brand-muted">
              Startify unifies product UX, brand systems, and exhibition experiences under one accountable team so
              your story performs consistently from booth to browser.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                data-track="home_hero_primary_cta"
                className="rounded-full bg-brand-accent px-6 py-3 text-sm font-semibold text-brand-card shadow-lg shadow-brand-accent/30 transition hover:-translate-y-0.5"
              >
                Book a Strategy Call
              </Link>
              <Link
                href="/work"
                data-track="home_hero_secondary_cta"
                className="rounded-full border border-brand-border bg-brand-card px-6 py-3 text-sm font-semibold text-brand-text transition hover:border-brand-secondary hover:text-brand-secondary"
              >
                View Work
              </Link>
            </div>
          </div>
          <div className="rounded-2xl border border-brand-border/60 bg-brand-surface p-6 shadow-xl shadow-brand-secondary/10">
            <p className="text-sm font-semibold text-brand-text">What makes this different</p>
            <ul className="mt-4 space-y-3 text-sm text-brand-muted">
              <li>Senior-led strategy and execution from kickoff to handoff.</li>
              <li>Build-ready assets for developers and fabrication partners.</li>
              <li>Conversion-first architecture for website and event journeys.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-brand-light">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {valuePillars.map((pillar) => (
              <article
                key={pillar.title}
                className="rounded-xl border border-brand-border/40 bg-brand-card p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <h2 className="text-lg font-semibold text-brand-dark">{pillar.title}</h2>
                <p className="mt-2 text-sm leading-7 text-brand-dark-muted">{pillar.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-bg/60">
        <div className="mx-auto max-w-6xl space-y-8 px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="PROOF"
            title="Selected outcomes from high-stakes delivery work"
            description="Each engagement focuses on reducing buyer risk while improving clarity, consistency, and conversion quality."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {caseStudies.map((study) => (
              <article
                key={study.slug}
                className="rounded-xl border border-brand-border/60 bg-brand-surface p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <p className="text-xs uppercase tracking-wide text-brand-muted">{study.industry}</p>
                <h3 className="mt-2 text-lg font-semibold text-brand-text">{study.title}</h3>
                <p className="mt-3 text-sm text-brand-muted">{study.outcome}</p>
                <p className="mt-3 text-xs text-brand-muted">Timeline: {study.timeline}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-card">
        <div className="mx-auto max-w-6xl space-y-8 px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-brand-dark-muted">PROCESS</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-brand-dark">How we de-risk execution</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-5">
            {processSteps.map((step) => (
              <article
                key={step.title}
                className="rounded-xl border border-brand-border/40 bg-brand-light p-4 transition hover:border-brand-secondary/40"
              >
                <h3 className="text-sm font-semibold text-brand-dark">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-brand-dark-muted">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-light">
        <div className="mx-auto max-w-6xl space-y-6 px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-semibold tracking-tight text-brand-dark">Common questions</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {faqs.map((faq) => (
              <article key={faq.question} className="rounded-xl border border-brand-border/40 bg-brand-card p-5 shadow-sm">
                <h3 className="text-base font-semibold text-brand-dark">{faq.question}</h3>
                <p className="mt-2 text-sm leading-7 text-brand-dark-muted">{faq.answer}</p>
              </article>
            ))}
          </div>
          <div className="rounded-xl border border-brand-border/40 bg-brand-card p-6 shadow-sm">
            <h3 className="text-xl font-semibold text-brand-dark">Ready to launch with clarity?</h3>
            <p className="mt-2 text-sm text-brand-dark-muted">
              Tell us your timeline, goals, and constraints. We respond with a practical next step.
            </p>
            <Link
              href="/contact"
              data-track="home_close_cta"
              className="mt-4 inline-flex rounded-full bg-brand-dark px-5 py-3 text-sm font-semibold text-brand-card transition hover:bg-brand-secondary"
            >
              Start your project
            </Link>
          </div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}
