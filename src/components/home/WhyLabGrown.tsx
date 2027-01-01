import Link from "next/link";
import { Check, Gem, Leaf, Award, DollarSign, ArrowRight } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { EDITORIAL_MEDIA } from "@/lib/constants";
import { MediaImage } from "@/components/media/MediaImage";

const COMPARISON_ROWS = [
  {
    feature: "Physical & Optical Brilliance",
    lab: "100% Pure Carbon Diamond (10/10 Mohs)",
    mined: "100% Pure Carbon Diamond",
  },
  {
    feature: "Carat Size & Budget Value",
    lab: "Up to 40–50% Larger Carat Within Budget",
    mined: "Steep Mined Supply-Chain Markups",
  },
  {
    feature: "Provenance & Sustainability",
    lab: "Conflict-Free, Zero Earth Excavation",
    mined: "Complex Extraction Footprint",
  },
  {
    feature: "Independent Certification",
    lab: "Laser-Inscribed IGI & GIA Reports",
    mined: "GIA / IGI Grading Reports",
  },
] as const;

export function WhyLabGrown() {
  return (
    <section className="w-full bg-plum-noir text-pure-white py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-y border-pure-white/25 select-none">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Editorial Narrative & Proof Cards */}
        <div className="lg:col-span-5 space-y-6">
          <span className="inline-flex items-center gap-2 font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-pearl">
            <span className="w-5 h-[1px] bg-pure-white" aria-hidden="true" />
            The Smart Luxury Standard
          </span>

          <h2 className="font-cormorant font-normal text-[38px] sm:text-[46px] text-pure-white leading-[1.08] tracking-tight">
            Identical Brilliance.
            <span className="block italic text-pearl/85">
              Ethically Elevated.
            </span>
          </h2>

          <p className="font-inter font-light text-[14.5px] sm:text-[15.5px] text-pearl/80 leading-[1.78]">
            Grown above ground using advanced CVD and HPHT crystal synthesis,
            our diamonds share the exact atomic structure, fire, and hardness of
            earth-mined stones — paired with transparent provenance.
          </p>

          <div className="grid grid-cols-2 gap-3.5 pt-2">
            <div className="bg-velvet-noir border border-pure-white/25 p-4">
              <Gem className="w-4 h-4 text-pure-white mb-2 stroke-[1.5]" />
              <div className="font-cormorant text-[24px] font-normal text-pure-white">
                DEF / VS+
              </div>
              <div className="font-inter text-[11px] text-pearl/75">
                Top color &amp; clarity tier
              </div>
            </div>
            <div className="bg-velvet-noir border border-pure-white/25 p-4">
              <DollarSign className="w-4 h-4 text-pure-white mb-2 stroke-[1.5]" />
              <div className="font-cormorant text-[24px] font-normal text-pure-white">
                Up to 50%
              </div>
              <div className="font-inter text-[11px] text-pearl/75">
                More carat value vs. mined
              </div>
            </div>
            <div className="bg-velvet-noir border border-pure-white/25 p-4">
              <Leaf className="w-4 h-4 text-pure-white mb-2 stroke-[1.5]" />
              <div className="font-cormorant text-[24px] font-normal text-pure-white">
                100% Ethical
              </div>
              <div className="font-inter text-[11px] text-pearl/75">
                Recycled 14K/18K gold
              </div>
            </div>
            <div className="bg-velvet-noir border border-pure-white/25 p-4">
              <Award className="w-4 h-4 text-pure-white mb-2 stroke-[1.5]" />
              <div className="font-cormorant text-[24px] font-normal text-pure-white">
                IGI &amp; GIA
              </div>
              <div className="font-inter text-[11px] text-pearl/75">
                Laser-inscribed reports
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-3">
            <Link
              href="/why-lab-grown"
              className="inline-flex items-center gap-2 bg-pure-white text-plum-noir font-inter font-medium text-[11px] uppercase tracking-[1.8px] px-7 py-4 transition-colors duration-300 hover:bg-pearl"
            >
              Why Lab-Grown <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/certificate"
              className="inline-flex items-center gap-1.5 font-inter text-[11px] uppercase tracking-[1.6px] text-pure-white hover:text-pearl border-b border-pure-white/35 pb-1 transition-colors"
            >
              Verify Certification
            </Link>
          </div>
        </div>

        {/* Right Macro Photography + Pure White Comparison Card */}
        <div className="lg:col-span-7 space-y-6">
          <div className="grid grid-cols-12 gap-4">
            <div className="relative col-span-7 aspect-[16/10] overflow-hidden border border-pure-white/30">
              <MediaImage
                src={EDITORIAL_MEDIA.whyDiamondMacro}
                alt="Macro view of lab-grown diamond facets and fire"
                fill
                sizes="(max-width: 1024px) 60vw, 35vw"
                transformWidth={820}
                className="object-cover"
              />
            </div>
            <div className="relative col-span-5 aspect-[16/10] overflow-hidden border border-pure-white/30">
              <MediaImage
                src={EDITORIAL_MEDIA.certGirdleLoupe}
                alt="Gemological loupe inspecting IGI laser girdle inscription"
                fill
                sizes="(max-width: 1024px) 40vw, 25vw"
                transformWidth={640}
                className="object-cover"
              />
            </div>
          </div>

          <div className="bg-pure-white text-ink border border-pure-white/40 shadow-[0_20px_50px_rgba(0,0,0,0.28)] overflow-hidden">
            <div className="grid grid-cols-12 bg-velvet-noir text-pure-white px-6 py-4 text-[10.5px] font-inter font-semibold uppercase tracking-[1.6px]">
              <div className="col-span-4">Standard</div>
              <div className="col-span-4 text-pure-white">
                {BRAND_CONFIG.name}
              </div>
              <div className="col-span-4 text-pearl/65">Mined Diamond</div>
            </div>

            <div className="divide-y divide-border-pearl">
              {COMPARISON_ROWS.map((row) => (
                <div
                  key={row.feature}
                  className="grid grid-cols-12 gap-3 px-6 py-5 items-center text-[12.5px] sm:text-[13px] font-inter"
                >
                  <div className="col-span-12 sm:col-span-4 font-semibold text-ink">
                    {row.feature}
                  </div>
                  <div className="col-span-6 sm:col-span-4 flex items-start gap-2 text-plum-noir">
                    <Check className="w-4 h-4 text-plum-noir shrink-0 mt-0.5 stroke-[2.2]" />
                    <span className="font-medium leading-snug">{row.lab}</span>
                  </div>
                  <div className="col-span-6 sm:col-span-4 text-muted font-light leading-snug">
                    {row.mined}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
