import { NextResponse } from "next/server";

import { trackServerEvent } from "@/lib/analytics";
import { sendLeadNotification } from "@/lib/email";
import { env } from "@/lib/env";
import { leadSchema } from "@/lib/lead-schema";
import { createLead } from "@/lib/leads-repository";
import { checkRateLimit } from "@/lib/rate-limit";

function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0]?.trim() ?? "unknown";
  }
  return "unknown";
}

export async function POST(request: Request) {
  const clientIp = getClientIp(request);
  const canProceed = checkRateLimit(clientIp, env.LEADS_RATE_LIMIT_PER_HOUR ?? 12);

  if (!canProceed) {
    return NextResponse.json(
      { message: "Too many requests. Please wait and try again later." },
      { status: 429 },
    );
  }

  const payload = await request.json().catch(() => null);
  const parsed = leadSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json({ message: "Please review the form fields and try again." }, { status: 400 });
  }

  const lead = await createLead(parsed.data);

  trackServerEvent("lead_submitted", {
    projectType: lead.projectType,
    budget: lead.budget,
    timeline: lead.timeline,
    source: lead.source,
  });

  await sendLeadNotification({
    name: lead.name,
    email: lead.email,
    company: lead.company,
    projectType: lead.projectType,
    budget: lead.budget,
    timeline: lead.timeline,
    message: lead.message,
  }).catch(() => null);

  return NextResponse.json({ ok: true });
}
