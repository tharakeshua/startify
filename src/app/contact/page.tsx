import type { Metadata } from "next";

import { ContactForm } from "@/components/forms/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a strategy call with Startify and get a clear, conversion-focused project path.",
};

export default function ContactPage() {
  return (
    <main className="bg-brand-bg">
      <section className="mx-auto max-w-6xl grid-cols-2 gap-10 px-4 py-16 sm:px-6 lg:grid lg:px-8">
        <div className="space-y-5">
          <p className="text-xs font-semibold tracking-[0.2em] text-brand-accent">CONTACT</p>
          <h1 className="text-4xl font-semibold tracking-tight text-brand-text">Start with a focused project conversation</h1>
          <p className="text-base leading-8 text-brand-muted">
            Share your goals, timeline, and constraints. You receive a practical response with recommended next steps.
          </p>
          <div className="rounded-xl border border-brand-border/60 bg-brand-surface p-5 text-sm text-brand-muted">
            <p className="font-semibold text-brand-text">What happens next</p>
            <ul className="mt-3 space-y-2">
              <li>1. We review your brief within one business day.</li>
              <li>2. We schedule a strategy call if the fit is right.</li>
              <li>3. You get a scope outline, timeline, and budget logic.</li>
            </ul>
          </div>
          <p className="text-xs text-brand-muted">
            By submitting this form, you consent to processing for project communication and can request data removal at any time.
          </p>
        </div>
        <ContactForm />
      </section>
    </main>
  );
}
