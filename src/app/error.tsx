"use client";

import Link from "next/link";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex min-h-[60svh] max-w-2xl flex-col items-center justify-center px-6 py-24 text-center">
      <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-plum-noir">
        Temporary Interrupt
      </p>
      <h1 className="mt-4 font-serif text-4xl font-light text-ink">
        Something unexpected occurred
      </h1>
      <p className="mt-4 max-w-md text-sm text-muted leading-relaxed">
        Please try refreshing this page. If the issue persists, our concierge
        team is happy to assist you directly.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <button
          type="button"
          onClick={() => reset()}
          className="bg-plum-noir px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-pure-white hover:bg-velvet-noir transition-colors"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="border border-plum-noir px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-plum-noir hover:bg-pearl transition-colors"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
