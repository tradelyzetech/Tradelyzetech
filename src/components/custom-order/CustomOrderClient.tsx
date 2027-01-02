"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Check,
  Image as ImageIcon,
  X,
  UploadCloud,
  Sparkles,
  ShieldCheck,
  Truck,
  Gem,
  MessageCircle,
  Link2,
} from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { RING_SIZES } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import { StoneShapeIcon } from "@/components/ui/StoneShapeIcons";

const BESPOKE_STEPS = [
  {
    num: "01",
    title: "Share Inspiration",
    desc: "Send your dream specs, sketches, inspiration links, or up to 3 reference photos.",
  },
  {
    num: "02",
    title: "Free 3D CAD Render",
    desc: "Receive photorealistic 3D CAD views & diamond options within 48 hours—free.",
  },
  {
    num: "03",
    title: "Master Crafting",
    desc: "Once approved, artisans handcraft your solid 14K/18K gold or platinum piece.",
  },
  {
    num: "04",
    title: "Insured US & CA Delivery",
    desc: "Arrives via complimentary signature-required express courier with IGI/GIA certification.",
  },
];

const BESPOKE_SHAPES = [
  { name: "Undecided", slug: null },
  { name: "Oval", slug: "oval" },
  { name: "Round", slug: "round" },
  { name: "Emerald", slug: "emerald" },
  { name: "Radiant", slug: "radiant" },
  { name: "Cushion", slug: "cushion" },
  { name: "Pear", slug: "pear" },
  { name: "Princess", slug: "princess" },
  { name: "Marquise", slug: "marquise" },
];

const JEWELRY_TYPES = [
  "Engagement Ring",
  "Wedding / Eternity Band",
  "Fine Ring",
  "Necklace",
  "Pendant",
  "Earrings",
  "Tennis Bracelet",
  "Diamond Bangle",
  "Bridal Set",
  "Other Custom Piece",
];

const RING_TYPES = new Set([
  "Engagement Ring",
  "Wedding / Eternity Band",
  "Fine Ring",
  "Bridal Set",
]);

const MAX_FILES = 3;

interface AttachmentItem {
  id: string;
  file: File;
  preview: string;
}

