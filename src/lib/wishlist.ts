"use client";

import { useCallback, useSyncExternalStore } from "react";

const WISHLIST_STORAGE_KEY = "tlz_wishlist_v1";
const EMPTY_LIST: string[] = [];

const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedList: string[] = EMPTY_LIST;

function subscribeWishlist(callback: () => void) {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === WISHLIST_STORAGE_KEY) callback();
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }
  return () => {
    listeners.delete(callback);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

function getWishlistSnapshot(): string[] {
  if (typeof window === "undefined") return EMPTY_LIST;
  try {
    const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (raw === cachedRaw) return cachedList;
    cachedRaw = raw;
    if (!raw) {
      cachedList = EMPTY_LIST;
      return cachedList;
    }
    const parsed = JSON.parse(raw);
    cachedList = Array.isArray(parsed)
      ? parsed.map((id) => String(id))
      : EMPTY_LIST;
    return cachedList;
  } catch {
    return EMPTY_LIST;
  }
}

export function useWishlist() {
  const ids = useSyncExternalStore(
    subscribeWishlist,
    getWishlistSnapshot,
    () => EMPTY_LIST
  );

  const toggleWishlist = useCallback((productId: string) => {
    const current = getWishlistSnapshot();
    const key = String(productId);
    const next = current.includes(key)
      ? current.filter((id) => id !== key)
      : [...current, key];
    try {
      const serialized = JSON.stringify(next);
      cachedRaw = serialized;
      cachedList = next;
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, serialized);
    } catch {
      cachedList = next;
    }
    listeners.forEach((l) => l());
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("wishlist-updated"));
    }
  }, []);

  const isWishlisted = useCallback(
    (productId: string) => ids.includes(String(productId)),
    [ids]
  );

  return { ids, isWishlisted, toggleWishlist };
}
