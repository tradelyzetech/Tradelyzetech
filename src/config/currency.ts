export type SupportedCountry = "US" | "CA";
export type SupportedCurrency = "USD" | "CAD";

export interface CurrencyDefinition {
  country: SupportedCountry;
  countryName: string;
  currency: SupportedCurrency;
  symbol: string;
  locale: string;
  label: string;
  /** Default fallback conversion factor relative to 1 USD (live value comes from DB in Phase 2/6). */
  defaultRateFromUsd: number;
}

export const DEFAULT_COUNTRY: SupportedCountry = "US";
export const DEFAULT_CURRENCY: SupportedCurrency = "USD";
export const CURRENCY_COOKIE_NAME = "tlz_country";

export const CURRENCIES: Record<SupportedCountry, CurrencyDefinition> = {
  US: {
    country: "US",
    countryName: "United States",
    currency: "USD",
    symbol: "$",
    locale: "en-US",
    label: "USA (USD $)",
    defaultRateFromUsd: 1,
  },
  CA: {
    country: "CA",
    countryName: "Canada",
    currency: "CAD",
    symbol: "CA$",
    locale: "en-CA",
    label: "Canada (CAD $)",
    defaultRateFromUsd: 1.38,
  },
};

export function getCurrencyByCountry(country?: string | null): CurrencyDefinition {
  if (country === "CA") return CURRENCIES.CA;
  return CURRENCIES.US;
}

export function formatMoney(
  amount: number,
  currency: SupportedCurrency = DEFAULT_CURRENCY,
  options?: { minimumFractionDigits?: number; maximumFractionDigits?: number }
): string {
  const locale = currency === "CAD" ? "en-CA" : "en-US";
  const safeAmount = Number.isFinite(amount) ? amount : 0;

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: options?.minimumFractionDigits ?? 0,
    maximumFractionDigits: options?.maximumFractionDigits ?? 0,
  }).format(safeAmount);
}

export function convertFromUsd(
  usdAmount: number,
  targetCurrency: SupportedCurrency,
  cadPerUsdRate: number = CURRENCIES.CA.defaultRateFromUsd
): number {
  const safeUsd = Number.isFinite(usdAmount) ? usdAmount : 0;
  if (targetCurrency === "USD") return safeUsd;
  const safeRate = cadPerUsdRate > 0 ? cadPerUsdRate : CURRENCIES.CA.defaultRateFromUsd;
  return safeUsd * safeRate;
}
