"use client";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-start justify-center px-4 py-16">
      <h1 className="text-3xl font-semibold text-brand-text">Something went wrong</h1>
      <p className="mt-3 text-sm text-brand-muted">{error.message || "Unexpected runtime error."}</p>
      <button
        type="button"
        onClick={reset}
        className="mt-5 rounded-full bg-brand-accent px-5 py-2 text-sm font-semibold text-brand-card"
      >
        Try again
      </button>
    </main>
  );
}
