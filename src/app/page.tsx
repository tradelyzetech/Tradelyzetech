import Link from "next/link";
import { ArrowRight, ShieldCheck, Globe2, Award, MessageCircle } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { StoneShapeIcon } from "@/components/ui/StoneShapeIcons";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const SHAPES = ["round", "oval", "emerald", "cushion", "pear", "radiant", "marquise", "princess"];

export default function HomePage() {
  return (
    <div className="bg-pure-white text-ink">
      {/* Contrast Luxury Hero Preview (Phase 4 Design System Shell) */}
      <section className="relative bg-plum-noir text-pure-white">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-8 sm:py-32">
          <div className="max-w-2xl space-y-7">
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-pure-white/70">
              IGI &amp; GIA Certified Lab-Grown Diamonds
            </p>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-light leading-[1.06] tracking-tight">
              Pure White Light.
              <br />
              <span className="italic">Unmistakable</span> Contrast.
            </h1>
            <p className="max-w-lg text-sm sm:text-base leading-relaxed text-pure-white/75">
              {BRAND_CONFIG.description}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2.5 bg-pure-white px-8 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-plum-noir hover:bg-pearl transition-colors"
              >
                <span>Explore Collection</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 border border-pure-white/35 px-8 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-pure-white hover:bg-pure-white/10 transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Book Concierge</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Crisp Trust Strip */}
      <section className="border-b border-border-pearl bg-pearl">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 py-7 sm:grid-cols-3 sm:px-8">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 text-plum-noir shrink-0" />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink">
                Certified Purity
              </p>
              <p className="text-xs text-muted">
                Every stone laser-inscribed &amp; graded
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Globe2 className="h-5 w-5 text-plum-noir shrink-0" />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink">
                USA &amp; Canada Insured
              </p>
              <p className="text-xs text-muted">
                Country-wise USD &amp; CAD checkout
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Award className="h-5 w-5 text-plum-noir shrink-0" />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink">
                30-Day Returns
              </p>
              <p className="text-xs text-muted">
                Lifetime atelier care &amp; support
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Diamond Shape Preview Strip */}
      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-border-pearl pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-muted">
              Signature Cuts
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal text-ink">
              Shop by Diamond Shape
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-xs font-medium uppercase tracking-[0.18em] text-plum-noir underline underline-offset-4 hover:opacity-75"
          >
            View All Pieces
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          {SHAPES.map((shape) => (
            <Link
              key={shape}
              href={`/shop?shape=${shape}`}
              className="group flex flex-col items-center gap-3 rounded-sm border border-border-pearl bg-pure-white px-4 py-6 hover:border-plum-noir hover:bg-pearl transition-colors"
            >
              <StoneShapeIcon
                shapeId={shape}
                className="h-9 w-9 text-plum-noir group-hover:scale-105 transition-transform"
              />
              <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink">
                {shape}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
