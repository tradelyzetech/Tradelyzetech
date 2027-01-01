import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATALOG_MEDIA, EDITORIAL_MEDIA } from "@/lib/constants";
import { MediaImage } from "@/components/media/MediaImage";

export function BespokeLookbook() {
  return (
    <section className="w-full bg-velvet-noir text-pure-white py-16 md:py-24 px-4 sm:px-6 lg:px-8 xl:px-10 border-y border-pure-white/10">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Left Copy */}
        <div className="lg:col-span-5 space-y-6">
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-pure-white/65">
            Bridal &amp; Bespoke Lookbook
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-light leading-[1.08]">
            One-of-One Pieces,
            <br />
            <span className="italic">Designed Around You</span>
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-pure-white/75">
            From your initial inspiration photo to photorealistic 3D CAD
            renders and microscopic hand setting — our jewelers craft heirloom
            solitaires and bridal suites tailored precisely to your vision.
          </p>
          <div className="grid grid-cols-2 gap-4 pt-2">
            {[
              { num: "01", title: "Stone Selection", note: "Curated IGI/GIA stones" },
              { num: "02", title: "3D CAD Approval", note: "Preview before casting" },
              { num: "03", title: "Master Setting", note: "Micro-pavé precision" },
              { num: "04", title: "Insured Air", note: "Doorstep US & CA" },
            ].map((s) => (
              <div key={s.num} className="border border-pure-white/15 p-4">
                <p className="font-serif text-xl text-pure-white/60">{s.num}</p>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em]">
                  {s.title}
                </p>
                <p className="mt-0.5 text-xs text-pure-white/65">{s.note}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/custom-order"
              className="inline-flex items-center gap-2 bg-pure-white px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-velvet-noir hover:bg-pearl transition-colors"
            >
              <span>Start Custom Order</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/our-craft"
              className="border border-pure-white/35 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-pure-white hover:bg-pure-white/10 transition-colors"
            >
              Our Craft
            </Link>
          </div>
        </div>

        {/* Right Editorial Image Collage */}
        <div className="lg:col-span-7 grid grid-cols-2 gap-4">
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-pure-white/15">
            <MediaImage
              src={CATALOG_MEDIA.p10Bridal1}
              alt="Signature bridal diamond suite"
              fill
              sizes="(max-width: 1024px) 50vw, 30vw"
              transformWidth={900}
              className="object-cover"
            />
          </div>
          <div className="grid grid-rows-2 gap-4">
            <div className="relative w-full overflow-hidden border border-pure-white/15">
              <MediaImage
                src={EDITORIAL_MEDIA.craftSettingMacro}
                alt="Master diamond hand setting"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                transformWidth={760}
                className="object-cover"
              />
            </div>
            <div className="relative w-full overflow-hidden border border-pure-white/15">
              <MediaImage
                src={EDITORIAL_MEDIA.aboutWear}
                alt="Lab-grown diamond jewelry worn"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                transformWidth={760}
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
