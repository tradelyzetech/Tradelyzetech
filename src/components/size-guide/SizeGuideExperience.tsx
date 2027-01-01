"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Ruler,
  ShieldCheck,
  Check,
  ArrowRight,
  Minus,
  Plus,
} from "lucide-react";
import { EDITORIAL_MEDIA } from "@/lib/constants";
import { MediaImage } from "@/components/media/MediaImage";

const FIT_METRICS = [
  { label: "Ring Sizing", value: "US / CA 3 – 10 & Half Sizes" },
  { label: "Complimentary Care", value: "1st-Year Ring Resize" },
  { label: "Tennis Bracelets", value: '6.5" to 8.0" Lengths' },
  { label: "Pendant Chains", value: '14" to 20" & Stacks' },
];

const US_RING_CHART = [
  { us: "US 3", diameter: 14.1, circumference: 44.2, uk: "F", eu: "44" },
  { us: "US 4", diameter: 14.9, circumference: 46.8, uk: "H", eu: "47" },
  { us: "US 4.5", diameter: 15.3, circumference: 48.0, uk: "I", eu: "48" },
  { us: "US 5", diameter: 15.7, circumference: 49.3, uk: "J½", eu: "49" },
  { us: "US 5.5", diameter: 16.1, circumference: 50.6, uk: "K½", eu: "51" },
  { us: "US 6", diameter: 16.5, circumference: 51.9, uk: "L½", eu: "52" },
  { us: "US 6.5", diameter: 16.9, circumference: 53.1, uk: "M½", eu: "53" },
  { us: "US 7", diameter: 17.3, circumference: 54.4, uk: "N½", eu: "54" },
  { us: "US 7.5", diameter: 17.7, circumference: 55.7, uk: "O½", eu: "56" },
  { us: "US 8", diameter: 18.1, circumference: 57.0, uk: "P½", eu: "57" },
  { us: "US 8.5", diameter: 18.5, circumference: 58.3, uk: "Q½", eu: "58" },
  { us: "US 9", diameter: 19.0, circumference: 59.5, uk: "R½", eu: "60" },
  { us: "US 10", diameter: 19.8, circumference: 62.1, uk: "T½", eu: "62" },
];

const WRIST_PRESETS = [
  { id: "5.5", label: '5.5" Wrist', tennisLen: '6.5"', bangleSize: "Small (S)" },
  { id: "6.0", label: '6.0" Wrist', tennisLen: '7.0"', bangleSize: "Small (S)" },
  { id: "6.5", label: '6.5" Wrist', tennisLen: '7.0"', bangleSize: "Medium (M)" },
  { id: "7.0", label: '7.0" Wrist', tennisLen: '7.5"', bangleSize: "Large (L)" },
  { id: "7.5", label: '7.5" Wrist', tennisLen: '8.0"', bangleSize: "Extra Large (XL)" },
];

const TENNIS_BRACELET_SIZES = [
  {
    length: '6.5"',
    cm: "16.5 cm",
    wristRange: '5.5" – 6.0" Wrist',
    fitNote: "Petite fit — sits snugly along delicate wrists with gentle drape.",
  },
  {
    length: '7.0"',
    cm: "17.8 cm",
    wristRange: '6.0" – 6.5" Wrist',
    fitNote: "Standard US & CA diamond tennis bracelet length for everyday wear.",
  },
  {
    length: '7.5"',
    cm: "19.0 cm",
    wristRange: '6.5" – 7.0" Wrist',
    fitNote: "Relaxed drape allowing fluid movement without rotating clasps.",
  },
  {
    length: '8.0"',
    cm: "20.3 cm",
    wristRange: '7.0" – 7.5" Wrist',
    fitNote: "Extended silhouette ideal for looser drape or stacking next to a watch.",
  },
];

const BANGLE_SIZES = [
  {
    size: "Small (S)",
    innerDiameter: "58 mm",
    wristUpTo: "6.5 inches",
    note: "Close contoured oval fit engineered for slender wrists.",
  },
  {
    size: "Medium (M)",
    innerDiameter: "60 mm",
    wristUpTo: "7.0 inches",
    note: "Standard everyday hinged bangle fit across US & CA proportions.",
  },
  {
    size: "Large (L)",
    innerDiameter: "64 mm",
    wristUpTo: "7.5 inches",
    note: "Comfortable everyday clearance for stacked gold diamond cuffs.",
  },
  {
    size: "Extra Large (XL)",
    innerDiameter: "68 mm",
    wristUpTo: "8.0 inches",
    note: "Generous oval silhouette with hidden push-latch safety closure.",
  },
];

