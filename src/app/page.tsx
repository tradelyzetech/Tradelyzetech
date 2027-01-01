import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Globe2,
  Award,
  MessageCircle,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import {
  getActiveCollections,
  getFeaturedProducts,
  getHomepageSettings,
  getVisibleSettingStyles,
} from "@/lib/catalog";
import { ProductCard } from "@/components/shop/ProductCard";
import { StoneShapeIcon } from "@/components/ui/StoneShapeIcons";
import { Hero } from "@/components/home/Hero";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const revalidate = 300;

const SHAPES = [
  "round",
  "oval",
  "emerald",
  "cushion",
  "pear",
  "radiant",
  "marquise",
  "princess",
];

const CLIENT_STORIES = [
  {
    name: "Hannah M.",
    city: "Austin, TX",
    quote:
      "The oval solitaire arrived in a velvet box with the full IGI dossier. It outshines everything we tried in retail showrooms.",
  },
  {
    name: "Daniel K.",
    city: "Toronto, ON",
    quote:
      "Transparent CAD pricing, fast insured delivery across the border, and personal WhatsApp guidance for ring sizing.",
  },
  {
    name: "Priya R.",
    city: "Seattle, WA",
    quote:
      "The craftsmanship of the hidden halo is extraordinary—zero snags, crisp prongs, and unmistakable brilliance.",
  },
];

