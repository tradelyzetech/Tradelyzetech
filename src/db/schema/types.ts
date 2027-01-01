export interface ColourVariant {
  name: string;
  hex?: string;
  images?: string[];
  videoUrl?: string | null;
}

export interface SizeWeightVariant {
  size: string;
  netGoldWeight: number;
  weightGrams?: number;
}

export interface DiamondPriceMatrixRow {
  shape: string;
  carat: string;
  diamondNetAmount: number;
  otherDiamondWeight?: number;
  comparePriceUsd?: number | null;
  skuSuffix?: string;
}

export interface ShippingAddress {
  fullName: string;
  line1: string;
  line2?: string;
  city: string;
  stateOrProvince: string;
  postalCode: string;
  country: "US" | "CA";
  phone?: string;
}

export interface OrderItemPriceSnapshot {
  goldRate999Usd: number;
  karatRateUsd: number;
  netGoldWeight: number;
  goldAmountUsd: number;
  diamondAmountUsd: number;
  makingAmountUsd: number;
  otherAmountUsd: number;
  taxPercentage: number;
  cadPerUsdRate: number;
}

export interface OrderPricingBreakdown {
  currency: "USD" | "CAD";
  cadPerUsdRate: number;
  goldRate999Usd: number;
  subtotalUsd: number;
  discountUsd: number;
  shippingUsd: number;
  taxUsd: number;
  totalUsd: number;
  totalInOrderCurrency: number;
}

export interface HomepageHeroConfig {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  ctaLabel?: string;
  ctaHref?: string;
  imageUrl?: string;
}
