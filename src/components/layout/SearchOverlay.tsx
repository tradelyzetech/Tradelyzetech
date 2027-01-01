"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Search, X, ArrowRight } from "lucide-react";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import { MediaImage } from "@/components/media/MediaImage";

interface SearchResult {
  id: string;
  name: string;
  slug: string;
  category: string;
  sku: string | null;
  priceUsd: number;
  imageUrl: string | null;
}

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const { formatFromUsd } = useCurrency();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const handleQueryChange = (nextQuery: string) => {
    setQuery(nextQuery);
    if (nextQuery.trim().length < 2) {
      setResults([]);
      setLoading(false);
    }
  };

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) return;

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `/api/search?q=${encodeURIComponent(trimmed)}`,
          { signal: controller.signal }
        );
        if (res.ok) {
          const data = await res.json();
          setResults(Array.isArray(data.results) ? data.results : []);
        }
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setResults([]);
        }
      } finally {
        setLoading(false);
      }
    }, 220);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search jewelry"
      className="fixed inset-0 z-50 bg-ink/45 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full bg-pure-white border-b border-border-pearl shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-8">
          <div className="flex items-center gap-4 border-b border-plum-noir pb-3">
            <Search className="h-5 w-5 text-plum-noir shrink-0" />
            <input
              type="search"
              autoFocus
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder="Search oval rings, hidden halo, tennis bracelets, SKU..."
              className="w-full bg-transparent text-base sm:text-lg text-ink placeholder:text-muted/70 focus:outline-none"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="p-1.5 text-muted hover:text-ink transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-6 min-h-[120px]">
            {loading ? (
              <p className="text-xs uppercase tracking-[0.2em] text-muted">
                Searching collection...
              </p>
            ) : query.trim().length >= 2 && results.length === 0 ? (
              <p className="text-sm text-muted">
                No pieces found for &ldquo;{query.trim()}&rdquo;. Try searching
                &ldquo;ring&rdquo;, &ldquo;oval&rdquo;, or &ldquo;bracelet&rdquo;.
              </p>
            ) : results.length > 0 ? (
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {results.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={`/shop/${item.slug}`}
                      onClick={onClose}
                      className="flex items-center gap-4 rounded-sm border border-border-pearl p-3 hover:border-plum-noir hover:bg-pearl/60 transition-colors"
                    >
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden bg-pearl">
                        <MediaImage
                          src={item.imageUrl}
                          alt={item.name}
                          fill
                          sizes="64px"
                          transformWidth={160}
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] uppercase tracking-[0.18em] text-muted">
                          {item.category}
                        </p>
                        <p className="truncate font-serif text-lg text-ink">
                          {item.name}
                        </p>
                        <p className="text-xs font-medium text-plum-noir">
                          {formatFromUsd(item.priceUsd)}
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[11px] uppercase tracking-[0.18em] text-muted mr-2">
                  Popular:
                </span>
                {["Rings", "Hidden Halo", "Earrings", "Tennis Bracelet"].map(
                  (term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => handleQueryChange(term)}
                      className="rounded-full border border-border-pearl px-3.5 py-1.5 text-xs text-ink hover:border-plum-noir hover:bg-plum-noir hover:text-pure-white transition-colors"
                    >
                      {term}
                    </button>
                  )
                )}
                <Link
                  href="/shop"
                  onClick={onClose}
                  className="ml-auto inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.18em] text-plum-noir hover:opacity-75"
                >
                  <span>View All</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
