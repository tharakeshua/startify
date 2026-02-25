import nodemailer from "nodemailer";

import { env } from "@/lib/env";

type LeadEmailPayload = {
  name: string;
  email: string;
  company?: string;
  projectType: string;
  budget?: string;
  timeline?: string;
  message: string;
};

function canSendEmail() {
  return Boolean(
    env.SMTP_HOST &&
      env.SMTP_PORT &&
      env.SMTP_USER &&
      env.SMTP_PASS &&
      env.CONTACT_TO_EMAIL &&
      env.CONTACT_FROM_EMAIL,
  );
}

export async function sendLeadNotification(payload: LeadEmailPayload): Promise<void> {
  if (!canSendEmail()) {
    return;
  }

  const transporter = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_SECURE,
    auth: {
      user: env.SMTP_USER,
      pass: env.SMTP_PASS,
    },
  });

  await transporter.sendMail({
    to: env.CONTACT_TO_EMAIL,
    from: env.CONTACT_FROM_EMAIL,
    subject: `[Startify] New inquiry from ${payload.name}`,
    replyTo: payload.email,
    text: [
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      `Company: ${payload.company ?? "Not provided"}`,
      `Project Type: ${payload.projectType}`,
      `Budget: ${payload.budget ?? "Not provided"}`,
      `Timeline: ${payload.timeline ?? "Not provided"}`,
      "",
      "Message:",
      payload.message,
    ].join("\n"),
  });
}
