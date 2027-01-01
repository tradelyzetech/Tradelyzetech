import { BRAND_CONFIG } from "@/config/brand";

export function normalizeWhatsAppNumber(raw?: string): string {
  return (raw || BRAND_CONFIG.contact.whatsappNumber || "").replace(/\D/g, "");
}

export function buildWhatsAppUrl(message?: string): string {
  const digits = normalizeWhatsAppNumber();
  const text =
    message ||
    `Hello ${BRAND_CONFIG.name}, I would like assistance with your lab-grown diamond jewelry.`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function buildProductWhatsAppUrl(params: {
  name: string;
  sku?: string | null;
  url?: string;
}): string {
  const skuPart = params.sku ? ` (SKU: ${params.sku})` : "";
  const urlPart = params.url ? `\n${params.url}` : "";
  return buildWhatsAppUrl(
    `Hello ${BRAND_CONFIG.name}, I have a question about "${params.name}"${skuPart}.${urlPart}`
  );
}
