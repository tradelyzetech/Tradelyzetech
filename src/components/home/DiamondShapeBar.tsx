import Link from "next/link";
import { DIAMOND_SHAPE_CATALOG } from "@/lib/constants";
import { StoneShapeIcon } from "@/components/ui/StoneShapeIcons";

export function DiamondShapeBar() {
  return (
    <section className="w-full bg-pure-white py-16 md:py-24 px-4 sm:px-6 lg:px-8 xl:px-10 border-t border-border-pearl">
      <div className="flex flex-col items-start justify-between gap-4 border-b border-border-pearl pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-muted">
            Sculpted Silhouettes
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-ink">
            Shop by Diamond Shape
          </h2>
        </div>
        <Link
          href="/learn"
          className="text-xs font-medium uppercase tracking-[0.18em] text-plum-noir underline underline-offset-4 hover:opacity-75"
        >
          Diamond Cut Guide
        </Link>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {DIAMOND_SHAPE_CATALOG.map((shape) => (
          <Link
            key={shape.slug}
            href={`/shop?shape=${shape.slug}`}
            className="group flex flex-col items-center gap-3 border border-border-pearl bg-pure-white px-4 py-7 hover:border-plum-noir hover:bg-plum-noir hover:text-pure-white transition-colors"
          >
            <StoneShapeIcon
              shapeId={shape.slug}
              className="h-10 w-10 text-plum-noir group-hover:text-pure-white transition-colors"
            />
            <span className="text-[11px] font-medium uppercase tracking-[0.18em]">
              {shape.name}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
