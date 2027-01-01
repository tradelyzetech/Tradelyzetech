import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATALOG_MEDIA } from "@/lib/constants";
import { MediaImage } from "@/components/media/MediaImage";

const FEATURED_SETTINGS = [
  {
    name: "Cathedral",
    slug: "cathedral",
    note: "Sculpted arches lifting the center diamond for regal light play.",
    image: CATALOG_MEDIA.p01White,
  },
  {
    name: "Hidden Halo",
    slug: "hidden-halo",
    note: "Clean solitaire silhouette crowned with an under-gallery pavé collar.",
    image: CATALOG_MEDIA.p02Yellow,
  },
  {
    name: "4-Prong Classic",
    slug: "4-prong",
    note: "Minimal claw architecture maximizing diamond surface brilliance.",
    image: CATALOG_MEDIA.p04White,
  },
  {
    name: "Flush Bezel",
    slug: "bezel",
    note: "Modern tailored gold rim designed for snag-free everyday comfort.",
    image: CATALOG_MEDIA.p06Yellow,
  },
  {
    name: "Micro Pavé",
    slug: "micro-pave",
    note: "Precision-set melee stones creating continuous, seamless shimmer.",
    image: CATALOG_MEDIA.microPaveWhite,
  },
  {
    name: "Knife Edge",
    slug: "knife-edge",
    note: "Tapered architectural band directing all focus toward the center cut.",
    image: CATALOG_MEDIA.knifeEdge,
  },
] as const;

export function SettingStyleShowcase() {
  return (
    <section className="w-full bg-pearl py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-t border-border-pearl select-none">
      <div className="w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-flex items-center gap-2 font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-plum-noir mb-3">
              <span className="w-5 h-[1px] bg-plum-noir" aria-hidden="true" />
              Architectural Mountings
            </span>
            <h2 className="font-cormorant font-normal text-[36px] sm:text-[44px] text-ink tracking-tight leading-tight">
              Find Your Setting Style
            </h2>
          </div>

          <Link
            href="/our-craft"
            className="inline-flex items-center gap-1.5 font-inter text-[11px] uppercase tracking-[1.8px] font-medium text-plum-noir hover:text-velvet-noir border-b border-plum-noir/40 pb-1 self-start md:self-auto transition-colors"
          >
            Inspect Bench Craftsmanship <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURED_SETTINGS.map((style) => (
            <Link
              key={style.slug}
              href={`/shop?setting_style=${style.slug}`}
              className="group bg-pure-white border border-border-pearl hover:border-plum-noir p-5 flex items-center gap-5 transition-all duration-300 hover:shadow-[0_12px_28px_rgba(22,8,18,0.06)]"
            >
              <div className="relative w-24 h-24 shrink-0 overflow-hidden bg-pearl border border-border-pearl">
                <MediaImage
                  src={style.image}
                  alt={style.name}
                  fill
                  sizes="96px"
                  transformWidth={240}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="min-w-0">
                <span className="font-inter text-[10px] uppercase tracking-[1.6px] text-plum-noir">
                  Setting Style
                </span>
                <h3 className="font-cormorant text-[24px] text-ink group-hover:text-plum-noir leading-snug transition-colors">
                  {style.name}
                </h3>
                <p className="font-inter font-light text-[12px] text-muted leading-[1.55] mt-1 line-clamp-2">
                  {style.note}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
