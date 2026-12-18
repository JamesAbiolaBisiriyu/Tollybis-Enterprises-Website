import type { Product } from "@/data/products";

export type CartItem = Product & { quantity: number };

const STORAGE_KEY = "tollybis_cart";

function readCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CartItem =>
        item && typeof item.id === "string" && typeof item.quantity === "number",
    );
  } catch {
    return [];
  }
}

function writeCart(items: CartItem[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // localStorage unavailable — silently fall back
  }
}

export function getCart(): CartItem[] {
  return readCart();
}

export function addToCart(product: Product, quantity = 1): CartItem[] {
  const items = readCart();
  const existing = items.find((i) => i.id === product.id);
  if (existing) {
    existing.quantity += quantity;
  } else {
    items.push({ ...product, quantity });
  }
  writeCart(items);
  return items;
}

export function updateQuantity(productId: string, quantity: number): CartItem[] {
  const items = readCart();
  const item = items.find((i) => i.id === productId);
  if (item) {
    if (quantity <= 0) {
      return removeFromCart(productId);
    }
    item.quantity = quantity;
  }
  writeCart(items);
  return items;
}

export function removeFromCart(productId: string): CartItem[] {
  const items = readCart().filter((i) => i.id !== productId);
  writeCart(items);
  return items;
}

export function clearCart(): void {
  writeCart([]);
}

export function cartTotals(items: CartItem[]) {
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  return { itemCount, total };
}

export function buildWhatsAppMessage(items: CartItem[], total: number): string {
  if (items.length === 0) return "Hi Tollybis Nigeria Enterprises, I'd like to place an order.";
  const lines = items.map(
    (i) => `- ${i.name} (${i.sizeRange}) ×${i.quantity} = ₦${(i.price * i.quantity).toLocaleString()}`,
  );
  const body = `Hi Tollybis Nigeria Enterprises, I'd like to place an order:%0A%0A${lines.join(
    "%0A",
  )}%0A%0ATotal: ₦${total.toLocaleString()}`;
  return body;
}

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString()}`;
}