const NECKLACE_LENGTHS = [
  {
    id: "14",
    inches: '14"',
    cm: "35.5 cm",
    placement: "Choker / Base of Neck",
    description:
      "Rests cleanly at the hollow of the neck. Ideal for layering fine gold chains above longer diamond drops.",
    arcY: 98,
    activeIds: ["14"],
  },
  {
    id: "16",
    inches: '16"',
    cm: "40.6 cm",
    placement: "Collarbone",
    description:
      "Most popular everyday length for floating solitaire bezel pendants and stationed diamonds.",
    arcY: 122,
    activeIds: ["16"],
  },
  {
    id: "18",
    inches: '18"',
    cm: "45.7 cm",
    placement: "Below Collarbone",
    description:
      "Classic balanced drop that frames V-necks, crewnecks, and structured tailoring cleanly.",
    arcY: 150,
    activeIds: ["18"],
  },
  {
    id: "20",
    inches: '20"',
    cm: "50.8 cm",
    placement: "Upper Chest",
    description:
      "Elongated pendant drape designed to anchor 16-inch and 18-inch diamond layers.",
    arcY: 180,
    activeIds: ["20"],
  },
  {
    id: "duo",
    inches: '16" + 18"',
    cm: "40.6 + 45.7 cm",
    placement: "Signature Layered Duo",
    description:
      "Signature bridal & everyday pairing: pair a 16-inch floating bezel with an 18-inch oval solitaire drop without tangling.",
    arcY: 150,
    activeIds: ["16", "18"],
  },
];

