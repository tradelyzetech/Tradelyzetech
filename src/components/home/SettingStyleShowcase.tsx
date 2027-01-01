import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { SettingStyleView } from "@/lib/catalog";
import { MediaImage } from "@/components/media/MediaImage";

export function SettingStyleShowcase({
  styles,
}: {
  styles: SettingStyleView[];
}) {
  if (styles.length === 0) return null;

  return (
    <section className="w-full bg-pearl py-16 md:py-24 px-4 sm:px-6 lg:px-8 xl:px-10 border-t border-border-pearl">
      <div className="flex flex-col items-start justify-between gap-4 border-b border-border-pearl pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-muted">
            Architectural Mounts
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-ink">
            Signature Setting Styles
          </h2>
        </div>
        <Link
          href="/shop"
          className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.18em] text-plum-noir underline underline-offset-4 hover:opacity-75"
        >
          <span>Browse All Settings</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {styles.slice(0, 10).map((style) => (
          <Link
            key={style.id}
            href={`/shop?style=${style.slug}`}
            className="group overflow-hidden border border-border-pearl bg-pure-white hover:border-plum-noir transition-colors"
          >
            <div className="relative aspect-square w-full overflow-hidden bg-pearl">
              <MediaImage
                src={style.imageUrl}
                alt={style.name}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                transformWidth={520}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="px-4 py-3.5 text-center">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink group-hover:text-plum-noir">
                {style.name}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
