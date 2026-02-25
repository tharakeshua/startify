import Link from "next/link";

import { siteConfig } from "@/content/site-config";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-brand-border/60 bg-brand-bg/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-sm font-semibold tracking-wide text-brand-text">
          STARTIFY
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {siteConfig.nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-brand-muted hover:text-brand-text">
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href={siteConfig.primaryCta.href}
          data-track="header_primary_cta"
          className="rounded-full bg-brand-accent px-4 py-2 text-sm font-semibold text-brand-card hover:bg-brand-accent-soft hover:text-brand-dark"
        >
          {siteConfig.primaryCta.label}
        </Link>
      </div>
    </header>
  );
}
