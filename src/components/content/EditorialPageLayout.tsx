import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { MediaImage } from "@/components/media/MediaImage";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export interface EditorialBlock {
  eyebrow?: string;
  heading: string;
  paragraphs: string[];
  image: string;
  imageAlt: string;
  bullets?: string[];
}

interface EditorialPageLayoutProps {
  eyebrow: string;
  title: string;
  intro: string;
  heroImage: string;
  heroImageAlt: string;
  blocks: EditorialBlock[];
  ctaLabel?: string;
  ctaHref?: string;
}

export function EditorialPageLayout({
  eyebrow,
  title,
  intro,
  heroImage,
  heroImageAlt,
  blocks,
  ctaLabel = "Explore Collection",
  ctaHref = "/shop",
}: EditorialPageLayoutProps) {
  return (
    <div className="w-full bg-pure-white text-ink">
      {/* Split Luxury Hero */}
      <section className="w-full bg-plum-noir text-pure-white">
        <div className="grid w-full grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-center px-4 sm:px-6 lg:px-10 xl:px-14 py-16 lg:py-24 lg:col-span-6 space-y-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-pure-white/70">
              {eyebrow}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.06]">
              {title}
            </h1>
            <p className="max-w-xl text-sm sm:text-base leading-relaxed text-pure-white/80">
              {intro}
            </p>
            <div className="flex flex-wrap gap-3 pt-3">
              <Link
                href={ctaHref}
                className="inline-flex items-center gap-2 bg-pure-white px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-plum-noir hover:bg-pearl transition-colors"
              >
                <span>{ctaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-pure-white/35 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-pure-white hover:bg-pure-white/10 transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Concierge</span>
              </a>
            </div>
          </div>

          <div className="relative min-h-[320px] lg:min-h-[480px] lg:col-span-6 overflow-hidden border-t border-pure-white/15 lg:border-t-0 lg:border-l">
            <MediaImage
              src={heroImage}
              alt={heroImageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              transformWidth={1280}
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Alternating Image-Story Blocks */}
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-16 md:py-24 space-y-20 md:space-y-28">
        {blocks.map((block, idx) => {
          const reversed = idx % 2 === 1;
          return (
            <section
              key={block.heading}
              className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16"
            >
              <div
                className={`relative aspect-[4/3] w-full overflow-hidden border border-border-pearl bg-pearl lg:col-span-6 ${
                  reversed ? "lg:order-2" : ""
                }`}
              >
                <MediaImage
                  src={block.image}
                  alt={block.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  transformWidth={1100}
                  className="object-cover"
                />
              </div>

              <div
                className={`space-y-5 lg:col-span-6 ${
                  reversed ? "lg:order-1" : ""
                }`}
              >
                {block.eyebrow ? (
                  <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-plum-noir">
                    {block.eyebrow}
                  </p>
                ) : null}
                <h2 className="font-serif text-3xl sm:text-4xl font-light leading-tight text-ink">
                  {block.heading}
                </h2>
                <div className="space-y-3 text-sm leading-relaxed text-muted">
                  {block.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                {block.bullets?.length ? (
                  <ul className="space-y-2 pt-2 text-sm text-ink">
                    {block.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-plum-noir" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </section>
          );
        })}
      </div>

      {/* Bottom CTA Band */}
      <section className="w-full border-t border-border-pearl bg-pearl px-4 sm:px-6 lg:px-8 xl:px-10 py-14">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-plum-noir">
              Private Consultation
            </p>
            <h3 className="mt-1 font-serif text-3xl font-light text-ink">
              Ready to find your timeless piece?
            </h3>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href={ctaHref}
              className="inline-flex items-center gap-2 bg-plum-noir px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-pure-white hover:bg-velvet-noir transition-colors"
            >
              <span>{ctaLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-plum-noir px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-plum-noir hover:bg-pure-white transition-colors"
            >
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
