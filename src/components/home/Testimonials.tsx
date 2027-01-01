import Link from "next/link";
import { MessageCircle, Star } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const STORIES = [
  {
    name: "Hannah M.",
    city: "Austin, TX",
    piece: "Classic Oval Solitaire Ring",
    quote:
      "The oval solitaire arrived in a velvet ring box with its full IGI dossier. It outshines everything we tried in retail showrooms.",
  },
  {
    name: "Daniel K.",
    city: "Toronto, ON",
    piece: "Radiant Hidden Halo Ring",
    quote:
      "Transparent CAD pricing, fast insured express delivery across the border, and personal WhatsApp guidance for sizing.",
  },
  {
    name: "Priya R.",
    city: "Seattle, WA",
    piece: "Four-Prong Tennis Bracelet",
    quote:
      "Every stone catches light identically—smooth clasp, zero flipping, and unmistakable heirloom quality.",
  },
];

export function Testimonials() {
  return (
    <>
      <section className="w-full bg-pure-white py-16 md:py-24 px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="mb-12 text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-muted">
            Verified Collectors
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-ink">
            Loved Across USA &amp; Canada
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {STORIES.map((story) => (
            <blockquote
              key={story.name}
              className="flex flex-col justify-between border border-border-pearl bg-pearl p-8"
            >
              <div>
                <div className="mb-5 flex gap-1">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-3.5 w-3.5 fill-plum-noir text-plum-noir"
                    />
                  ))}
                </div>
                <p className="font-serif text-xl sm:text-2xl font-light italic leading-relaxed text-ink">
                  &ldquo;{story.quote}&rdquo;
                </p>
              </div>
              <footer className="mt-8 border-t border-border-pearl pt-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-plum-noir">
                  {story.name}
                </p>
                <p className="mt-0.5 text-[11px] text-muted">
                  {story.city} · {story.piece}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* Concierge CTA Strip */}
      <section className="w-full bg-pearl border-t border-border-pearl py-12 md:py-16 px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-plum-noir">
              Private Diamond Concierge
            </p>
            <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-light text-ink">
              Need guidance choosing the right cut, carat, or ring size?
            </h3>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-plum-noir px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-pure-white hover:bg-velvet-noir transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chat on WhatsApp</span>
            </a>
            <Link
              href="/contact"
              className="border border-plum-noir px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-plum-noir hover:bg-pure-white transition-colors"
            >
              Send Inquiry
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
