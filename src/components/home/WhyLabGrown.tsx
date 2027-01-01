import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { EDITORIAL_MEDIA } from "@/lib/constants";
import { MediaImage } from "@/components/media/MediaImage";

export function WhyLabGrown() {
  return (
    <section className="w-full bg-plum-noir text-pure-white py-16 md:py-24 px-4 sm:px-6 lg:px-8 xl:px-10 border-y border-pure-white/10">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6 grid grid-cols-2 gap-4">
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-pure-white/15">
            <MediaImage
              src={EDITORIAL_MEDIA.whyDiamondMacro}
              alt="Macro view of certified lab-grown diamond"
              fill
              sizes="(max-width: 1024px) 50vw, 25vw"
              transformWidth={800}
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-pure-white/15 mt-8">
            <MediaImage
              src={EDITORIAL_MEDIA.certFolioRing}
              alt="IGI & GIA certification folio with diamond ring"
              fill
              sizes="(max-width: 1024px) 50vw, 25vw"
              transformWidth={800}
              className="object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-6 space-y-6">
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-pure-white/70">
            Certified Provenance
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-light leading-[1.08]">
            Identical Brilliance.
            <br />
            <span className="italic">Conscious</span> Origin.
          </h2>
          <p className="max-w-lg text-sm leading-relaxed text-pure-white/80">
            Optically, chemically, and physically identical to mined diamonds —
            graded by the exact same independent laboratories (IGI &amp; GIA)
            with complete laser-inscribed traceability.
          </p>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 pt-1">
            {[
              "100% real carbon crystal diamonds",
              "IGI & GIA laser-inscribed reports",
              "Conflict-free, traceable creation",
              "Direct atelier pricing — zero retail markup",
            ].map((point) => (
              <div
                key={point}
                className="flex items-start gap-2.5 border border-pure-white/15 p-4"
              >
                <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-pure-white mt-0.5" />
                <p className="text-xs leading-relaxed text-pure-white/90">{point}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/why-lab-grown"
              className="inline-flex items-center gap-2 bg-pure-white px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-plum-noir hover:bg-pearl transition-colors"
            >
              <span>Why Lab-Grown</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/certificate"
              className="border border-pure-white/35 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-pure-white hover:bg-pure-white/10 transition-colors"
            >
              Certification Guide
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