export default function CustomOrderClient() {
  const { country: activeCountry } = useCurrency();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    country: (activeCountry === "CA" ? "CA" : "US") as "US" | "CA",
    jewelryType: "",
    preferredMetal: "Not decided yet",
    karat: "Not decided yet",
    diamondShape: "Undecided",
    caratTarget: "Undecided",
    ringSize: "",
    preferredStone: "Lab-Grown Diamond",
    budget: "",
    occasion: "",
    inspirationUrl: "",
    vision: "",
    heardAboutUs: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [successName, setSuccessName] = useState("");
  const [successEmail, setSuccessEmail] = useState("");

  const [attachments, setAttachments] = useState<AttachmentItem[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [submitError, setSubmitError] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError("");
    const incoming = Array.from(e.target.files || []);
    if (incoming.length === 0) return;

    const remainingSlots = MAX_FILES - attachments.length;
    if (remainingSlots <= 0) {
      setUploadError(`You can upload up to ${MAX_FILES} reference images.`);
      e.target.value = "";
      return;
    }

    const validTypes = ["image/jpeg", "image/png", "image/webp", "image/avif"];
    const filesToAdd = incoming.slice(0, remainingSlots);

    filesToAdd.forEach((file) => {
      if (file.size > 5 * 1024 * 1024) {
        setUploadError(`"${file.name}" exceeds the 5MB file limit.`);
        return;
      }
      if (!validTypes.includes(file.type)) {
        setUploadError(`"${file.name}" must be JPG, PNG, WebP, or AVIF.`);
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setAttachments((prev) => {
          if (prev.length >= MAX_FILES) return prev;
          return [
            ...prev,
            {
              id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
              file,
              preview: typeof reader.result === "string" ? reader.result : "",
            },
          ];
        });
      };
      reader.readAsDataURL(file);
    });

    if (incoming.length > remainingSlots) {
      setUploadError(`Only the first ${MAX_FILES} reference images were kept.`);
    }
    e.target.value = "";
  };

  const removeAttachment = (id: string) => {
    setAttachments((prev) => prev.filter((item) => item.id !== id));
    setUploadError("");
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "jewelryType" && !RING_TYPES.has(value)
        ? { ringSize: "" }
        : {}),
    }));
    if (submitError) setSubmitError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");

    if (
      !formData.fullName.trim() ||
      !formData.phone.trim() ||
      !formData.email.trim() ||
      !formData.jewelryType ||
      !formData.budget ||
      !formData.vision.trim()
    ) {
      setSubmitError("Please complete all required fields highlighted with *.");
      return;
    }

    setIsSubmitting(true);
    const uploadedUrls: string[] = [];

    for (const item of attachments) {
      try {
        const fd = new FormData();
        fd.append("file", item.file);
        const uploadRes = await fetch("/api/upload/custom-order", {
          method: "POST",
          body: fd,
        });
        const data = await uploadRes.json().catch(() => ({}));
        if (!uploadRes.ok || !data.url) {
          throw new Error(data.error || "Image upload failed");
        }
        uploadedUrls.push(String(data.url));
      } catch (err) {
        console.error("Image upload error:", err);
        setUploadError(
          "One or more reference photos could not upload—your design request will still be submitted."
        );
      }
    }

    const metalSummary =
      formData.karat !== "Not decided yet"
        ? `${formData.karat} ${
            formData.preferredMetal !== "Not decided yet"
              ? formData.preferredMetal
              : ""
          }`.trim()
        : formData.preferredMetal;

    const noteParts = [
      formData.vision.trim(),
      formData.ringSize ? `Ring Size: US/CA ${formData.ringSize}` : null,
      formData.caratTarget !== "Undecided"
        ? `Carat Target: ${formData.caratTarget}`
        : null,
      `Stone Type: ${formData.preferredStone}`,
      formData.occasion.trim() ? `Occasion: ${formData.occasion.trim()}` : null,
      formData.inspirationUrl.trim()
        ? `Inspiration URL: ${formData.inspirationUrl.trim()}`
        : null,
      formData.heardAboutUs
        ? `Source: ${formData.heardAboutUs}`
        : null,
    ].filter(Boolean);

    try {
      const res = await fetch("/api/custom-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: formData.fullName.trim(),
          customerEmail: formData.email.trim(),
          customerPhone: formData.phone.trim(),
          country: formData.country,
          jewelryType: formData.jewelryType,
          budgetRange: formData.budget,
          preferredMetal: metalSummary,
          diamondShape: formData.diamondShape,
          notes: noteParts.join("\n"),
          referenceImageUrls: uploadedUrls,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(
          errData.error || "Unable to submit your request right now."
        );
      }

      setSuccessName(formData.fullName.trim());
      setSuccessEmail(formData.email.trim());
      setSubmitted(true);

      setFormData({
        fullName: "",
        phone: "",
        email: "",
        country: activeCountry === "CA" ? "CA" : "US",
        jewelryType: "",
        preferredMetal: "Not decided yet",
        karat: "Not decided yet",
        diamondShape: "Undecided",
        caratTarget: "Undecided",
        ringSize: "",
        preferredStone: "Lab-Grown Diamond",
        budget: "",
        occasion: "",
        inspirationUrl: "",
        vision: "",
        heardAboutUs: "",
      });
      setAttachments([]);
    } catch (err) {
      console.error("Custom order submission error:", err);
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Something went wrong submitting your request. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappUrl = buildWhatsAppUrl(
    `Hi ${BRAND_CONFIG.name}, I would like to discuss a bespoke design request.`
  );
  const showRingSize = RING_TYPES.has(formData.jewelryType);

  const inputClass =
    "w-full bg-pure-white border border-border-pearl hover:border-plum-noir/60 focus:border-plum-noir px-3.5 py-3 text-[14.5px] font-inter text-ink placeholder:text-muted/60 focus:outline-none transition-colors rounded-sm";
  const labelClass =
    "block font-inter font-semibold text-[11px] text-ink uppercase tracking-[1.5px] mb-2";

  return (
    <div className="w-full bg-pure-white text-ink">
      {/* Hero Banner */}
      <section className="w-full bg-plum-noir py-14 sm:py-20 text-center px-4">
        <div className="max-w-3xl mx-auto">
          <span className="font-inter text-[11px] uppercase tracking-[2.5px] text-pearl/80 block mb-3">
            Bespoke Diamond Atelier
          </span>
          <h1 className="font-cormorant italic text-[40px] sm:text-[52px] text-pure-white leading-tight font-normal">
            Custom Bespoke Design
          </h1>
          <p className="font-inter text-[14px] sm:text-[15px] text-pearl/85 tracking-[0.02em] mt-3 font-light max-w-xl mx-auto leading-relaxed">
            From heirloom engagement rings to signature diamond pieces — share
            your inspiration and preview a complimentary 3D CAD design within 48
            hours.
          </p>
        </div>
      </section>

      {/* 4-Step Bespoke Process Strip */}
      <section className="bg-pure-white border-b border-border-pearl py-10 sm:py-12 px-4 sm:px-6 lg:px-10">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {BESPOKE_STEPS.map((step) => (
              <div
                key={step.num}
                className="bg-pure-white border border-border-pearl rounded-sm p-5 sm:p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-inter text-[11px] font-semibold tracking-[2px] text-plum-noir uppercase block mb-2">
                    Step {step.num}
                  </span>
                  <h2 className="font-cormorant text-[22px] text-ink font-normal mb-2">
                    {step.title}
                  </h2>
                  <p className="font-inter text-[13px] text-muted font-light leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Responsive 2-Column Bespoke Workspace */}
      <section className="bg-pearl py-12 sm:py-16 px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-[360px_1fr] xl:grid-cols-[410px_1fr] gap-8 xl:gap-12 items-start">
          {/* Left Column: Sticky Concierge Promise & Guarantees */}
          <aside className="space-y-6 lg:sticky lg:top-28">
            <div className="bg-pure-white border border-border-pearl rounded-sm p-6 sm:p-7 space-y-5 shadow-xs">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pearl border border-border-pearl">
                <Sparkles className="w-3.5 h-3.5 text-plum-noir" />
                <span className="font-inter text-[10px] font-semibold uppercase tracking-[1.5px] text-ink">
                  No Upfront Commitment
                </span>
              </div>

              <div>
                <h2 className="font-cormorant text-[28px] text-ink font-normal leading-tight">
                  Designed Around Your Story
                </h2>
                <p className="font-inter text-[13.5px] text-muted font-light leading-relaxed mt-2.5">
                  Every bespoke inquiry receives personal attention from our
                  gemologists and CAD designers. We finalize diamond selection
                  and pricing with you before crafting begins.
                </p>
              </div>

              <div className="border-t border-border-pearl pt-5 space-y-3.5">
                <div className="flex items-start gap-3">
                  <Gem className="w-4 h-4 text-plum-noir shrink-0 mt-0.5" />
                  <span className="font-inter text-[13px] text-ink/85">
                    <strong>IGI &amp; GIA Certified Diamonds:</strong>{" "}
                    Hand-selected DEF color, VS+ clarity lab-grown stones.
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-4 h-4 text-plum-noir shrink-0 mt-0.5" />
                  <span className="font-inter text-[13px] text-ink/85">
                    <strong>Lifetime Warranty:</strong> Includes 1st-year
                    complimentary ring resizing and prong checks.
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <Truck className="w-4 h-4 text-plum-noir shrink-0 mt-0.5" />
                  <span className="font-inter text-[13px] text-ink/85">
                    <strong>Insured US &amp; CA Shipping:</strong> Full-value
                    tracked delivery with adult signature required.
                  </span>
                </div>
              </div>
            </div>

            {/* Direct Concierge Box */}
            <div className="bg-plum-noir text-pure-white rounded-sm p-6 sm:p-7 space-y-4">
              <h3 className="font-cormorant text-[24px] font-normal">
                Prefer Direct Consultation?
              </h3>
              <p className="font-inter text-[13px] text-pearl/85 font-light leading-relaxed">
                Have sketches or loose stone specs ready to discuss right away?
                Reach our design concierge directly.
              </p>
              <div className="pt-1 space-y-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 bg-pure-white hover:bg-pearl text-plum-noir font-inter font-medium text-[11px] uppercase tracking-[1.6px] flex items-center justify-center gap-2 transition-colors rounded-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
                <a
                  href={`mailto:${BRAND_CONFIG.contact.email}`}
                  className="block w-full py-2.5 px-4 border border-pure-white/40 text-pearl hover:border-pure-white hover:text-pure-white font-inter text-[11px] uppercase tracking-[1.5px] text-center transition-colors rounded-sm"
                >
                  Email Design Team
                </a>
              </div>
            </div>
          </aside>

          {/* Right Column: Bespoke Request Form Card */}
          <div className="bg-pure-white border border-border-pearl rounded-sm p-6 sm:p-10 shadow-xs">
            {submitted ? (
              <div className="text-center flex flex-col items-center py-8 px-2">
                <div className="w-16 h-16 rounded-full bg-pearl border border-border-pearl flex items-center justify-center text-plum-noir mb-6">
                  <Check className="w-8 h-8 stroke-[2.2]" />
                </div>

                <h3 className="font-cormorant text-[34px] text-ink font-normal mb-3">
                  Bespoke Request Received
                </h3>

                <p className="font-inter text-[15px] text-muted leading-relaxed font-light mb-8 max-w-lg">
                  Thank you,{" "}
                  <strong className="font-semibold text-ink">
                    {successName}
                  </strong>
                  ! We&apos;ve registered your request under{" "}
                  <strong className="font-semibold text-ink">
                    {successEmail}
                  </strong>
                  . Our specialist will reach out within 24 hours to prepare
                  your complimentary 3D CAD design preview.
                </p>

                <div className="w-full max-w-md space-y-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center bg-plum-noir hover:bg-velvet-noir text-pure-white py-3.5 text-[12px] font-inter font-medium tracking-[1.6px] uppercase transition-colors rounded-sm"
                  >
                    Continue on WhatsApp
                  </a>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="w-full py-3.5 border border-plum-noir/40 hover:border-plum-noir text-ink text-[11px] font-inter font-medium tracking-[1.5px] uppercase transition-colors rounded-sm"
                    >
                      Submit Another
                    </button>
                    <Link
                      href="/shop"
                      className="block w-full text-center bg-velvet-noir hover:bg-plum-noir text-pure-white py-3.5 text-[11px] font-inter font-medium tracking-[1.5px] uppercase transition-colors rounded-sm"
                    >
                      Explore Shop
                    </Link>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="border-b border-border-pearl pb-4">
                  <h2 className="font-cormorant text-[28px] sm:text-[32px] text-ink font-normal">
                    Start Your Custom Request
                  </h2>
                  <p className="font-inter text-[13px] text-muted font-light mt-1">
                    Fields marked with{" "}
                    <span className="text-plum-noir">*</span> are required.
                  </p>
                </div>

                {submitError && (
                  <div className="p-3.5 bg-red-50 border border-red-200 text-red-800 font-inter text-[13px] rounded-sm">
                    {submitError}
                  </div>
                )}

                {/* Row 1: Contact Name & Phone */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="fullName" className={labelClass}>
                      Full Name <span className="text-plum-noir">*</span>
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="Hannah Carter"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className={labelClass}>
                      Phone Number <span className="text-plum-noir">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="(555) 234-5678"
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Row 2: Email, Country & Jewelry Type */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div>
                    <label htmlFor="email" className={labelClass}>
                      Email Address <span className="text-plum-noir">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="name@example.com"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="country" className={labelClass}>
                      Country <span className="text-plum-noir">*</span>
                    </label>
                    <select
                      id="country"
                      name="country"
                      value={formData.country}
                      onChange={handleInputChange}
                      className={`${inputClass} cursor-pointer`}
                    >
                      <option value="US">United States (USD)</option>
                      <option value="CA">Canada (CAD)</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="jewelryType" className={labelClass}>
                      Jewelry Type <span className="text-plum-noir">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id="jewelryType"
                        name="jewelryType"
                        required
                        value={formData.jewelryType}
                        onChange={handleInputChange}
                        className={`${inputClass} appearance-none cursor-pointer pr-10`}
                      >
                        <option value="">Select piece type</option>
                        {JEWELRY_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3.5 text-muted">
                        <svg
                          className="fill-current h-4 w-4"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Conditional US / CA Ring Size */}
                {showRingSize && (
                  <div className="p-4 bg-pearl border border-border-pearl rounded-sm">
                    <div className="flex items-center justify-between mb-2">
                      <label
                        htmlFor="ringSize"
                        className={`${labelClass} mb-0`}
                      >
                        Preferred US / CA Ring Size (Optional)
                      </label>
                      <Link
                        href="/size-guide"
                        className="font-inter text-[11px] text-plum-noir hover:underline uppercase tracking-wider"
                      >
                        US &amp; CA Size Guide
                      </Link>
                    </div>
                    <select
                      id="ringSize"
                      name="ringSize"
                      value={formData.ringSize}
                      onChange={handleInputChange}
                      className={`${inputClass} cursor-pointer`}
                    >
                      <option value="">
                        Not sure yet (we&apos;ll confirm before crafting)
                      </option>
                      {RING_SIZES.map((sz) => (
                        <option key={sz} value={sz}>
                          US / CA {sz}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Row 3: Metal Finish & Purity */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="preferredMetal" className={labelClass}>
                      Precious Metal Finish
                    </label>
                    <select
                      id="preferredMetal"
                      name="preferredMetal"
                      value={formData.preferredMetal}
                      onChange={handleInputChange}
                      className={`${inputClass} cursor-pointer`}
                    >
                      <option value="Not decided yet">Not decided yet</option>
                      <option value="White Gold">White Gold</option>
                      <option value="Yellow Gold">Yellow Gold</option>
                      <option value="Rose Gold">Rose Gold</option>
                      <option value="Platinum">950 Platinum</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="karat" className={labelClass}>
                      Metal Purity
                    </label>
                    <select
                      id="karat"
                      name="karat"
                      value={formData.karat}
                      onChange={handleInputChange}
                      className={`${inputClass} cursor-pointer`}
                    >
                      <option value="Not decided yet">Not decided yet</option>
                      <option value="14K Gold">
                        14K Gold (Most Popular Standard)
                      </option>
                      <option value="18K Gold">18K Gold</option>
                      <option value="10K Gold">10K Gold</option>
                      <option value="950 Platinum">950 Platinum</option>
                    </select>
                  </div>
                </div>

                {/* Interactive Diamond Cut Picker */}
                <div>
                  <span className={labelClass}>
                    Preferred Diamond Cut:{" "}
                    <span className="text-plum-noir font-normal capitalize">
                      {formData.diamondShape}
                    </span>
                  </span>
                  <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2">
                    {BESPOKE_SHAPES.map((shape) => {
                      const active = formData.diamondShape === shape.name;
                      return (
                        <button
                          key={shape.name}
                          type="button"
                          onClick={() =>
                            setFormData((prev) => ({
                              ...prev,
                              diamondShape: shape.name,
                            }))
                          }
                          className={`h-16 rounded-sm border flex flex-col items-center justify-center gap-1 px-1 transition-all ${
                            active
                              ? "border-plum-noir bg-pearl text-plum-noir"
                              : "border-border-pearl bg-pure-white text-muted hover:border-plum-noir/60"
                          }`}
                        >
                          {shape.slug ? (
                            <StoneShapeIcon
                              shapeId={shape.slug}
                              className="w-6 h-6"
                              strokeWidth={active ? 1.15 : 0.85}
                            />
                          ) : (
                            <Sparkles className="w-4 h-4 text-plum-noir" />
                          )}
                          <span className="font-inter text-[9.5px] tracking-wide truncate max-w-full">
                            {shape.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Row 4: Carat Target, Stone & Budget */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div>
                    <label htmlFor="caratTarget" className={labelClass}>
                      Center Carat Target
                    </label>
                    <select
                      id="caratTarget"
                      name="caratTarget"
                      value={formData.caratTarget}
                      onChange={handleInputChange}
                      className={`${inputClass} cursor-pointer`}
                    >
                      <option value="Undecided">Undecided</option>
                      <option value="Under 1.00ct">Under 1.00ct</option>
                      <option value="1.00ct – 1.50ct">1.00ct – 1.50ct</option>
                      <option value="1.50ct – 2.00ct">1.50ct – 2.00ct</option>
                      <option value="2.00ct – 3.00ct">2.00ct – 3.00ct</option>
                      <option value="3.00ct+">3.00ct+</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="preferredStone" className={labelClass}>
                      Center Stone Type
                    </label>
                    <select
                      id="preferredStone"
                      name="preferredStone"
                      value={formData.preferredStone}
                      onChange={handleInputChange}
                      className={`${inputClass} cursor-pointer`}
                    >
                      <option value="Lab-Grown Diamond">
                        Lab-Grown Diamond
                      </option>
                      <option value="Colored Lab Diamond">
                        Colored Lab Diamond
                      </option>
                      <option value="Sapphire / Gemstone">
                        Sapphire / Gemstone
                      </option>
                      <option value="Emerald">Emerald</option>
                      <option value="Ruby">Ruby</option>
                      <option value="No Stone (Solid Metal)">
                        No Stone (Solid Metal)
                      </option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="budget" className={labelClass}>
                      Target Budget ($ USD){" "}
                      <span className="text-plum-noir">*</span>
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      required
                      value={formData.budget}
                      onChange={handleInputChange}
                      className={`${inputClass} cursor-pointer`}
                    >
                      <option value="">Select budget</option>
                      <option value="Under $1,000">Under $1,000</option>
                      <option value="$1,000 – $2,500">$1,000 – $2,500</option>
                      <option value="$2,500 – $5,000">$2,500 – $5,000</option>
                      <option value="$5,000 – $10,000">$5,000 – $10,000</option>
                      <option value="Above $10,000">Above $10,000</option>
                    </select>
                  </div>
                </div>

                {/* Row 5: Occasion & Inspiration URL */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="occasion" className={labelClass}>
                      Occasion or Proposal Date
                    </label>
                    <input
                      type="text"
                      id="occasion"
                      name="occasion"
                      value={formData.occasion}
                      onChange={handleInputChange}
                      placeholder="e.g. Engagement in August, Anniversary"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="inspirationUrl" className={labelClass}>
                      Inspiration Link (Optional)
                    </label>
                    <div className="relative">
                      <Link2 className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="url"
                        id="inspirationUrl"
                        name="inspirationUrl"
                        value={formData.inspirationUrl}
                        onChange={handleInputChange}
                        placeholder="Pinterest, Instagram, or URL"
                        className={`${inputClass} pl-10`}
                      />
                    </div>
                  </div>
                </div>

                {/* Row 6: Vision */}
                <div>
                  <label htmlFor="vision" className={labelClass}>
                    Describe Your Dream Design{" "}
                    <span className="text-plum-noir">*</span>
                  </label>
                  <textarea
                    id="vision"
                    name="vision"
                    required
                    rows={4}
                    value={formData.vision}
                    onChange={handleInputChange}
                    placeholder="Share gallery details, hidden halos, band thickness, prong count, engraving ideas, or anything you'd love included..."
                    className={`${inputClass} resize-y`}
                  />
                </div>

                {/* Row 7: Multi-Image Reference Upload (Up to 3 via ImageKit) */}
                <div>
                  <label className={labelClass}>
                    Reference Photos{" "}
                    <span className="text-muted lowercase tracking-normal font-normal">
                      (optional, up to {MAX_FILES} photos &bull; max 5MB each)
                    </span>
                  </label>

                  {attachments.length < MAX_FILES && (
                    <div className="relative border-2 border-dashed border-border-pearl hover:border-plum-noir bg-pure-white p-6 text-center transition-colors cursor-pointer flex flex-col items-center justify-center rounded-sm">
                      <input
                        type="file"
                        multiple
                        accept="image/jpeg, image/png, image/webp, image/avif"
                        onChange={handleFileChange}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        title="Upload reference photos"
                      />
                      <UploadCloud className="w-7 h-7 text-plum-noir mb-2" />
                      <span className="font-inter text-[13px] font-medium text-ink">
                        Click or drag sketches &amp; inspiration photos (
                        {attachments.length}/{MAX_FILES})
                      </span>
                      <span className="font-inter text-[11px] text-muted mt-1">
                        JPG, PNG, WebP, or AVIF &bull; Front angle, side gallery,
                        or hand reference
                      </span>
                    </div>
                  )}

                  {attachments.length > 0 && (
                    <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {attachments.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center gap-3 border border-border-pearl p-2.5 bg-pure-white rounded-sm"
                        >
                          {item.preview ? (
                            // Local base64 FileReader preview
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={item.preview}
                              alt={item.file.name}
                              className="w-12 h-12 object-cover border border-border-pearl shrink-0"
                            />
                          ) : (
                            <div className="w-12 h-12 bg-pearl flex items-center justify-center shrink-0">
                              <ImageIcon className="w-5 h-5 text-muted" />
                            </div>
                          )}
                          <div className="flex-1 min-w-0">
                            <p className="font-inter text-[12px] text-ink truncate">
                              {item.file.name}
                            </p>
                            <p className="font-inter text-[10.5px] text-muted">
                              {(item.file.size / 1024 / 1024).toFixed(2)} MB
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeAttachment(item.id)}
                            className="p-1.5 hover:bg-pearl text-muted hover:text-ink transition-colors shrink-0"
                            aria-label={`Remove ${item.file.name}`}
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {uploadError && (
                    <p className="text-red-700 text-[12px] font-inter mt-2">
                      {uploadError}
                    </p>
                  )}
                </div>

                {/* Row 8: Heard About Us */}
                <div>
                  <label htmlFor="heardAboutUs" className={labelClass}>
                    How Did You Hear About Us?
                  </label>
                  <select
                    id="heardAboutUs"
                    name="heardAboutUs"
                    value={formData.heardAboutUs}
                    onChange={handleInputChange}
                    className={`${inputClass} cursor-pointer`}
                  >
                    <option value="">Select an option</option>
                    <option value="Instagram">Instagram</option>
                    <option value="TikTok">TikTok</option>
                    <option value="Pinterest">Pinterest</option>
                    <option value="Google Search">Google Search</option>
                    <option value="Friend or Family">Friend or Family</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-[54px] bg-plum-noir hover:bg-velvet-noir text-pure-white text-[12px] font-inter font-medium tracking-[2px] uppercase transition-colors duration-300 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center rounded-sm"
                  >
                    {isSubmitting
                      ? "SUBMITTING REQUEST..."
                      : "REQUEST COMPLIMENTARY 3D CAD QUOTE"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
