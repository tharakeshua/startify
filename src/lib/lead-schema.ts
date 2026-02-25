import { z } from "zod";

export const leadSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email(),
  company: z.string().max(160).optional(),
  projectType: z.string().min(1).max(80),
  budget: z.string().max(80).optional(),
  timeline: z.string().max(80).optional(),
  message: z.string().min(30).max(5000),
  consent: z.literal(true),
});

export type LeadRequest = z.infer<typeof leadSchema>;
