"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  sku?: string | null;
  imageUrl?: string | null;
  /** Unit price stored in USD basis; displayed in active currency (USD/CAD). */
  unitPriceUsd: number;
  quantity: number;
  selectedSize?: string | null;
  selectedColour?: string | null;
  selectedKarat?: string | null;
  selectedShape?: string | null;
  selectedDiamondWeight?: string | null;
  engravingText?: string | null;
  engravingFont?: string | null;
}

export type AddToCartInput = Omit<CartItem, "key" | "quantity"> & {
  quantity?: number;
};

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  subtotalUsd: number;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (input: AddToCartInput) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
}

const STORAGE_KEY = "tlz_cart_v1";
const EMPTY_CART: CartItem[] = [];
const CartContext = createContext<CartContextValue | null>(null);

const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedItems: CartItem[] = EMPTY_CART;

function subscribeCart(callback: () => void) {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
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

function getCartSnapshot(): CartItem[] {
  if (typeof window === "undefined") return EMPTY_CART;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedItems;
    cachedRaw = raw;
    if (!raw) {
      cachedItems = EMPTY_CART;
      return cachedItems;
    }
    const parsed = JSON.parse(raw);
    cachedItems = Array.isArray(parsed) ? parsed : EMPTY_CART;
    return cachedItems;
  } catch {
    return EMPTY_CART;
  }
}

function writeCart(next: CartItem[]) {
  try {
    const serialized = JSON.stringify(next);
    cachedRaw = serialized;
    cachedItems = next;
    window.localStorage.setItem(STORAGE_KEY, serialized);
  } catch {
    cachedItems = next;
  }
  listeners.forEach((listener) => listener());
}

function makeItemKey(input: AddToCartInput): string {
  return [
    input.productId,
    input.selectedSize || "",
    input.selectedColour || "",
    input.selectedKarat || "",
    input.selectedShape || "",
    input.selectedDiamondWeight || "",
    input.engravingText || "",
    input.engravingFont || "",
  ].join("::");
}

export function CartProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(
    subscribeCart,
    getCartSnapshot,
    () => EMPTY_CART
  );
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addItem = useCallback((input: AddToCartInput) => {
    const qty = Math.max(1, input.quantity ?? 1);
    const key = makeItemKey(input);
    const prev = getCartSnapshot();
    const existing = prev.find((item) => item.key === key);
    const next = existing
      ? prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + qty } : item
        )
      : [...prev, { ...input, key, quantity: qty }];
    writeCart(next);
    setIsDrawerOpen(true);
  }, []);

  const updateQuantity = useCallback((key: string, quantity: number) => {
    const prev = getCartSnapshot();
    const next =
      quantity <= 0
        ? prev.filter((item) => item.key !== key)
        : prev.map((item) => (item.key === key ? { ...item, quantity } : item));
    writeCart(next);
  }, []);

  const removeItem = useCallback((key: string) => {
    const prev = getCartSnapshot();
    writeCart(prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    writeCart(EMPTY_CART);
  }, []);

  const value = useMemo<CartContextValue>(() => {
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotalUsd = items.reduce(
      (sum, item) => sum + item.unitPriceUsd * item.quantity,
      0
    );
    return {
      items,
      itemCount,
      subtotalUsd,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    };
  }, [
    items,
    isDrawerOpen,
    openDrawer,
    closeDrawer,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  ]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider.");
  }
  return ctx;
}
