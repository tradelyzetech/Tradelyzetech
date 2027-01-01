export interface ManufacturingSkuInput {
  baseSku?: string | null;
  karat?: string | null;
  colour?: string | null;
  size?: string | null;
  shape?: string | null;
  carat?: string | null;
}

function cleanToken(value?: string | null): string {
  return (value || "")
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, "")
    .slice(0, 6);
}

export function computeManufacturingSku(input: ManufacturingSkuInput): string {
  const base = (input.baseSku || "TLZ").trim().toUpperCase();
  const parts = [
    base,
    cleanToken(input.karat),
    cleanToken(input.colour)?.slice(0, 2),
    cleanToken(input.shape)?.slice(0, 3),
    cleanToken(input.carat),
    cleanToken(input.size),
  ].filter(Boolean);

  return parts.join("-");
}
