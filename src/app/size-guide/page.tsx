import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle, ArrowRight } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Ring Size Guide (USA & Canada)",
  description: `Find your exact USA & Canada ring size with ${BRAND_CONFIG.name}'s millimeter diameter and circumference conversion chart.`,
  alternates: { canonical: "/size-guide" },
};

const US_CA_SIZES = [
  { size: "4", diameterMm: "14.9", circumferenceMm: "46.8", notes: "Petite" },
  { size: "4.5", diameterMm: "15.3", circumferenceMm: "48.0", notes: "—" },
  { size: "5", diameterMm: "15.7", circumferenceMm: "49.3", notes: "Common" },
  { size: "5.5", diameterMm: "16.1", circumferenceMm: "50.6", notes: "—" },
  { size: "6", diameterMm: "16.5", circumferenceMm: "51.9", notes: "Most popular" },
  { size: "6.5", diameterMm: "16.9", circumferenceMm: "53.1", notes: "—" },
  { size: "7", diameterMm: "17.3", circumferenceMm: "54.4", notes: "Most popular" },
  { size: "7.5", diameterMm: "17.7", circumferenceMm: "55.7", notes: "—" },
  { size: "8", diameterMm: "18.1", circumferenceMm: "57.0", notes: "Common" },
  { size: "8.5", diameterMm: "18.5", circumferenceMm: "58.3", notes: "—" },
  { size: "9", diameterMm: "19.0", circumferenceMm: "59.5", notes: "—" },
  { size: "9.5", diameterMm: "19.4", circumferenceMm: "60.8", notes: "—" },
  { size: "10", diameterMm: "19.8", circumferenceMm: "62.1", notes: "Standard large" },
] as const;

export default function SizeGuidePage() {
  return (
    <div className="w-full bg-pure-white text-ink">
      {/* Header Band */}
      <section className="w-full bg-plum-noir px-4 sm:px-6 lg:px-8 xl:px-10 py-16 md:py-20 text-pure-white">
        <div className="max-w-3xl space-y-4">
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-pure-white/70">
            Sizing Concierge
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-light leading-[1.08]">
            Ring Size Guide (USA &amp; Canada)
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-pure-white/80">
            United States and Canada share the same standard ring sizing scale.
            Use the inside diameter or circumference measurements below to confirm
            your fit before ordering.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-14 md:py-20 grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Size Chart */}
        <div className="lg:col-span-8">
          <div className="mb-6">
            <h2 className="font-serif text-3xl font-light text-ink">
              Standard US / CA Conversion Chart
            </h2>
            <p className="mt-2 text-sm text-muted">
              Half sizes are available across all custom-crafted solitaires,
              bands, and bridal sets.
            </p>
          </div>

          <div className="overflow-x-auto border border-border-pearl">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border-pearl bg-pearl text-[11px] font-semibold uppercase tracking-[0.2em] text-plum-noir">
                  <th className="px-5 py-4">US / CA Size</th>
                  <th className="px-5 py-4">Inside Diameter (mm)</th>
                  <th className="px-5 py-4">Circumference (mm)</th>
                  <th className="px-5 py-4">Fit Note</th>
                </tr>
              </thead>
              <tbody>
                {US_CA_SIZES.map((row) => (
                  <tr
                    key={row.size}
                    className="border-b border-border-pearl last:border-b-0 hover:bg-pearl/60 transition-colors"
                  >
                    <td className="px-5 py-3.5 font-semibold text-plum-noir">
                      Size {row.size}
                    </td>
                    <td className="px-5 py-3.5 text-ink">{row.diameterMm} mm</td>
                    <td className="px-5 py-3.5 text-ink">
                      {row.circumferenceMm} mm
                    </td>
                    <td className="px-5 py-3.5 text-muted">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Measuring Tips & Concierge */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="border border-border-pearl bg-pearl p-6 space-y-4">
            <h3 className="font-serif text-2xl font-light text-ink">
              How to Measure at Home
            </h3>
            <ul className="space-y-3 text-sm leading-relaxed text-muted">
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-plum-noir" />
                <span>
                  Measure an existing ring&apos;s straight inside edge (excluding
                  the metal thickness) using a millimeter ruler.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-plum-noir" />
                <span>
                  Measure in the evening when fingers are warm and naturally at
                  their fullest size.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-plum-noir" />
                <span>
                  For wider bands (4 mm+), consider going up a quarter to half
                  size for comfort.
                </span>
              </li>
            </ul>
          </div>

          <div className="border border-plum-noir bg-pure-white p-6 space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-plum-noir">
              Between Sizes?
            </p>
            <h3 className="font-serif text-2xl font-light text-ink">
              Ask Our Fit Specialist
            </h3>
            <p className="text-sm leading-relaxed text-muted">
              Not sure whether to select a half size or custom quarter size?
              Message our {BRAND_CONFIG.name} concierge for guidance on band
              profile and resizing.
            </p>
            <div className="flex flex-col gap-3 pt-1">
              <a
                href={buildWhatsAppUrl(
                  `Hi ${BRAND_CONFIG.name}, I need help choosing my ring size.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-plum-noir px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-pure-white hover:bg-velvet-noir transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Concierge</span>
              </a>
              <Link
                href="/shop?category=rings"
                className="inline-flex items-center justify-center gap-2 border border-plum-noir px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-plum-noir hover:bg-pearl transition-colors"
              >
                <span>Shop Rings</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
