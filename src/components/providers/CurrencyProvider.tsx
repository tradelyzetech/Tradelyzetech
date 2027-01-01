"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  CURRENCY_COOKIE_NAME,
  CURRENCIES,
  convertFromUsd,
  formatMoney,
  type SupportedCountry,
  type SupportedCurrency,
} from "@/config/currency";

interface CurrencyContextValue {
  country: SupportedCountry;
  currency: SupportedCurrency;
  symbol: string;
  label: string;
  cadPerUsdRate: number;
  setCountry: (next: SupportedCountry) => void;
  formatFromUsd: (
    usdAmount: number,
    options?: { minimumFractionDigits?: number; maximumFractionDigits?: number }
  ) => string;
  convertPrice: (usdAmount: number) => number;
}

const CurrencyContext = createContext<CurrencyContextValue | null>(null);
const listeners = new Set<() => void>();

function subscribeCurrency(callback: () => void) {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

function readCountryCookie(fallback: SupportedCountry): SupportedCountry {
  if (typeof document === "undefined") return fallback;
  const match = document.cookie.match(
    new RegExp(`(?:^|; )${CURRENCY_COOKIE_NAME}=(US|CA)`)
  );
  if (match && (match[1] === "US" || match[1] === "CA")) {
    return match[1];
  }
  return fallback;
}

interface CurrencyProviderProps {
  initialCountry: SupportedCountry;
  initialCadPerUsdRate: number;
  children: ReactNode;
}

export function CurrencyProvider({
  initialCountry,
  initialCadPerUsdRate,
  children,
}: CurrencyProviderProps) {
  const country = useSyncExternalStore(
    subscribeCurrency,
    () => readCountryCookie(initialCountry),
    () => initialCountry
  );

  const cadPerUsdRate =
    initialCadPerUsdRate > 0
      ? initialCadPerUsdRate
      : CURRENCIES.CA.defaultRateFromUsd;

  const setCountry = useCallback((next: SupportedCountry) => {
    document.cookie = `${CURRENCY_COOKIE_NAME}=${next}; path=/; max-age=${
      60 * 60 * 24 * 365
    }; SameSite=Lax`;
    listeners.forEach((listener) => listener());
  }, []);

  const value = useMemo<CurrencyContextValue>(() => {
    const def = CURRENCIES[country];
    return {
      country,
      currency: def.currency,
      symbol: def.symbol,
      label: def.label,
      cadPerUsdRate,
      setCountry,
      convertPrice: (usdAmount: number) =>
        convertFromUsd(usdAmount, def.currency, cadPerUsdRate),
      formatFromUsd: (usdAmount, options) =>
        formatMoney(
          convertFromUsd(usdAmount, def.currency, cadPerUsdRate),
          def.currency,
          options
        ),
    };
  }, [country, cadPerUsdRate, setCountry]);

  return (
    <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>
  );
}

export function useCurrency(): CurrencyContextValue {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    throw new Error("useCurrency must be used within CurrencyProvider.");
  }
  return ctx;
}
