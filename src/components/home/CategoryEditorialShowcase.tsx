import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CollectionView } from "@/lib/catalog";
import { MediaImage } from "@/components/media/MediaImage";

export function CategoryEditorialShowcase({
  collections,
}: {
  collections: CollectionView[];
}) {
  if (collections.length === 0) return null;

  return (
    <section className="w-full bg-pearl py-16 md:py-24 px-4 sm:px-6 lg:px-8 xl:px-10 border-t border-border-pearl">
      <div className="flex flex-col items-start justify-between gap-4 border-b border-border-pearl pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-muted">
            Editorial Gallery
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-ink">
            Shop by Collection
          </h2>
        </div>
        <Link
          href="/shop"
          className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.18em] text-plum-noir underline underline-offset-4 hover:opacity-75"
        >
          <span>View All Pieces</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {collections.map((col) => (
          <Link
            key={col.id}
            href={`/shop?collection=${col.slug}`}
            className="group relative aspect-[4/3] w-full overflow-hidden border border-border-pearl bg-pure-white"
          >
            <MediaImage
              src={col.coverImageUrl}
              alt={col.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              transformWidth={820}
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-velvet-noir/85 via-velvet-noir/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-pure-white">
              <h3 className="font-serif text-2xl sm:text-3xl font-light">
                {col.name}
              </h3>
              <span className="mt-2 inline-flex items-center gap-1.5 text-[10.5px] font-medium uppercase tracking-[0.2em] text-pure-white/85 group-hover:text-pure-white">
                Explore <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
