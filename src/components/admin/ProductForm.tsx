"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Upload, X } from "lucide-react";
import { MediaImage } from "@/components/media/MediaImage";

export interface ProductFormValues {
  id?: string;
  name: string;
  slug: string;
  sku: string;
  category: string;
  settingStyle: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  priceUsd: string;
  comparePriceUsd: string;
  karat: string;
  weightGrams: string;
  netGoldWeight: string;
  diamondNetAmount: string;
  makingNetAmount: string;
  otherNetAmount: string;
  taxPercentage: string;
  sizeOptionsCsv: string;
  colourOptionsCsv: string;
  availableKaratsCsv: string;
  diamondWeightVariantsCsv: string;
  images: string[];
  videoUrl: string;
  stockQuantity: string;
  isFeatured: boolean;
  isActive: boolean;
}

const DEFAULT_VALUES: ProductFormValues = {
  name: "",
  slug: "",
  sku: "",
  category: "Rings",
  settingStyle: "",
  description: "",
  seoTitle: "",
  seoDescription: "",
  priceUsd: "0",
  comparePriceUsd: "",
  karat: "14K",
  weightGrams: "0",
  netGoldWeight: "0",
  diamondNetAmount: "0",
  makingNetAmount: "0",
  otherNetAmount: "0",
  taxPercentage: "0",
  sizeOptionsCsv: "4, 5, 6, 7, 8",
  colourOptionsCsv: "White Gold|#E5E7EB, Yellow Gold|#D4AF6A, Rose Gold|#D69E8C",
  availableKaratsCsv: "14K, 18K, Platinum",
  diamondWeightVariantsCsv: "1.00 ct, 1.50 ct, 2.00 ct",
  images: [],
  videoUrl: "",
  stockQuantity: "10",
  isFeatured: false,
  isActive: true,
};

