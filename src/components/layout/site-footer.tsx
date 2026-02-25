import Link from "next/link";

import { siteConfig } from "@/content/site-config";

export function SiteFooter() {
  return (
    <footer className="border-t border-brand-border/35 bg-brand-light">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-3">
            <p className="text-xs font-semibold tracking-[0.2em] text-brand-dark-muted">{siteConfig.name}</p>
            <p className="text-sm text-brand-dark-muted">
              Brand Experience Studio in Dubai for digital and physical systems that convert.
            </p>
          </div>
          <div className="space-y-2">
            <p className="text-sm font-semibold text-brand-dark">Contact</p>
            <p className="text-sm text-brand-dark-muted">{siteConfig.location}</p>
            <a className="block text-sm text-brand-dark-muted hover:text-brand-accent" href={`mailto:${siteConfig.email}`}>
              {siteConfig.email}
            </a>
            <p className="text-sm text-brand-dark-muted">{siteConfig.phone}</p>
          </div>
          <div className="space-y-2">
            <p className="text-sm font-semibold text-brand-dark">Explore</p>
            <div className="flex flex-col gap-1">
              {siteConfig.nav.map((item) => (
                <Link key={item.href} href={item.href} className="text-sm text-brand-dark-muted hover:text-brand-accent">
                  {item.label}
                </Link>
              ))}
              <Link href="/privacy" className="text-sm text-brand-dark-muted hover:text-brand-accent">
                Privacy
              </Link>
            </div>
          </div>
        </div>
        <div className="border-t border-brand-border/35 pt-5 text-xs text-brand-dark-muted">
          <p>© {new Date().getFullYear()} Startify. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
