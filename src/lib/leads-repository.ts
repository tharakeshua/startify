import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { prisma } from "@/lib/db";

export type LeadInput = {
  name: string;
  email: string;
  company?: string;
  projectType: string;
  budget?: string;
  timeline?: string;
  message: string;
  consent: boolean;
};

export type LeadRecord = LeadInput & {
  id: string;
  createdAt: string;
  source: "postgres" | "local-fallback";
};

const localDataDir = path.join(process.cwd(), ".data");
const localLeadsPath = path.join(localDataDir, "leads.json");

async function readLocalLeads(): Promise<LeadRecord[]> {
  try {
    const raw = await readFile(localLeadsPath, "utf8");
    return JSON.parse(raw) as LeadRecord[];
  } catch {
    return [];
  }
}

async function writeLocalLeads(leads: LeadRecord[]) {
  await mkdir(localDataDir, { recursive: true });
  await writeFile(localLeadsPath, JSON.stringify(leads, null, 2), "utf8");
}

export async function createLead(input: LeadInput): Promise<LeadRecord> {
  try {
    const lead = await prisma.lead.create({
      data: input,
    });

    return {
      ...lead,
      company: lead.company ?? undefined,
      budget: lead.budget ?? undefined,
      timeline: lead.timeline ?? undefined,
      createdAt: lead.createdAt.toISOString(),
      source: "postgres",
    };
  } catch {
    const localLeads = await readLocalLeads();
    const fallbackLead: LeadRecord = {
      id: crypto.randomUUID(),
      ...input,
      createdAt: new Date().toISOString(),
      source: "local-fallback",
    };
    localLeads.unshift(fallbackLead);
    await writeLocalLeads(localLeads);
    return fallbackLead;
  }
}

export async function listLeads(): Promise<LeadRecord[]> {
  try {
    const leads = await prisma.lead.findMany({
      orderBy: { createdAt: "desc" },
    });

    return leads.map((lead) => ({
      ...lead,
      company: lead.company ?? undefined,
      budget: lead.budget ?? undefined,
      timeline: lead.timeline ?? undefined,
      createdAt: lead.createdAt.toISOString(),
      source: "postgres",
    }));
  } catch {
    return readLocalLeads();
  }
}
