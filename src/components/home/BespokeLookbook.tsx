import Link from "next/link";
import { ArrowRight, Compass, Gem, Calendar } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { EDITORIAL_MEDIA } from "@/lib/constants";
import { MediaImage } from "@/components/media/MediaImage";

const BESPOKE_PATHWAYS = [
  {
    number: "01",
    icon: Compass,
    title: "Design Your Own Ring",
    description:
      "Pair your ideal diamond cut, carat weight, and 14K, 18K, or Platinum mounting with our bespoke studio team.",
    href: "/custom-order",
    cta: "Start Bespoke Inquiry",
  },
  {
    number: "02",
    icon: Gem,
    title: "Matched Bridal Silhouettes",
    description:
      "Flush-fitting cathedral solitaires and micro-pavé bands crafted together for effortless daily alignment.",
    href: "/shop?category=sets",
    cta: "Explore Bridal Sets",
  },
  {
    number: "03",
    icon: Calendar,
    title: "Private Virtual Concierge",
    description:
      "Receive guided IGI/GIA stone recommendations, carat proportions, and US & CA ring sizing advice one-on-one.",
    href: "/contact",
    cta: "Connect with Concierge",
  },
] as const;

export function BespokeLookbook() {
  return (
    <section className="w-full bg-velvet-noir text-pure-white py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-y border-pure-white/20 select-none overflow-hidden">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Editorial Narrative & Pathways */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2.5 bg-plum-noir border border-pure-white/30 px-3.5 py-1.5 mb-6">
            <span
              className="w-1.5 h-1.5 rounded-full bg-pure-white"
              aria-hidden="true"
            />
            <span className="font-inter text-[10px] uppercase tracking-[0.22em] text-pearl font-medium">
              Bespoke Atelier &amp; Private Styling
            </span>
          </div>

          <h2 className="font-cormorant text-[40px] sm:text-[50px] lg:text-[56px] leading-[1.04] font-normal text-pure-white tracking-tight">
            Crafted for Milestones.
            <span className="block italic text-pearl/85 mt-1">
              Tailored to Your Vision.
            </span>
          </h2>

          <p className="font-inter font-light text-[14.5px] sm:text-[15.5px] leading-[1.75] text-pearl/80 max-w-xl mt-5">
            From custom engagement rings built around an IGI-certified center
            stone to matched bridal stacks, every {BRAND_CONFIG.name} piece is
            finished to order in recycled solid gold and 950 platinum.
          </p>

          {/* 3 Architectural Pathways */}
          <div className="mt-9 border-t border-pure-white/10 divide-y divide-pure-white/10">
            {BESPOKE_PATHWAYS.map((pathway) => {
              const Icon = pathway.icon;
              return (
                <Link
                  key={pathway.number}
                  href={pathway.href}
                  className="group py-5 flex items-start justify-between gap-5 transition-colors hover:bg-pure-white/[0.03] px-2 -mx-2"
                >
                  <div className="flex items-start gap-4">
                    <span className="font-cormorant text-[22px] text-pure-white/80 leading-none pt-0.5">
                      {pathway.number}
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4 text-pure-white/85 stroke-[1.5]" />
                        <h3 className="font-cormorant text-[23px] font-normal text-pure-white group-hover:text-pearl transition-colors">
                          {pathway.title}
                        </h3>
                      </div>
                      <p className="font-inter font-light text-[13px] text-pearl/65 leading-[1.6] mt-1 max-w-md">
                        {pathway.description}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 font-inter text-[10.5px] uppercase tracking-[1.6px] text-pure-white shrink-0 pt-1.5 group-hover:translate-x-1 transition-transform">
                    {pathway.cta}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Right Editorial Layered Lookbook Composition */}
        <div className="lg:col-span-6 relative">
          <div className="relative lg:pl-8">
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-pure-white/25 bg-plum-noir">
              <MediaImage
                src={EDITORIAL_MEDIA.aboutWear}
                alt={`Editorial model wearing ${BRAND_CONFIG.name} lab-grown diamond jewelry`}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                transformWidth={1000}
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-velvet-noir/70 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Secondary Inset Atelier Craft Frame */}
            <div className="hidden sm:block sm:w-[48%] lg:w-[46%] mt-5 sm:mt-0 sm:absolute sm:-bottom-6 sm:left-0 bg-plum-noir border border-pure-white/35 p-2 shadow-[0_24px_48px_rgba(0,0,0,0.45)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <MediaImage
                  src={EDITORIAL_MEDIA.craftFinishedArtistry}
                  alt={`Mirror-polished solid gold diamond setting crafted by ${BRAND_CONFIG.name}`}
                  fill
                  sizes="420px"
                  transformWidth={640}
                  className="object-cover"
                />
              </div>
              <div className="px-2 pt-2.5 pb-1 flex items-center justify-between">
                <span className="font-inter text-[10px] uppercase tracking-[1.6px] text-pearl">
                  Hand-Set Architecture
                </span>
                <Link
                  href="/our-craft"
                  className="font-inter text-[10px] uppercase tracking-[1.4px] text-pure-white hover:text-pearl underline underline-offset-4"
                >
                  Studio Craft
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