function splitCsv(raw: string): string[] {
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

export function ProductForm({
  initialValues,
  mode,
}: {
  initialValues?: Partial<ProductFormValues>;
  mode: "create" | "edit";
}) {
  const router = useRouter();
  const [form, setForm] = useState<ProductFormValues>({
    ...DEFAULT_VALUES,
    ...initialValues,
  });
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const update = <K extends keyof ProductFormValues>(
    key: K,
    value: ProductFormValues[K]
  ) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", "products");
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "ImageKit upload failed.");
      } else if (data.url) {
        if (data.fileType === "video") {
          update("videoUrl", data.url);
        } else {
          update("images", [...form.images, data.url]);
        }
      }
    } catch {
      setError("Network error during upload.");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const payload = {
      name: form.name,
      slug:
        form.slug ||
        form.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
      sku: form.sku || null,
      category: form.category,
      settingStyle: form.settingStyle || null,
      description: form.description || null,
      seoTitle: form.seoTitle || null,
      seoDescription: form.seoDescription || null,
      priceUsd: Number(form.priceUsd) || 0,
      comparePriceUsd: form.comparePriceUsd ? Number(form.comparePriceUsd) : null,
      karat: form.karat,
      weightGrams: Number(form.weightGrams) || 0,
      netGoldWeight: Number(form.netGoldWeight) || 0,
      diamondNetAmount: Number(form.diamondNetAmount) || 0,
      makingNetAmount: Number(form.makingNetAmount) || 0,
      otherNetAmount: Number(form.otherNetAmount) || 0,
      taxPercentage: Number(form.taxPercentage) || 0,
      sizeOptions: splitCsv(form.sizeOptionsCsv),
      colourOptions: splitCsv(form.colourOptionsCsv),
      availableKarats: splitCsv(form.availableKaratsCsv),
      diamondWeightVariants: splitCsv(form.diamondWeightVariantsCsv),
      images: form.images,
      videoUrl: form.videoUrl || null,
      stockQuantity: Number.parseInt(form.stockQuantity, 10) || 0,
      isFeatured: form.isFeatured,
      isActive: form.isActive,
    };

    try {
      const url =
        mode === "edit" && form.id
          ? `/api/admin/products/${form.id}`
          : "/api/admin/products";
      const res = await fetch(url, {
        method: mode === "edit" ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Unable to save product.");
      } else {
        router.push("/admin/products");
        router.refresh();
      }
    } catch {
      setError("Network error while saving.");
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full border border-border-pearl bg-pure-white px-3.5 py-2.5 text-sm text-ink focus:border-plum-noir focus:outline-none";

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-4xl">
      {/* Basics */}
      <section className="border border-border-pearl bg-pearl p-6 space-y-4">
        <h2 className="font-serif text-2xl text-ink">Product Details</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
              Name *
            </label>
            <input
              required
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
              URL Slug *
            </label>
            <input
              required
              value={form.slug}
              onChange={(e) => update("slug", e.target.value)}
              placeholder="solstice-oval-ring"
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
              SKU
            </label>
            <input
              value={form.sku}
              onChange={(e) => update("sku", e.target.value)}
              placeholder="TLZ-RNG-009"
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
              Category *
            </label>
            <select
              value={form.category}
              onChange={(e) => update("category", e.target.value)}
              className={inputClass}
            >
              <option>Rings</option>
              <option>Earrings</option>
              <option>Necklaces</option>
              <option>Bracelets</option>
              <option>Pendants</option>
              <option>Sets</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
              Setting Style Slug
            </label>
            <input
              value={form.settingStyle}
              onChange={(e) => update("settingStyle", e.target.value)}
              placeholder="hidden-halo"
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
              Stock Quantity
            </label>
            <input
              type="number"
              min="0"
              value={form.stockQuantity}
              onChange={(e) => update("stockQuantity", e.target.value)}
              className={inputClass}
            />
          </div>
        </div>
        <div>
          <label className="mb-1 block text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
            Description
          </label>
          <textarea
            rows={3}
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
            className={inputClass}
          />
        </div>
      </section>

      {/* Dynamic Pricing */}
      <section className="border border-border-pearl bg-pearl p-6 space-y-4">
        <h2 className="font-serif text-2xl text-ink">Dynamic Pricing (USD Basis)</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { label: "Default Karat", key: "karat" as const },
            { label: "Net Gold Wt (g)", key: "netGoldWeight" as const },
            { label: "Gross Wt (g)", key: "weightGrams" as const },
            { label: "Diamond Amt ($)", key: "diamondNetAmount" as const },
            { label: "Making Amt ($)", key: "makingNetAmount" as const },
            { label: "Other Amt ($)", key: "otherNetAmount" as const },
            { label: "Tax %", key: "taxPercentage" as const },
            { label: "Fallback Price ($)", key: "priceUsd" as const },
          ].map(({ label, key }) => (
            <div key={key}>
              <label className="mb-1 block text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
                {label}
              </label>
              <input
                value={form[key]}
                onChange={(e) => update(key, e.target.value)}
                className={inputClass}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Variants */}
      <section className="border border-border-pearl bg-pearl p-6 space-y-4">
        <h2 className="font-serif text-2xl text-ink">Options &amp; Variants</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
              Available Karats (comma separated)
            </label>
            <input
              value={form.availableKaratsCsv}
              onChange={(e) => update("availableKaratsCsv", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1 block text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
              Sizes (comma separated)
            </label>
            <input
              value={form.sizeOptionsCsv}
              onChange={(e) => update("sizeOptionsCsv", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1 block text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
              Metal Colours (Name|#hex)
            </label>
            <input
              value={form.colourOptionsCsv}
              onChange={(e) => update("colourOptionsCsv", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1 block text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
              Carat Options (comma separated)
            </label>
            <input
              value={form.diamondWeightVariantsCsv}
              onChange={(e) => update("diamondWeightVariantsCsv", e.target.value)}
              className={inputClass}
            />
          </div>
        </div>
      </section>

      {/* ImageKit Media */}
      <section className="border border-border-pearl bg-pearl p-6 space-y-4">
        <h2 className="font-serif text-2xl text-ink">ImageKit Media</h2>
        <label className="flex cursor-pointer items-center justify-center gap-2 border border-dashed border-plum-noir/40 bg-pure-white px-4 py-5 text-xs uppercase tracking-[0.16em] text-plum-noir hover:bg-pearl/50">
          <Upload className="h-4 w-4" />
          <span>
            {uploading ? "Uploading to ImageKit..." : "Upload Product Image or Video"}
          </span>
          <input
            type="file"
            accept="image/*,video/*"
            onChange={handleImageUpload}
            disabled={uploading}
            className="hidden"
          />
        </label>

        {form.images.length > 0 ? (
          <div className="flex flex-wrap gap-3">
            {form.images.map((url, idx) => (
              <div
                key={`${url}-${idx}`}
                className="relative h-24 w-20 overflow-hidden border border-border-pearl bg-pure-white"
              >
                <MediaImage
                  src={url}
                  alt={`Product image ${idx + 1}`}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={() =>
                    update(
                      "images",
                      form.images.filter((_, i) => i !== idx)
                    )
                  }
                  aria-label="Remove image"
                  className="absolute right-1 top-1 bg-velvet-noir/85 p-0.5 text-pure-white"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        ) : null}
      </section>

      {/* SEO & Flags */}
      <section className="border border-border-pearl bg-pearl p-6 space-y-4">
        <h2 className="font-serif text-2xl text-ink">SEO &amp; Visibility</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <input
            placeholder="SEO Meta Title"
            value={form.seoTitle}
            onChange={(e) => update("seoTitle", e.target.value)}
            className={inputClass}
          />
          <input
            placeholder="SEO Meta Description"
            value={form.seoDescription}
            onChange={(e) => update("seoDescription", e.target.value)}
            className={inputClass}
          />
        </div>
        <div className="flex flex-wrap gap-6 pt-2 text-sm text-ink">
          <label className="inline-flex items-center gap-2">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => update("isActive", e.target.checked)}
              className="accent-plum-noir"
            />
            Active (visible on storefront)
          </label>
          <label className="inline-flex items-center gap-2">
            <input
              type="checkbox"
              checked={form.isFeatured}
              onChange={(e) => update("isFeatured", e.target.checked)}
              className="accent-plum-noir"
            />
            Featured on Homepage
          </label>
        </div>
      </section>

      {error ? (
        <p className="border border-plum-noir/40 bg-pearl px-4 py-3 text-xs text-plum-noir">
          {error}
        </p>
      ) : null}

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={saving || uploading}
          className="bg-plum-noir px-8 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-pure-white hover:bg-velvet-noir disabled:opacity-50"
        >
          {saving ? "Saving..." : mode === "edit" ? "Save Changes" : "Create Product"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin/products")}
          className="border border-border-pearl px-6 py-3.5 text-xs uppercase tracking-[0.18em] text-ink hover:border-plum-noir"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