export default async function HomePage() {
  const [featuredProducts, collections, settingStyles, settings] =
    await Promise.all([
      getFeaturedProducts(6),
      getActiveCollections(),
      getVisibleSettingStyles(),
      getHomepageSettings(),
    ]);

  const hero = settings?.heroConfig || {};

  return (
    <div className="bg-pure-white text-ink">
      {/* 1. Full-Bleed Cinematic Atelier Film (ImageKit CDN + Backup Poster) */}
      <Hero />

      {/* SEO Editorial Intro Strip (Pure White × Imperial Plum Noir) */}
      <section className="w-full bg-plum-noir text-pure-white border-b border-pure-white/10">
        <div className="w-full flex flex-col gap-6 px-4 sm:px-6 lg:px-8 xl:px-10 py-10 md:py-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <p className="inline-flex items-center gap-2 text-[10.5px] font-medium uppercase tracking-[0.26em] text-pure-white/70">
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {hero.eyebrow || "IGI & GIA Certified Lab-Grown Diamonds"}
              </span>
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light leading-tight tracking-tight">
              {hero.heading || "Pure White Light. Unmistakable Contrast."}
            </h1>
            <p className="text-xs sm:text-sm leading-relaxed text-pure-white/75">
              {hero.subheading || BRAND_CONFIG.description}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href={hero.ctaHref || "/shop"}
              className="inline-flex items-center gap-2.5 bg-pure-white px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-plum-noir hover:bg-pearl transition-colors"
            >
              <span>{hero.ctaLabel || "Explore Collection"}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 border border-pure-white/35 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-pure-white hover:bg-pure-white/10 transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Book Concierge</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. Provenance Trust Bar */}
      <section className="border-b border-border-pearl bg-pearl">
        <div className="w-full grid grid-cols-1 gap-6 px-4 sm:px-6 lg:px-8 xl:px-10 py-7 sm:grid-cols-3">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 text-plum-noir shrink-0" />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink">
                Certified Purity
              </p>
              <p className="text-xs text-muted">
                Every stone laser-inscribed &amp; independently graded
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
                Lifetime atelier care &amp; prong inspection
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Signature Collection (Live DB + Dynamic Pricing) */}
      <section className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-16 md:py-24">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-border-pearl pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-muted">
              Curated Icons
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal text-ink">
              Signature Collection
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.18em] text-plum-noir underline underline-offset-4 hover:opacity-75"
          >
            <span>Shop All Jewelry</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. Bespoke Lookbook Banner (Velvet Noir Contrast) */}
      <section className="bg-velvet-noir text-pure-white">
        <div className="w-full grid grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:px-8 xl:px-10 py-16 md:py-24 lg:grid-cols-2">
          <div className="space-y-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-pure-white/65">
              Bespoke Atelier
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-light leading-tight">
              Designed Around Your Story
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-pure-white/75">
              Share a sketch, inspiration photo, or diamond preference. Our
              master jewelers craft one-of-one engagement rings and heirloom
              pieces in 14K, 18K gold, or 950 platinum.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/custom-order"
                className="bg-pure-white px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-velvet-noir hover:bg-pearl transition-colors"
              >
                Start Custom Order
              </Link>
              <Link
                href="/our-craft"
                className="border border-pure-white/35 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-pure-white hover:bg-pure-white/10 transition-colors"
              >
                Explore Our Craft
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { step: "01", title: "Consultation", note: "Shape, carat & budget guidance" },
              { step: "02", title: "CAD Preview", note: "3D renders before casting" },
              { step: "03", title: "Hand Setting", note: "Master prong craftsmanship" },
              { step: "04", title: "Insured Delivery", note: "Express air to USA & Canada" },
            ].map((item) => (
              <div
                key={item.step}
                className="border border-pure-white/15 bg-pure-white/[0.03] p-5"
              >
                <p className="font-serif text-2xl text-pure-white/60">
                  {item.step}
                </p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em]">
                  {item.title}
                </p>
                <p className="mt-1 text-xs text-pure-white/65">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Collections Editorial Grid */}
      {collections.length > 0 ? (
        <section className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-16 md:py-24">
          <div className="border-b border-border-pearl pb-6">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-muted">
              Curated Categories
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal text-ink">
              Explore by Collection
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {collections.map((col) => (
              <Link
                key={col.id}
                href={`/shop?collection=${col.slug}`}
                className="group flex flex-col justify-between border border-border-pearl bg-pearl p-8 hover:border-plum-noir hover:bg-plum-noir hover:text-pure-white transition-colors"
              >
                <div>
                  <h3 className="font-serif text-2xl font-normal">
                    {col.name}
                  </h3>
                  {col.description ? (
                    <p className="mt-2 text-xs leading-relaxed text-muted group-hover:text-pure-white/75">
                      {col.description}
                    </p>
                  ) : null}
                </div>
                <span className="mt-8 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em]">
                  Discover <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {/* 6. Shop by Diamond Shape */}
      <section className="border-y border-border-pearl bg-pearl">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-16 md:py-24">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-muted">
                Signature Cuts
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal text-ink">
                Shop by Diamond Shape
              </h2>
            </div>
            <Link
              href="/learn"
              className="text-xs font-medium uppercase tracking-[0.18em] text-plum-noir underline underline-offset-4 hover:opacity-75"
            >
              Diamond Education Guide
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
            {SHAPES.map((shape) => (
              <Link
                key={shape}
                href={`/shop?shape=${shape}`}
                className="group flex flex-col items-center gap-3 border border-border-pearl bg-pure-white px-4 py-6 hover:border-plum-noir hover:bg-plum-noir hover:text-pure-white transition-colors"
              >
                <StoneShapeIcon
                  shapeId={shape}
                  className="h-9 w-9 text-plum-noir group-hover:text-pure-white transition-colors"
                />
                <span className="text-[11px] font-medium uppercase tracking-[0.16em]">
                  {shape}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Setting Styles */}
      {settingStyles.length > 0 ? (
        <section className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-16 md:py-24">
          <div className="border-b border-border-pearl pb-6">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-muted">
              Architectural Mounts
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal text-ink">
              Signature Setting Styles
            </h2>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {settingStyles.map((style) => (
              <Link
                key={style.id}
                href={`/shop?style=${style.slug}`}
                className="border border-border-pearl bg-pure-white px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-ink hover:border-plum-noir hover:bg-plum-noir hover:text-pure-white transition-colors"
              >
                {style.name}
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {/* 8. Why Lab-Grown Diamonds */}
      <section className="bg-plum-noir text-pure-white">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-16 md:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
            <div className="space-y-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-pure-white/70">
                Modern Luxury
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-light leading-tight">
                Identical Fire.
                <br />
                Conscious Origin.
              </h2>
              <p className="max-w-lg text-sm leading-relaxed text-pure-white/75">
                Lab-grown diamonds are optically, chemically, and physically
                identical to mined diamonds—graded by the exact same independent
                institutes (IGI &amp; GIA), with complete origin transparency.
              </p>
              <Link
                href="/why-lab-grown"
                className="inline-flex items-center gap-2 border border-pure-white/35 px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-pure-white hover:bg-pure-white hover:text-plum-noir transition-colors"
              >
                <span>Learn Why Lab-Grown</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                "100% real carbon diamonds",
                "IGI & GIA laser-inscribed grading",
                "Conflict-free, traceable creation",
                "Direct atelier pricing — no retail markup",
              ].map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-3 border border-pure-white/15 p-5"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-pure-white/80 mt-0.5" />
                  <p className="text-sm text-pure-white/90">{point}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. Client Stories */}
      <section className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-16 md:py-24">
        <div className="text-center max-w-xl mx-auto">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-muted">
            Verified Collectors
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal text-ink">
            Loved Across North America
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CLIENT_STORIES.map((story) => (
            <blockquote
              key={story.name}
              className="flex flex-col justify-between border border-border-pearl bg-pearl p-7"
            >
              <p className="font-serif text-xl leading-relaxed text-ink italic">
                &ldquo;{story.quote}&rdquo;
              </p>
              <footer className="mt-6 pt-4 border-t border-border-pearl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-plum-noir">
                  {story.name}
                </p>
                <p className="text-[11px] text-muted mt-0.5">{story.city}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>
    </div>
  );
}
