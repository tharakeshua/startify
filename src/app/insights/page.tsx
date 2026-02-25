import type { Metadata } from "next";
import Link from "next/link";

import { insightPosts } from "@/content/insights";

export const metadata: Metadata = {
  title: "Insights",
  description: "Practical guidance on conversion-focused websites, pricing clarity, and expo-to-digital workflows.",
};

export default function InsightsPage() {
  return (
    <main className="bg-brand-bg">
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.2em] text-brand-accent">INSIGHTS</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-brand-text">Answers-first content for high-intent buyers</h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-brand-muted">
          We publish practical frameworks that reduce project risk and improve conversion outcomes.
        </p>
      </section>

      <section className="mx-auto grid max-w-5xl gap-4 px-4 pb-16 sm:px-6 lg:px-8">
        {insightPosts.map((post) => (
          <article key={post.slug} className="rounded-xl border border-brand-border/60 bg-brand-surface p-5">
            <p className="text-xs uppercase tracking-wide text-brand-muted">{post.category}</p>
            <h2 className="mt-2 text-xl font-semibold text-brand-text">{post.title}</h2>
            <p className="mt-2 text-sm text-brand-muted">{post.summary}</p>
            <p className="mt-4 text-xs text-brand-muted">{new Date(post.publishedAt).toLocaleDateString()}</p>
            <Link
              href="/contact"
              data-track="insights_discuss_cta"
              className="mt-3 inline-flex text-sm font-semibold text-brand-accent"
            >
              Discuss this for your business →
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}
