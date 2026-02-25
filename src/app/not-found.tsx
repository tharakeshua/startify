import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-start justify-center px-4 py-16">
      <p className="text-xs font-semibold tracking-[0.2em] text-brand-accent">404</p>
      <h1 className="mt-2 text-3xl font-semibold text-brand-text">Page not found</h1>
      <p className="mt-3 text-sm text-brand-muted">The page you requested does not exist or has moved.</p>
      <Link href="/" className="mt-5 rounded-full bg-brand-accent px-5 py-2 text-sm font-semibold text-brand-card">
        Back to home
      </Link>
    </main>
  );
}
