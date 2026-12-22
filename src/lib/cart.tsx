import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

import { cartTotals, type BowlConfig } from "@/lib/menu";

export interface CartItem {
  id: string;
  config: BowlConfig;
  quantity: number;
}

export interface Customer {
  name: string;
  phone: string;
  email: string;
  area: string;
  street: string;
  building: string;
  apartment: string;
  notes: string;
  payment: "cash" | "card";
}

export interface Order {
  number: string;
  items: CartItem[];
  customer: Customer;
  subtotal: number;
  delivery: number;
  total: number;
}

interface CartContextValue {
  items: CartItem[];
  count: number;
  lastOrder: Order | null;
  addItem: (config: BowlConfig) => void;
  setQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  placeOrder: (customer: Customer) => Order;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "acai-house-demo-cart";

// Demo-only cart: kept in the browser, nothing is sent anywhere.
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [lastOrder, setLastOrder] = useState<Order | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as { items?: CartItem[]; lastOrder?: Order | null };
        if (Array.isArray(saved.items)) setItems(saved.items);
        if (saved.lastOrder) setLastOrder(saved.lastOrder);
      }
    } catch {
      // Ignore unreadable saved carts.
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ items, lastOrder }));
    } catch {
      // Storage can be unavailable in private mode.
    }
  }, [items, lastOrder, loaded]);

  const addItem = useCallback((config: BowlConfig) => {
    setItems((prev) => [...prev, { id: crypto.randomUUID(), config, quantity: 1 }]);
  }, []);

  const setQuantity = useCallback((id: string, quantity: number) => {
    setItems((prev) =>
      quantity <= 0
        ? prev.filter((item) => item.id !== id)
        : prev.map((item) => (item.id === id ? { ...item, quantity: Math.min(quantity, 9) } : item)),
    );
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const placeOrder = useCallback(
    (customer: Customer): Order => {
      const order: Order = {
        number: `AH-${Math.floor(1000 + Math.random() * 9000)}`,
        items,
        customer,
        ...cartTotals(items),
      };
      setLastOrder(order);
      setItems([]);
      return order;
    },
    [items],
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      count: items.reduce((sum, item) => sum + item.quantity, 0),
      lastOrder,
      addItem,
      setQuantity,
      removeItem,
      placeOrder,
    }),
    [items, lastOrder, addItem, setQuantity, removeItem, placeOrder],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
