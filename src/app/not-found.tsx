import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60svh] max-w-2xl flex-col items-center justify-center px-6 py-24 text-center">
      <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-plum-noir">
        404 · Page Not Found
      </p>
      <h1 className="mt-4 font-serif text-4xl sm:text-5xl font-light text-ink">
        This piece has moved or is no longer available
      </h1>
      <p className="mt-4 max-w-md text-sm text-muted leading-relaxed">
        Explore our current collection of certified lab-grown diamond rings,
        earrings, necklaces, and bespoke creations.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 bg-plum-noir px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-pure-white hover:bg-velvet-noir transition-colors"
        >
          <span>Shop Collection</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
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
