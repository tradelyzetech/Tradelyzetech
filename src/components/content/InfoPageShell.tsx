import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export interface InfoSection {
  heading: string;
  body: string[];
}

interface InfoPageShellProps {
  eyebrow: string;
  title: string;
  intro: string;
  sections: InfoSection[];
  ctaLabel?: string;
  ctaHref?: string;
}

export function InfoPageShell({
  eyebrow,
  title,
  intro,
  sections,
  ctaLabel = "Explore Collection",
  ctaHref = "/shop",
}: InfoPageShellProps) {
  return (
    <div className="bg-pure-white text-ink">
      <section className="bg-plum-noir text-pure-white">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-14 sm:py-20">
          <div className="max-w-4xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-pure-white/70">
            {eyebrow}
          </p>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-light leading-tight">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-pure-white/80">
            {intro}
          </p>
        </div>
        </div>
      </section>

      <section className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-12 sm:py-16">
        <div className="max-w-4xl space-y-12">
        {sections.map((section) => (
          <div
            key={section.heading}
            className="border-b border-border-pearl pb-10 last:border-b-0"
          >
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-ink">
              {section.heading}
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
              {section.body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        ))}

        <div className="flex flex-wrap items-center gap-4 border border-border-pearl bg-pearl p-8">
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
            className="inline-flex items-center gap-2 border border-plum-noir px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-plum-noir hover:bg-pure-white transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Speak With Concierge</span>
          </a>
        </div>
        </div>
      </section>
    </div>
  );
}