export default function SizeGuideExperience() {
  const [measureMode, setMeasureMode] = useState<"diameter" | "circumference">(
    "circumference"
  );
  const [unit, setUnit] = useState<"mm" | "in">("mm");
  const [bandWidth, setBandWidth] = useState<"dainty" | "wide">("dainty");
  const [rawValueMm, setRawValueMm] = useState(51.9);
  const [braceletTab, setBraceletTab] = useState<"tennis" | "bangles">(
    "tennis"
  );
  const [selectedWrist, setSelectedWrist] = useState("6.5");
  const [selectedNecklaceId, setSelectedNecklaceId] = useState("16");

  const baseMatchedIndex = US_RING_CHART.reduce((closestIdx, row, idx) => {
    const rowVal = measureMode === "diameter" ? row.diameter : row.circumference;
    const closestRow = US_RING_CHART[closestIdx];
    const closestVal =
      measureMode === "diameter"
        ? closestRow.diameter
        : closestRow.circumference;
    return Math.abs(rowVal - rawValueMm) < Math.abs(closestVal - rawValueMm)
      ? idx
      : closestIdx;
  }, 5);

  const baseRing = US_RING_CHART[baseMatchedIndex];
  const recommendedIndex =
    bandWidth === "wide"
      ? Math.min(US_RING_CHART.length - 1, baseMatchedIndex + 1)
      : baseMatchedIndex;
  const recommendedRing = US_RING_CHART[recommendedIndex];

  const minMm = measureMode === "diameter" ? 13.8 : 43.0;
  const maxMm = measureMode === "diameter" ? 20.2 : 63.5;

  const displayMeasurement =
    unit === "mm"
      ? `${rawValueMm.toFixed(1)} mm`
      : `${(rawValueMm / 25.4).toFixed(2)} in`;

  const handleModeSwitch = (nextMode: "diameter" | "circumference") => {
    setMeasureMode(nextMode);
    setRawValueMm(
      nextMode === "diameter" ? baseRing.diameter : baseRing.circumference
    );
  };

  const handleSelectRow = (row: (typeof US_RING_CHART)[number]) => {
    setRawValueMm(
      measureMode === "diameter" ? row.diameter : row.circumference
    );
  };

  const ringCirclePx = Math.round(
    88 + ((recommendedRing.diameter - 14.1) / (19.8 - 14.1)) * 54
  );

  const activeWristPreset =
    WRIST_PRESETS.find((w) => w.id === selectedWrist) || WRIST_PRESETS[2];

  const activeNecklace =
    NECKLACE_LENGTHS.find((n) => n.id === selectedNecklaceId) ||
    NECKLACE_LENGTHS[1];

  return (
    <>
      {/* 1. Cool Pearl Fit-Studio Split Masthead (Full-Width) */}
      <section className="w-full bg-pearl py-14 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 border-b border-border-pearl">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 min-w-0">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <Ruler className="w-4 h-4 text-plum-noir" />
              <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-plum-noir">
                Fit Studio &middot; US &amp; Canada Sizing Standards
              </span>
            </div>

            <h1 className="font-cormorant font-normal text-[40px] sm:text-[54px] lg:text-[62px] text-ink leading-[1.04]">
              Precision Fit for
              <span className="block italic text-plum-noir">Every Piece.</span>
            </h1>

            <p className="font-inter font-light text-[14px] sm:text-[16px] text-muted leading-[1.8] mt-5 max-w-2xl">
              Use our interactive US &amp; CA ring size calculator to convert
              millimeters or inches instantly, adjust for wide eternity bands,
              find your diamond bracelet clearance, and preview
              14&quot;–20&quot; necklace layers live.
            </p>

            {/* Quick Category Anchor Pills */}
            <div className="flex flex-wrap items-center gap-2.5 mt-7">
              <a
                href="#ring-finder"
                className="px-4 py-2.5 rounded-[2px] bg-plum-noir text-pure-white hover:bg-velvet-noir font-inter text-[11px] uppercase tracking-[1.5px] transition-colors"
              >
                01 Ring Size Finder
              </a>
              <a
                href="#measure-home"
                className="px-4 py-2.5 rounded-[2px] bg-pure-white border border-border-pearl hover:border-plum-noir font-inter text-[11px] uppercase tracking-[1.5px] text-ink transition-colors"
              >
                02 Measure at Home
              </a>
              <a
                href="#bracelets-bangles"
                className="px-4 py-2.5 rounded-[2px] bg-pure-white border border-border-pearl hover:border-plum-noir font-inter text-[11px] uppercase tracking-[1.5px] text-ink transition-colors"
              >
                03 Bracelets &amp; Bangles
              </a>
              <a
                href="#necklaces"
                className="px-4 py-2.5 rounded-[2px] bg-pure-white border border-border-pearl hover:border-plum-noir font-inter text-[11px] uppercase tracking-[1.5px] text-ink transition-colors"
              >
                04 Necklace Drape
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-9 pt-7 border-t border-border-pearl">
              {FIT_METRICS.map((m) => (
                <div key={m.label} className="min-w-0">
                  <span className="block font-inter text-[10px] uppercase tracking-[1.6px] text-plum-noir font-medium">
                    {m.label}
                  </span>
                  <span className="block font-cormorant text-[18px] sm:text-[19px] text-ink mt-1 leading-snug">
                    {m.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 min-w-0">
            <div className="relative aspect-[4/3] lg:aspect-square overflow-hidden rounded-[4px] border border-border-pearl bg-pure-white shadow-[0_18px_46px_rgba(17,13,16,0.1)]">
              <MediaImage
                src={EDITORIAL_MEDIA.craftSettingMacro}
                alt="14K gold emerald solitaire ring and articulated tennis bracelet showing contoured inner shank fit"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                transformWidth={900}
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-velvet-noir/85 via-velvet-noir/35 to-transparent">
                <p className="font-inter text-[10px] uppercase tracking-[1.8px] text-pearl">
                  Comfort-Fit Contoured Inner Shanks &middot; Quarter &amp; Half
                  Sizes Available
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Pure White Interactive US/CA Ring Size Finder + Reference Table */}
      <section
        id="ring-finder"
        className="w-full bg-pure-white py-16 lg:py-22 px-4 sm:px-6 lg:px-8 border-b border-border-pearl"
      >
        <div className="w-full">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-7 border-b border-border-pearl">
            <div>
              <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-plum-noir block mb-2.5">
                Interactive Converter
              </span>
              <h2 className="font-cormorant font-normal text-[36px] sm:text-[46px] text-ink leading-tight">
                Find Your Exact US / CA Ring Size
              </h2>
            </div>
            <p className="font-inter font-light text-[14px] text-muted max-w-md">
              Slide to your ruler measurement—or click any row in the conversion
              table below—and toggle band width for instant fit accuracy.
            </p>
          </div>

          {/* Interactive Tool Card */}
          <div className="bg-pearl border border-border-pearl rounded-[4px] p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-10">
            {/* Left Controls */}
            <div className="lg:col-span-7 space-y-5 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-3">
                {/* Measure Mode Toggle */}
                <div className="inline-flex rounded-[2px] bg-pure-white border border-border-pearl p-1">
                  <button
                    type="button"
                    onClick={() => handleModeSwitch("circumference")}
                    className={`px-3.5 sm:px-4 py-2 rounded-[2px] font-inter text-[11px] uppercase tracking-[1.2px] font-medium transition-colors ${
                      measureMode === "circumference"
                        ? "bg-plum-noir text-pure-white"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    Finger Circumference
                  </button>
                  <button
                    type="button"
                    onClick={() => handleModeSwitch("diameter")}
                    className={`px-3.5 sm:px-4 py-2 rounded-[2px] font-inter text-[11px] uppercase tracking-[1.2px] font-medium transition-colors ${
                      measureMode === "diameter"
                        ? "bg-plum-noir text-pure-white"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    Ring Inside Diameter
                  </button>
                </div>

                {/* Unit Toggle */}
                <div className="inline-flex rounded-[2px] bg-pure-white border border-border-pearl p-1">
                  <button
                    type="button"
                    onClick={() => setUnit("mm")}
                    className={`px-3 py-1.5 rounded-[2px] font-inter text-[11px] uppercase tracking-[1px] font-medium ${
                      unit === "mm"
                        ? "bg-velvet-noir text-pure-white"
                        : "text-muted"
                    }`}
                  >
                    mm
                  </button>
                  <button
                    type="button"
                    onClick={() => setUnit("in")}
                    className={`px-3 py-1.5 rounded-[2px] font-inter text-[11px] uppercase tracking-[1px] font-medium ${
                      unit === "in"
                        ? "bg-velvet-noir text-pure-white"
                        : "text-muted"
                    }`}
                  >
                    inches
                  </button>
                </div>
              </div>

              {/* Band Width Compensation Toggle */}
              <div className="bg-pure-white border border-border-pearl rounded-[3px] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="block font-inter text-[10px] uppercase tracking-[1.6px] text-plum-noir font-semibold">
                    Band Width Style
                  </span>
                  <span className="block font-inter font-light text-[12px] text-muted mt-0.5">
                    Wide eternity or statement shanks (5 mm+) sit tighter over
                    knuckles.
                  </span>
                </div>
                <div className="inline-flex rounded-[2px] bg-pearl border border-border-pearl p-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => setBandWidth("dainty")}
                    className={`px-3.5 py-2 rounded-[2px] font-inter text-[11px] uppercase tracking-[1.1px] font-medium transition-colors ${
                      bandWidth === "dainty"
                        ? "bg-plum-noir text-pure-white"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    Dainty (1.8–3 mm)
                  </button>
                  <button
                    type="button"
                    onClick={() => setBandWidth("wide")}
                    className={`px-3.5 py-2 rounded-[2px] font-inter text-[11px] uppercase tracking-[1.1px] font-medium transition-colors ${
                      bandWidth === "wide"
                        ? "bg-plum-noir text-pure-white"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    Wide Band (+0.5)
                  </button>
                </div>
              </div>

              {/* Slider + Stepper Display */}
              <div className="bg-pure-white border border-border-pearl rounded-[3px] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div>
                    <span className="block font-inter text-[10px] uppercase tracking-[1.6px] text-muted">
                      {measureMode === "diameter"
                        ? "Measured Inside Ring Diameter"
                        : "Measured Finger Circumference"}
                    </span>
                    <span className="block font-cormorant text-[34px] sm:text-[38px] text-ink leading-none mt-1.5">
                      {displayMeasurement}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Decrease measurement"
                      onClick={() =>
                        setRawValueMm((v) =>
                          Math.max(minMm, Number((v - 0.2).toFixed(1)))
                        )
                      }
                      className="w-10 h-10 rounded-full border border-border-pearl bg-pearl text-ink flex items-center justify-center hover:border-plum-noir transition-colors"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Increase measurement"
                      onClick={() =>
                        setRawValueMm((v) =>
                          Math.min(maxMm, Number((v + 0.2).toFixed(1)))
                        )
                      }
                      className="w-10 h-10 rounded-full border border-border-pearl bg-pearl text-ink flex items-center justify-center hover:border-plum-noir transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <input
                  type="range"
                  min={minMm}
                  max={maxMm}
                  step="0.1"
                  value={rawValueMm}
                  onChange={(e) => setRawValueMm(parseFloat(e.target.value))}
                  aria-label="Adjust ring measurement"
                  className="w-full accent-plum-noir cursor-pointer"
                />

                <div className="flex justify-between font-inter text-[11px] text-muted mt-2">
                  <span>
                    {unit === "mm"
                      ? `${minMm} mm (US 3)`
                      : `${(minMm / 25.4).toFixed(2)} in`}
                  </span>
                  <span>
                    {unit === "mm"
                      ? `${maxMm} mm (US 10)`
                      : `${(maxMm / 25.4).toFixed(2)} in`}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5 font-inter text-[13px] text-ink/85">
                <Check className="w-4 h-4 text-plum-noir shrink-0 mt-0.5" />
                <span>
                  Between half sizes? Choose the slightly larger size for
                  comfortable slide over warm knuckles.
                </span>
              </div>
            </div>

            {/* Right Live Scaling Visual Ring Diameter Gauge */}
            <div className="lg:col-span-5 bg-pure-white border border-plum-noir/30 rounded-[4px] p-6 sm:p-8 text-center shadow-[0_12px_36px_rgba(17,13,16,0.06)] min-w-0">
              <span className="font-inter text-[10px] uppercase tracking-[2px] text-plum-noir font-semibold">
                {bandWidth === "wide"
                  ? "Wide-Band Recommended Fit"
                  : "Recommended US / CA Fit"}
              </span>
              <p className="font-cormorant text-[46px] sm:text-[52px] text-ink leading-tight mt-1">
                {recommendedRing.us}
              </p>

              {bandWidth === "wide" && recommendedRing.us !== baseRing.us ? (
                <p className="font-inter text-[11px] text-plum-noir bg-pearl inline-block px-3 py-1 rounded-[2px] mt-1">
                  Stepped up from base finger match {baseRing.us} for 5 mm+
                  comfort
                </p>
              ) : null}

              {/* Dynamic Visual Gauge */}
              <div className="h-[172px] flex items-center justify-center my-2">
                <div
                  style={{
                    width: `${ringCirclePx}px`,
                    height: `${ringCirclePx}px`,
                  }}
                  className="rounded-full border-[6px] border-plum-noir shadow-[inset_0_0_0_2px_rgba(35,15,29,0.16)] flex flex-col items-center justify-center transition-all duration-200 bg-pearl/70"
                >
                  <span className="font-inter text-[11px] font-semibold text-ink">
                    &empty; {recommendedRing.diameter} mm
                  </span>
                  <span className="font-inter text-[9px] uppercase tracking-[1px] text-muted">
                    Inside
                  </span>
                </div>
              </div>

              {/* Quick Conversion Strip */}
              <div className="grid grid-cols-3 gap-2 pt-4 border-t border-border-pearl font-inter">
                <div>
                  <span className="block text-[10px] uppercase tracking-[1.2px] text-muted">
                    Circumference
                  </span>
                  <span className="block text-[13px] font-medium text-ink mt-0.5">
                    {recommendedRing.circumference} mm
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-[1.2px] text-muted">
                    UK / AU
                  </span>
                  <span className="block text-[13px] font-medium text-ink mt-0.5">
                    Size {recommendedRing.uk}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-[1.2px] text-muted">
                    EU / ISO
                  </span>
                  <span className="block text-[13px] font-medium text-ink mt-0.5">
                    {recommendedRing.eu}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Clickable Full US Ring Reference Chart */}
          <div className="overflow-x-auto border border-border-pearl rounded-[4px]">
            <table className="w-full text-left border-collapse font-inter text-[13px] sm:text-[14px]">
              <thead>
                <tr className="bg-plum-noir text-pure-white text-[11px] uppercase tracking-[1.6px]">
                  <th className="py-4 px-5 font-medium">US / CA Size</th>
                  <th className="py-4 px-5 font-medium">Inside Diameter</th>
                  <th className="py-4 px-5 font-medium">Circumference</th>
                  <th className="py-4 px-5 font-medium">UK / AU</th>
                  <th className="py-4 px-5 font-medium">EU</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-pearl">
                {US_RING_CHART.map((row) => {
                  const isRecommended = row.us === recommendedRing.us;
                  return (
                    <tr
                      key={row.us}
                      onClick={() => handleSelectRow(row)}
                      className={`cursor-pointer transition-colors ${
                        isRecommended
                          ? "bg-pearl font-medium text-ink"
                          : "bg-pure-white hover:bg-pearl/60 text-muted"
                      }`}
                    >
                      <td className="py-3.5 px-5 font-semibold text-ink">
                        {row.us}
                        {isRecommended ? (
                          <span className="ml-2 font-inter text-[10px] uppercase tracking-[1.3px] text-plum-noir">
                            Selected Fit
                          </span>
                        ) : null}
                      </td>
                      <td className="py-3.5 px-5">{row.diameter} mm</td>
                      <td className="py-3.5 px-5">{row.circumference} mm</td>
                      <td className="py-3.5 px-5">{row.uk}</td>
                      <td className="py-3.5 px-5">{row.eu}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 3. Plum Noir At-Home Measuring Masterclass + 1st-Year Resizing */}
      <section
        id="measure-home"
        className="w-full bg-plum-noir text-pure-white py-16 lg:py-22 px-4 sm:px-6 lg:px-8 border-b border-pure-white/15"
      >
        <div className="w-full">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-7 border-b border-pure-white/15">
            <div>
              <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-pearl/85 block mb-2.5">
                At-Home Fitting Guide
              </span>
              <h2 className="font-cormorant font-normal text-[36px] sm:text-[44px] text-pure-white leading-tight">
                How to Measure Accurately at Home
              </h2>
            </div>
            <p className="font-inter font-light text-[14px] text-pearl/80 max-w-md">
              Two reliable ways using items already on your desk—no plastic
              sizer kits needed.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-velvet-noir border border-pure-white/15 rounded-[4px] p-6 sm:p-8">
              <span className="font-cormorant italic text-[28px] text-pearl leading-none block mb-3">
                01
              </span>
              <h3 className="font-cormorant text-[25px] text-pure-white font-normal mb-2.5">
                Existing Ring Diameter
              </h3>
              <p className="font-inter font-light text-[14px] text-pearl/80 leading-[1.82]">
                Lay a well-fitting ring flat across a millimeter ruler. Measure
                straight across the open interior from inner edge to inner edge,
                excluding the gold wall thickness.
              </p>
            </div>

            <div className="bg-velvet-noir border border-pure-white/15 rounded-[4px] p-6 sm:p-8">
              <span className="font-cormorant italic text-[28px] text-pearl leading-none block mb-3">
                02
              </span>
              <h3 className="font-cormorant text-[25px] text-pure-white font-normal mb-2.5">
                Paper Strip Circumference
              </h3>
              <p className="font-inter font-light text-[14px] text-pearl/80 leading-[1.82]">
                Cut a thin 5 mm non-stretch paper strip. Wrap snugly around the
                finger base (ensuring smooth clearance over the knuckle), mark
                the overlap, lay flat, and read millimeters.
              </p>
            </div>

            <div className="bg-velvet-noir border border-pure-white/15 rounded-[4px] p-6 sm:p-8">
              <span className="font-cormorant italic text-[28px] text-pearl leading-none block mb-3">
                03
              </span>
              <h3 className="font-cormorant text-[25px] text-pure-white font-normal mb-2.5">
                Evening &amp; Wide-Band Rule
              </h3>
              <p className="font-inter font-light text-[14px] text-pearl/80 leading-[1.82]">
                Measure in the evening at warm room temperature rather than
                right after cold air or exercise. For wide eternity or statement
                bands (5 mm+), step up 0.5 US / CA size.
              </p>
            </div>
          </div>

          {/* Complimentary 1st-Year Resizing Banner */}
          <div className="bg-pearl text-ink rounded-[4px] p-6 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border border-pure-white/30">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-[2px] bg-plum-noir text-pure-white flex items-center justify-center shrink-0 mt-0.5">
                <ShieldCheck className="w-5 h-5 stroke-[1.5]" />
              </div>
              <div>
                <h3 className="font-cormorant text-[27px] text-ink leading-tight">
                  Complimentary 1st-Year Ring Resizing
                </h3>
                <p className="font-inter font-light text-[13px] sm:text-[14px] text-muted mt-1 max-w-2xl">
                  Planning a surprise engagement proposal? Enjoy one
                  complimentary resize within 1 full US / CA size during your
                  first 12 months on solitaire &amp; non-full-eternity bands.
                </p>
              </div>
            </div>

            <Link
              href="/shipping-warranty"
              className="shrink-0 inline-flex items-center justify-center bg-plum-noir text-pure-white hover:bg-velvet-noir font-inter font-medium text-[11px] uppercase tracking-[1.8px] px-7 py-4 rounded-[2px] transition-colors"
            >
              View Resizing Policy
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Cool Pearl Bracelets (Inches) & Hinged Bangles */}
      <section
        id="bracelets-bangles"
        className="w-full bg-pearl py-16 lg:py-22 px-4 sm:px-6 lg:px-8 border-b border-border-pearl"
      >
        <div className="w-full">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 pb-7 border-b border-border-pearl">
            <div>
              <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-plum-noir block mb-2.5">
                Wrist Proportions
              </span>
              <h2 className="font-cormorant font-normal text-[36px] sm:text-[44px] text-ink leading-tight">
                Tennis Bracelets &amp; Hinged Bangles
              </h2>
            </div>

            {/* Category Toggle */}
            <div className="inline-flex rounded-[2px] bg-pure-white border border-border-pearl p-1 self-start">
              <button
                type="button"
                onClick={() => setBraceletTab("tennis")}
                className={`px-5 py-2.5 rounded-[2px] font-inter text-[11px] uppercase tracking-[1.4px] font-medium transition-colors ${
                  braceletTab === "tennis"
                    ? "bg-plum-noir text-pure-white"
                    : "text-muted hover:text-ink"
                }`}
              >
                Tennis Bracelets (Inches)
              </button>
              <button
                type="button"
                onClick={() => setBraceletTab("bangles")}
                className={`px-5 py-2.5 rounded-[2px] font-inter text-[11px] uppercase tracking-[1.4px] font-medium transition-colors ${
                  braceletTab === "bangles"
                    ? "bg-plum-noir text-pure-white"
                    : "text-muted hover:text-ink"
                }`}
              >
                Hinged Bangles (mm)
              </button>
            </div>
          </div>

          {/* Interactive Wrist Circumference Recommender */}
          <div className="bg-pure-white border border-border-pearl rounded-[4px] p-5 sm:p-6 mb-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <span className="block font-inter text-[10px] uppercase tracking-[1.8px] text-plum-noir font-semibold">
                Select Your Wrist Circumference
              </span>
              <p className="font-inter font-light text-[13px] text-muted mt-1">
                We recommend{" "}
                <strong className="font-semibold text-plum-noir">
                  {braceletTab === "tennis"
                    ? `${activeWristPreset.tennisLen} Diamond Tennis Bracelet`
                    : `${activeWristPreset.bangleSize} Hinged Bangle`}
                </strong>{" "}
                for balanced movement on a{" "}
                {activeWristPreset.label.toLowerCase()}.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {WRIST_PRESETS.map((wp) => {
                const active = wp.id === selectedWrist;
                return (
                  <button
                    key={wp.id}
                    type="button"
                    onClick={() => setSelectedWrist(wp.id)}
                    className={`px-3.5 py-2 rounded-[2px] border font-inter text-[11px] uppercase tracking-[1.2px] transition-colors ${
                      active
                        ? "bg-plum-noir text-pure-white border-plum-noir"
                        : "bg-pearl text-ink border-border-pearl hover:border-plum-noir"
                    }`}
                  >
                    {wp.label}
                  </button>
                );
              })}
            </div>
          </div>

          {braceletTab === "tennis" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
              {TENNIS_BRACELET_SIZES.map((item) => {
                const isBest = item.length === activeWristPreset.tennisLen;
                return (
                  <div
                    key={item.length}
                    className={`rounded-[4px] p-6 sm:p-7 flex flex-col justify-between transition-all ${
                      isBest
                        ? "bg-pure-white border-2 border-plum-noir shadow-[0_14px_34px_rgba(35,15,29,0.1)]"
                        : "bg-pure-white border border-border-pearl"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="font-cormorant text-[36px] text-ink leading-none">
                          {item.length}
                        </span>
                        <span className="font-inter text-[11px] text-plum-noir font-medium">
                          {item.cm}
                        </span>
                      </div>

                      {isBest ? (
                        <span className="inline-block px-2.5 py-1 rounded-[2px] bg-plum-noir text-pure-white font-inter text-[9px] uppercase tracking-[1.4px] mb-3">
                          Recommended Fit
                        </span>
                      ) : null}

                      <p className="font-inter text-[11px] uppercase tracking-[1.4px] text-ink font-semibold mb-2">
                        {item.wristRange}
                      </p>
                      <p className="font-inter font-light text-[13px] text-muted leading-relaxed">
                        {item.fitNote}
                      </p>
                    </div>
                    <Link
                      href="/shop?category=bracelets"
                      className="inline-flex items-center gap-1.5 font-inter font-medium text-[11px] uppercase tracking-[1.4px] text-ink hover:text-plum-noir pt-5 mt-5 border-t border-border-pearl"
                    >
                      Shop {item.length} Bracelets
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
              {BANGLE_SIZES.map((b) => {
                const isBest = b.size === activeWristPreset.bangleSize;
                return (
                  <div
                    key={b.size}
                    className={`rounded-[4px] p-6 sm:p-7 flex flex-col justify-between transition-all ${
                      isBest
                        ? "bg-pure-white border-2 border-plum-noir shadow-[0_14px_34px_rgba(35,15,29,0.1)]"
                        : "bg-pure-white border border-border-pearl"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="font-cormorant text-[28px] text-ink leading-none">
                          {b.size}
                        </span>
                        <span className="font-inter text-[12px] text-plum-noir font-medium">
                          {b.innerDiameter}
                        </span>
                      </div>

                      {isBest ? (
                        <span className="inline-block px-2.5 py-1 rounded-[2px] bg-plum-noir text-pure-white font-inter text-[9px] uppercase tracking-[1.4px] mb-3">
                          Recommended Fit
                        </span>
                      ) : null}

                      <p className="font-inter text-[11px] uppercase tracking-[1.4px] text-ink font-semibold mb-2">
                        Fits up to {b.wristUpTo}
                      </p>
                      <p className="font-inter font-light text-[13px] text-muted leading-relaxed">
                        {b.note}
                      </p>
                    </div>
                    <Link
                      href="/shop?category=bangles"
                      className="inline-flex items-center gap-1.5 font-inter font-medium text-[11px] uppercase tracking-[1.4px] text-ink hover:text-plum-noir pt-5 mt-5 border-t border-border-pearl"
                    >
                      Shop Bangles
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                );
              })}
            </div>
          )}

          <p className="font-inter font-light text-[13px] text-muted mt-6">
            Wrist Fitting Tip: Measure snugly above your wrist bone and add{" "}
            <strong className="font-medium text-ink">
              0.50&quot; – 0.75&quot;
            </strong>{" "}
            for articulated diamond tennis bracelets so links drape freely
            without pinching.
          </p>
        </div>
      </section>

      {/* 5. Velvet Noir Architectural Necklace Drape & Layering Studio */}
      <section
        id="necklaces"
        className="w-full bg-velvet-noir text-pure-white py-16 lg:py-22 px-4 sm:px-6 lg:px-8"
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Interactive Necklace Drop Visualizer + Selector */}
          <div className="lg:col-span-7 space-y-6 min-w-0">
            <div>
              <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-pearl/85 block mb-2.5">
                Collarbone Drop &amp; Layering Studio
              </span>
              <h2 className="font-cormorant font-normal text-[36px] sm:text-[44px] text-pure-white leading-tight">
                Choose Your Necklace Length
              </h2>
              <p className="font-inter font-light text-[14px] text-pearl/80 mt-2">
                Select an individual chain drop or test our signature{" "}
                <strong className="font-medium text-pure-white">
                  16&quot; + 18&quot; Layered Duo
                </strong>{" "}
                on the neckline silhouette.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 bg-plum-noir/70 border border-pure-white/15 rounded-[4px] p-5 sm:p-7 items-center">
              {/* Minimalist Architectural Collarbone SVG Diagram */}
              <div className="sm:col-span-5 flex flex-col items-center justify-center bg-pearl border border-border-pearl rounded-[3px] p-5">
                <svg
                  viewBox="0 0 220 225"
                  className="w-full max-w-[210px] h-auto"
                  aria-label="Necklace length placement diagram"
                >
                  {/* Minimalist Neck & Shoulder Silhouette */}
                  <path
                    d="M78,16 L78,56 C78,72 52,88 22,100 L18,215 L202,215 L198,100 C168,88 142,72 142,56 L142,16"
                    fill="#FFFFFF"
                    stroke="#E3DCE1"
                    strokeWidth="2"
                  />
                  {/* Subtle Collarbone Lines */}
                  <path
                    d="M52,92 Q86,102 104,96"
                    fill="none"
                    stroke="#C8BCC5"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M168,92 Q134,102 116,96"
                    fill="none"
                    stroke="#C8BCC5"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />

                  {/* Chain Curves for 14, 16, 18, 20 */}
                  {NECKLACE_LENGTHS.filter((n) => n.id !== "duo").map((n) => {
                    const isSelected = activeNecklace.activeIds.includes(n.id);
                    return (
                      <g key={n.id}>
                        <path
                          d={`M82,66 Q110,${n.arcY} 138,66`}
                          fill="none"
                          stroke={isSelected ? "#230F1D" : "#5C535A"}
                          strokeOpacity={isSelected ? 1 : 0.35}
                          strokeWidth={isSelected ? 2.5 : 1.2}
                          strokeDasharray={isSelected ? "none" : "3 3"}
                        />
                        {isSelected ? (
                          <circle
                            cx="110"
                            cy={(66 + n.arcY) / 2 + 8}
                            r="4.2"
                            fill="#FFFFFF"
                            stroke="#230F1D"
                            strokeWidth="1.8"
                          />
                        ) : null}
                      </g>
                    );
                  })}
                </svg>
                <span className="font-inter text-[11px] uppercase tracking-[1.5px] text-ink font-semibold mt-3 text-center">
                  Previewing: {activeNecklace.inches} ({activeNecklace.cm})
                </span>
              </div>

              {/* Length Cards Selector */}
              <div className="sm:col-span-7 space-y-2">
                {NECKLACE_LENGTHS.map((item) => {
                  const isActive = item.id === selectedNecklaceId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedNecklaceId(item.id)}
                      className={`w-full text-left p-3.5 sm:p-4 rounded-[3px] border transition-all ${
                        isActive
                          ? "bg-plum-noir border-pure-white text-pure-white"
                          : "bg-velvet-noir border-pure-white/15 text-pearl/85 hover:border-pure-white/50"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-cormorant text-[21px] leading-none">
                          {item.inches}{" "}
                          <span className="font-inter text-[11px] font-normal text-pearl/80">
                            &bull; {item.placement}
                          </span>
                        </span>
                        <span className="font-inter text-[11px] text-pearl/65">
                          {item.cm}
                        </span>
                      </div>
                      <p className="font-inter font-light text-[12px] leading-relaxed text-pearl/80">
                        {item.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href="/shop?category=necklaces"
                className="inline-flex items-center justify-center bg-pure-white text-plum-noir hover:bg-pearl font-inter font-medium text-[11px] uppercase tracking-[1.8px] px-7 py-4 rounded-[2px] transition-colors"
              >
                Shop Necklaces &amp; Pendants
              </Link>
              <Link
                href="/custom-order"
                className="inline-flex items-center justify-center border border-pure-white/40 text-pure-white hover:bg-pure-white hover:text-plum-noir font-inter font-medium text-[11px] uppercase tracking-[1.8px] px-7 py-4 rounded-[2px] transition-colors"
              >
                Request Custom Chain Length
              </Link>
            </div>
          </div>

          {/* Right Everyday Lookbook Image */}
          <div className="lg:col-span-5 min-w-0">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[4px] border border-pure-white/20 bg-plum-noir shadow-[0_20px_52px_rgba(0,0,0,0.45)]">
              <MediaImage
                src={EDITORIAL_MEDIA.whyEverydayLuxury}
                alt="14K gold bezel solitaire necklace, diamond studs, and stacked ring on linen"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                transformWidth={900}
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
