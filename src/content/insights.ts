export type InsightPost = {
  slug: string;
  title: string;
  summary: string;
  publishedAt: string;
  category: "Cost" | "Conversion" | "Operations";
};

export const insightPosts: InsightPost[] = [
  {
    slug: "website-design-cost-dubai-2026",
    title: "Website Design Cost in Dubai (2026): What Actually Drives the Range",
    summary:
      "A practical breakdown of scope, speed, and complexity factors that move project budgets up or down.",
    publishedAt: "2026-02-25",
    category: "Cost",
  },
  {
    slug: "expo-to-digital-conversion-playbook",
    title: "Expo-to-Digital Conversion Playbook for Better Lead Quality",
    summary:
      "How to connect booth experience, QR journeys, and follow-up assets so event spend becomes measurable pipeline.",
    publishedAt: "2026-02-25",
    category: "Conversion",
  },
  {
    slug: "vendor-selection-checklist-dubai",
    title: "How to Choose a Reliable Design Partner in Dubai",
    summary:
      "A buyer-side checklist focused on process clarity, communication quality, and delivery reliability.",
    publishedAt: "2026-02-25",
    category: "Operations",
  },
];
