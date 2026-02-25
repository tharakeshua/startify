"use client";

import { useEffect } from "react";
import { trackClientEvent } from "@/lib/client-analytics";

export function AnalyticsBootstrap() {
  useEffect(() => {
    trackClientEvent("page_view", { path: window.location.pathname });

    const clickListener = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const trackedElement = target?.closest("[data-track]");
      if (!trackedElement) return;

      const name = trackedElement.getAttribute("data-track");
      trackClientEvent("cta_click", {
        name,
        path: window.location.pathname,
      });
    };

    const scrollMilestones = new Set<number>();
    const milestones = [25, 50, 75, 100];

    const scrollListener = () => {
      const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (documentHeight <= 0) return;
      const progress = Math.round((window.scrollY / documentHeight) * 100);

      milestones.forEach((milestone) => {
        if (progress >= milestone && !scrollMilestones.has(milestone)) {
          scrollMilestones.add(milestone);
          trackClientEvent("scroll_depth", { milestone, path: window.location.pathname });
        }
      });
    };

    window.addEventListener("click", clickListener);
    window.addEventListener("scroll", scrollListener, { passive: true });

    return () => {
      window.removeEventListener("click", clickListener);
      window.removeEventListener("scroll", scrollListener);
    };
  }, []);

  return null;
}
