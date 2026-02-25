import type { Metadata } from "next";
import Link from "next/link";

import { faqs, servicePillars } from "@/content/site-config";

export const metadata: Metadata = {
  title: "Services",
  description: "Product UX, brand systems, and exhibition experience design with clear scope and delivery ranges.",
};

export default function ServicesPage() {
  return (
    <main className="bg-brand-bg">
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.2em] text-brand-accent">SERVICES</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-brand-text">Clear scope. Predictable delivery. Built to convert.</h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-brand-muted">
          We structure services around outcomes and risk reduction, not abstract deliverables. Each service includes a
          clear timeline range, handoff format, and collaboration model.
        </p>
      </section>

      <section className="border-y border-brand-border/60 bg-brand-surface/80">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-16 sm:px-6 lg:grid-cols-3 lg:px-8">
          {servicePillars.map((service) => (
            <article key={service.slug} className="rounded-xl border border-brand-border/60 bg-brand-surface p-5">
              <h2 className="text-xl font-semibold text-brand-text">{service.title}</h2>
              <ul className="mt-4 space-y-2 text-sm text-brand-muted">
                {service.deliverables.map((deliverable) => (
                  <li key={deliverable}>• {deliverable}</li>
                ))}
              </ul>
              <div className="mt-5 space-y-1 text-sm text-brand-muted">
                <p>Timeline: {service.timeline}</p>
                <p>Typical range: {service.budget}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-2">
          {faqs.map((faq) => (
            <article key={faq.question} className="rounded-xl border border-brand-border/60 bg-brand-surface p-5">
              <h3 className="text-base font-semibold text-brand-text">{faq.question}</h3>
              <p className="mt-2 text-sm leading-7 text-brand-muted">{faq.answer}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 rounded-xl border border-brand-border/60 bg-brand-surface p-6">
          <h3 className="text-xl font-semibold text-brand-text">Need a combined digital + physical rollout?</h3>
          <p className="mt-2 text-sm text-brand-muted">
            Ask for the Expo-to-Digital Conversion Kit to align booth narrative, landing page conversion, and follow-up assets.
          </p>
          <Link
            href="/contact"
            data-track="services_conversion_kit_cta"
            className="mt-4 inline-flex rounded-full bg-brand-accent px-5 py-3 text-sm font-semibold text-brand-card"
          >
            Request project plan
          </Link>
        </div>
      </section>
    </main>
  );
}
