import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Startify privacy policy and inquiry data handling notice.",
};

export default function PrivacyPage() {
  return (
    <main className="bg-brand-bg">
      <section className="mx-auto max-w-4xl space-y-8 px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-semibold tracking-tight text-brand-text">Privacy Notice</h1>
        <p className="text-sm leading-7 text-brand-muted">
          This page explains how Startify collects and uses inquiry information submitted through this website.
        </p>

        <article className="space-y-3 rounded-xl border border-brand-border/60 bg-brand-surface p-6">
          <h2 className="text-xl font-semibold text-brand-text">What we collect</h2>
          <p className="text-sm leading-7 text-brand-muted">
            Name, email, company, project details, budget range, timeline preference, and message content submitted via
            the contact form.
          </p>
        </article>

        <article className="space-y-3 rounded-xl border border-brand-border/60 bg-brand-surface p-6">
          <h2 className="text-xl font-semibold text-brand-text">Why we collect it</h2>
          <p className="text-sm leading-7 text-brand-muted">
            To evaluate project fit, respond to inquiries, and provide project planning details. We do not sell personal data.
          </p>
        </article>

        <article className="space-y-3 rounded-xl border border-brand-border/60 bg-brand-surface p-6">
          <h2 className="text-xl font-semibold text-brand-text">Your choices</h2>
          <p className="text-sm leading-7 text-brand-muted">
            You can request correction or deletion of your submitted data by contacting us at privacy@startify.studio.
            You can also withdraw consent for future communication at any time.
          </p>
        </article>

        <article className="space-y-3 rounded-xl border border-brand-border/60 bg-brand-surface p-6">
          <h2 className="text-xl font-semibold text-brand-text">Retention and security</h2>
          <p className="text-sm leading-7 text-brand-muted">
            Inquiry records are retained only as needed for business communication and protected with reasonable access controls.
          </p>
        </article>

        <p className="text-xs text-brand-muted">
          This notice is provided for operational transparency and should be reviewed with legal counsel for formal regulatory interpretation.
        </p>
      </section>
    </main>
  );
}
