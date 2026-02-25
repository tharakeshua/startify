"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { trackClientEvent } from "@/lib/client-analytics";

const contactSchema = z.object({
  name: z.string().min(2, "Please provide your full name."),
  email: z.string().email("Please provide a valid email."),
  company: z.string().optional(),
  projectType: z.string().min(1, "Select a project type."),
  budget: z.string().optional(),
  timeline: z.string().optional(),
  message: z.string().min(30, "Please add at least 30 characters."),
  consent: z.boolean().refine((value) => value, "You must agree before submitting."),
});

type ContactFormInput = z.infer<typeof contactSchema>;

const projectTypes = ["Website Launch", "Brand System", "Exhibition Experience", "Expo-to-Digital Kit"];
const budgetRanges = ["AED 10k - 25k", "AED 25k - 50k", "AED 50k - 100k", "AED 100k+"];
const timelineOptions = ["Urgent (1-2 weeks)", "Near term (2-4 weeks)", "Planned (1-2 months)", "Exploring"];

export function ContactForm() {
  const [submitMessage, setSubmitMessage] = useState<string>("");
  const [isError, setIsError] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      consent: false,
    },
  });

  const onSubmit = async (values: ContactFormInput) => {
    setSubmitMessage("");
    setIsError(false);

    const response = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    if (!response.ok) {
      const payload = (await response.json().catch(() => null)) as { message?: string } | null;
      setIsError(true);
      setSubmitMessage(payload?.message ?? "Something went wrong. Please try again.");
      trackClientEvent("lead_submit_failed", {});
      return;
    }

    trackClientEvent("lead_submitted", {
      projectType: values.projectType,
      budget: values.budget,
      timeline: values.timeline,
    });
    setSubmitMessage("Thanks. We received your request and will respond within one business day.");
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 rounded-2xl border border-brand-border/60 bg-brand-surface p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm text-brand-muted" htmlFor="name">
            Full name
          </label>
          <input
            id="name"
            {...register("name")}
            className="w-full rounded-lg border border-brand-border/60 bg-brand-surface-2 px-3 py-2 text-sm text-brand-text outline-none ring-brand-accent focus:ring-2"
          />
          {errors.name ? <p className="mt-1 text-xs text-red-400">{errors.name.message}</p> : null}
        </div>
        <div>
          <label className="mb-1 block text-sm text-brand-muted" htmlFor="email">
            Work email
          </label>
          <input
            id="email"
            type="email"
            {...register("email")}
            className="w-full rounded-lg border border-brand-border/60 bg-brand-surface-2 px-3 py-2 text-sm text-brand-text outline-none ring-brand-accent focus:ring-2"
          />
          {errors.email ? <p className="mt-1 text-xs text-red-400">{errors.email.message}</p> : null}
        </div>
        <div>
          <label className="mb-1 block text-sm text-brand-muted" htmlFor="company">
            Company
          </label>
          <input
            id="company"
            {...register("company")}
            className="w-full rounded-lg border border-brand-border/60 bg-brand-surface-2 px-3 py-2 text-sm text-brand-text outline-none ring-brand-accent focus:ring-2"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm text-brand-muted" htmlFor="projectType">
            Project type
          </label>
          <select
            id="projectType"
            {...register("projectType")}
            className="w-full rounded-lg border border-brand-border/60 bg-brand-surface-2 px-3 py-2 text-sm text-brand-text outline-none ring-brand-accent focus:ring-2"
          >
            <option value="">Select project type</option>
            {projectTypes.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.projectType ? <p className="mt-1 text-xs text-red-400">{errors.projectType.message}</p> : null}
        </div>
        <div>
          <label className="mb-1 block text-sm text-brand-muted" htmlFor="budget">
            Estimated budget
          </label>
          <select
            id="budget"
            {...register("budget")}
            className="w-full rounded-lg border border-brand-border/60 bg-brand-surface-2 px-3 py-2 text-sm text-brand-text outline-none ring-brand-accent focus:ring-2"
          >
            <option value="">Select budget</option>
            {budgetRanges.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-sm text-brand-muted" htmlFor="timeline">
            Desired timeline
          </label>
          <select
            id="timeline"
            {...register("timeline")}
            className="w-full rounded-lg border border-brand-border/60 bg-brand-surface-2 px-3 py-2 text-sm text-brand-text outline-none ring-brand-accent focus:ring-2"
          >
            <option value="">Select timeline</option>
            {timelineOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label className="mb-1 block text-sm text-brand-muted" htmlFor="message">
          Project brief
        </label>
        <textarea
          id="message"
          rows={6}
          {...register("message")}
          className="w-full rounded-lg border border-brand-border/60 bg-brand-surface-2 px-3 py-2 text-sm text-brand-text outline-none ring-brand-accent focus:ring-2"
        />
        {errors.message ? <p className="mt-1 text-xs text-red-400">{errors.message.message}</p> : null}
      </div>
      <label className="flex items-start gap-3 text-sm text-brand-muted">
        <input type="checkbox" {...register("consent")} className="mt-1 h-4 w-4 rounded border-brand-border bg-brand-surface-2" />
        I agree to data processing for this inquiry and understand I can withdraw consent at any time.
      </label>
      {errors.consent ? <p className="text-xs text-red-400">{errors.consent.message}</p> : null}

      <button
        type="submit"
        data-track="contact_form_submit"
        disabled={isSubmitting}
        className="w-full rounded-full bg-brand-accent px-5 py-3 text-sm font-semibold text-brand-card disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? "Submitting..." : "Submit inquiry"}
      </button>

      {submitMessage ? (
        <p className={`text-sm ${isError ? "text-red-400" : "text-emerald-400"}`}>{submitMessage}</p>
      ) : null}
    </form>
  );
}
