"use client";

import { useState } from "react";
import { CheckCircle2, Upload } from "lucide-react";

export default function CustomOrderPage() {
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [country, setCountry] = useState<"US" | "CA">("US");
  const [jewelryType, setJewelryType] = useState("Engagement Ring");
  const [budgetRange, setBudgetRange] = useState("$1,500 – $3,000");
  const [preferredMetal, setPreferredMetal] = useState("14K White Gold");
  const [diamondShape, setDiamondShape] = useState("Oval");
  const [notes, setNotes] = useState("");
  const [referenceImageUrls, setReferenceImageUrls] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload/custom-order", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Image upload failed.");
      } else if (data.url) {
        setReferenceImageUrls((prev) => [...prev, data.url].slice(0, 5));
      }
    } catch {
      setError("Network error while uploading image.");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/custom-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          customerEmail,
          customerPhone,
          country,
          jewelryType,
          budgetRange,
          preferredMetal,
          diamondShape,
          notes,
          referenceImageUrls,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Could not submit request.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setError("Network error while submitting inquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-24 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-plum-noir mb-5" />
        <h1 className="font-serif text-4xl font-light text-ink">
          Bespoke Inquiry Received
        </h1>
        <p className="mt-3 text-sm text-muted">
          Our master jeweler will review your specifications and follow up with
          curated lab-grown diamond options and a CAD estimate.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-10 sm:py-16">
      <div className="text-center mb-10">
        <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-muted">
          Bespoke Atelier
        </p>
        <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-light text-ink">
          Design a Custom Piece
        </h1>
        <p className="mt-3 text-sm text-muted">
          Upload inspiration photos and share your desired cut, purity, and
          budget. We craft one-of-one pieces for USA &amp; Canada delivery.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="border border-border-pearl bg-pearl p-6 sm:p-8 space-y-5"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <input
            required
            placeholder="Your Name"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            className="border border-border-pearl bg-pure-white px-4 py-3 text-sm focus:border-plum-noir focus:outline-none"
          />
          <input
            required
            type="email"
            placeholder="Email Address"
            value={customerEmail}
            onChange={(e) => setCustomerEmail(e.target.value)}
            className="border border-border-pearl bg-pure-white px-4 py-3 text-sm focus:border-plum-noir focus:outline-none"
          />
          <input
            placeholder="Phone / WhatsApp (Optional)"
            value={customerPhone}
            onChange={(e) => setCustomerPhone(e.target.value)}
            className="border border-border-pearl bg-pure-white px-4 py-3 text-sm focus:border-plum-noir focus:outline-none"
          />
          <select
            value={country}
            onChange={(e) => setCountry(e.target.value as "US" | "CA")}
            className="border border-border-pearl bg-pure-white px-4 py-3 text-sm focus:border-plum-noir focus:outline-none"
          >
            <option value="US">United States (USD)</option>
            <option value="CA">Canada (CAD)</option>
          </select>
          <select
            value={jewelryType}
            onChange={(e) => setJewelryType(e.target.value)}
            className="border border-border-pearl bg-pure-white px-4 py-3 text-sm focus:border-plum-noir focus:outline-none"
          >
            <option>Engagement Ring</option>
            <option>Wedding Band</option>
            <option>Earrings</option>
            <option>Pendant / Necklace</option>
            <option>Tennis Bracelet</option>
            <option>Bridal Set</option>
          </select>
          <select
            value={budgetRange}
            onChange={(e) => setBudgetRange(e.target.value)}
            className="border border-border-pearl bg-pure-white px-4 py-3 text-sm focus:border-plum-noir focus:outline-none"
          >
            <option>$1,000 – $1,500</option>
            <option>$1,500 – $3,000</option>
            <option>$3,000 – $5,000</option>
            <option>$5,000+</option>
          </select>
          <select
            value={preferredMetal}
            onChange={(e) => setPreferredMetal(e.target.value)}
            className="border border-border-pearl bg-pure-white px-4 py-3 text-sm focus:border-plum-noir focus:outline-none"
          >
            <option>14K White Gold</option>
            <option>14K Yellow Gold</option>
            <option>14K Rose Gold</option>
            <option>18K White Gold</option>
            <option>18K Yellow Gold</option>
            <option>950 Platinum</option>
          </select>
          <select
            value={diamondShape}
            onChange={(e) => setDiamondShape(e.target.value)}
            className="border border-border-pearl bg-pure-white px-4 py-3 text-sm focus:border-plum-noir focus:outline-none"
          >
            <option>Oval</option>
            <option>Round</option>
            <option>Emerald</option>
            <option>Cushion</option>
            <option>Pear</option>
            <option>Radiant</option>
            <option>Marquise</option>
            <option>Princess</option>
          </select>
        </div>

        <textarea
          rows={4}
          placeholder="Describe your vision, carat target, ring size, or engraving..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full border border-border-pearl bg-pure-white px-4 py-3 text-sm focus:border-plum-noir focus:outline-none"
        />

        <div className="space-y-2">
          <label className="flex cursor-pointer items-center justify-center gap-2 border border-dashed border-plum-noir/40 bg-pure-white px-4 py-4 text-xs uppercase tracking-[0.16em] text-plum-noir hover:bg-pearl/50">
            <Upload className="h-4 w-4" />
            <span>
              {uploading
                ? "Uploading to ImageKit..."
                : "Upload Inspiration Photo (optional, max 5MB)"}
            </span>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              onChange={handleImageUpload}
              disabled={uploading || referenceImageUrls.length >= 5}
              className="hidden"
            />
          </label>
          {referenceImageUrls.length > 0 ? (
            <p className="text-xs text-muted">
              {referenceImageUrls.length} reference image(s) attached.
            </p>
          ) : null}
        </div>

        {error ? <p className="text-xs text-plum-noir">{error}</p> : null}

        <button
          type="submit"
          disabled={submitting || uploading}
          className="w-full bg-plum-noir py-4 text-xs font-medium uppercase tracking-[0.22em] text-pure-white hover:bg-velvet-noir transition-colors disabled:opacity-50"
        >
          {submitting ? "Submitting..." : "Submit Bespoke Request"}
        </button>
      </form>
    </div>
  );
}
