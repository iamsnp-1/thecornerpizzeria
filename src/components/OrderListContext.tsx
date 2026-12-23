"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export interface OrderListItem {
  key: string; // `${itemId}::${variantLabel}`
  itemId: string;
  name: string;
  categoryTitle: string;
  variantLabel: string;
  price: number;
  quantity: number;
}

interface OrderListContextValue {
  items: OrderListItem[];
  totalCount: number;
  totalPrice: number;
  isOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (entry: Omit<OrderListItem, "key" | "quantity">) => void;
  updateQty: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  clearList: () => void;
}

const STORAGE_KEY = "tcp_table_order_list_v1";

const OrderListContext = createContext<OrderListContextValue | null>(null);

export function OrderListProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<OrderListItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as OrderListItem[];
        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      }
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }, [items, hydrated]);

  const addItem = useCallback(
    (entry: Omit<OrderListItem, "key" | "quantity">) => {
      const key = `${entry.itemId}::${entry.variantLabel}`;
      setItems((prev) => {
        const existing = prev.find((it) => it.key === key);
        if (existing) {
          return prev.map((it) =>
            it.key === key ? { ...it, quantity: it.quantity + 1 } : it
          );
        }
        return [...prev, { ...entry, key, quantity: 1 }];
      });
    },
    []
  );

  const updateQty = useCallback((key: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((it) =>
          it.key === key ? { ...it, quantity: it.quantity + delta } : it
        )
        .filter((it) => it.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((it) => it.key !== key));
  }, []);

  const clearList = useCallback(() => setItems([]), []);
  const openDrawer = useCallback(() => setIsOpen(true), []);
  const closeDrawer = useCallback(() => setIsOpen(false), []);

  const totalCount = useMemo(
    () => items.reduce((sum, it) => sum + it.quantity, 0),
    [items]
  );

  const totalPrice = useMemo(
    () => items.reduce((sum, it) => sum + it.price * it.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      totalCount,
      totalPrice,
      isOpen,
      openDrawer,
      closeDrawer,
      addItem,
      updateQty,
      removeItem,
      clearList,
    }),
    [
      items,
      totalCount,
      totalPrice,
      isOpen,
      openDrawer,
      closeDrawer,
      addItem,
      updateQty,
      removeItem,
      clearList,
    ]
  );

  return (
    <OrderListContext.Provider value={value}>
      {children}
    </OrderListContext.Provider>
  );
}

export function useOrderList() {
  const ctx = useContext(OrderListContext);
  if (!ctx) {
    throw new Error("useOrderList must be used inside OrderListProvider");
  }
  return ctx;
}
