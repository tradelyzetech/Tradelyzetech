import { Sparkles, Globe2, ShieldCheck } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { CURRENCIES } from "@/config/currency";

export default function HomePage() {
  return (
    <main className="min-h-svh flex flex-col items-center justify-center px-6 py-20 bg-ivory text-obsidian">
      <div className="max-w-2xl w-full text-center space-y-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-champagne bg-linen px-4 py-1.5 text-xs tracking-[0.2em] uppercase text-graphite">
          <Sparkles className="h-3.5 w-3.5 text-gold-accent" />
          <span>Phase 1 Foundation Ready</span>
        </div>

        <div className="space-y-4">
          <h1 className="font-serif text-5xl sm:text-6xl font-light tracking-tight">
            {BRAND_CONFIG.name}
          </h1>
          <p className="text-sm uppercase tracking-[0.25em] text-gold-accent">
            {BRAND_CONFIG.tagline}
          </p>
          <p className="text-base text-graphite max-w-lg mx-auto leading-relaxed">
            {BRAND_CONFIG.description}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
          <div className="rounded-xl border border-champagne bg-linen/60 p-5 text-left">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-graphite mb-2">
              <Globe2 className="h-4 w-4 text-emerald-atelier" />
              <span>Supported Markets</span>
            </div>
            <p className="text-sm font-medium text-obsidian">
              {CURRENCIES.US.label} &amp; {CURRENCIES.CA.label}
            </p>
          </div>

          <div className="rounded-xl border border-champagne bg-linen/60 p-5 text-left">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-graphite mb-2">
              <ShieldCheck className="h-4 w-4 text-emerald-atelier" />
              <span>Architecture</span>
            </div>
            <p className="text-sm font-medium text-obsidian">
              Next.js 16 · TypeScript · Tailwind v4 · Drizzle · ImageKit
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
