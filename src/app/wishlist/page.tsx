import Link from "next/link";
import { Heart } from "lucide-react";

export default function WishlistPage() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-20 sm:py-24 text-center">
      <Heart className="mx-auto h-10 w-10 text-plum-noir stroke-[1.25] mb-5" />
      <p className="text-[11px] uppercase tracking-[0.24em] text-muted">
        Saved Favorites
      </p>
      <h1 className="mt-2 font-serif text-4xl font-light text-ink">
        Your Wishlist
      </h1>
      <p className="mt-3 text-sm text-muted max-w-md mx-auto">
        Sign in to curate your favorite lab-grown diamond designs across visits.
      </p>
      <div className="mt-8 flex justify-center gap-4">
        <Link
          href="/shop"
          className="bg-plum-noir px-8 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-pure-white hover:bg-velvet-noir"
        >
          Browse Collection
        </Link>
        <Link
          href="/account/login"
          className="border border-plum-noir px-8 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-plum-noir hover:bg-pearl"
        >
          Sign In
        </Link>
      </div>
    </div>
  );
}
