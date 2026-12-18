"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { Product } from "@/data/products";
import {
  addToCart,
  buildWhatsAppMessage,
  cartTotals,
  clearCart,
  getCart,
  removeFromCart,
  updateQuantity,
} from "@/lib/cart";
import type { CartItem } from "@/lib/cart";

const CartContext = createContext<{
  items: CartItem[];
  itemCount: number;
  total: number;
  add: (product: Product, quantity?: number) => void;
  setQuantity: (productId: string, quantity: number) => void;
  remove: (productId: string) => void;
  clear: () => void;
  whatsappMessage: () => string;
} | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(getCart);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    setItems(getCart());
    setInitialized(true);
  }, []);

  const { itemCount, total } = cartTotals(items);

  const add = useCallback(
    (product: Product, quantity = 1) => {
      const next = addToCart(product, quantity);
      setItems(next);
    },
    [],
  );

  const setQuantity = useCallback((productId: string, quantity: number) => {
    const next = updateQuantity(productId, quantity);
    setItems(next);
  }, []);

  const remove = useCallback((productId: string) => {
    const next = removeFromCart(productId);
    setItems(next);
  }, []);

  const clear = useCallback(() => {
    clearCart();
    setItems([]);
  }, []);

  const whatsappMessage = useCallback(() => buildWhatsAppMessage(items, total), [items, total]);

  if (!initialized) return null;

  return (
    <CartContext.Provider
      value={{ items, itemCount, total, add, setQuantity, remove, clear, whatsappMessage }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}