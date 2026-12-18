"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useCart } from "@/components/CartProvider";

export function MobileBottomBar() {
  const { itemCount } = useCart();
  const pathname = usePathname();
  const category = useSearchParams().get("category");

  let active = "home";
  if (pathname.startsWith("/shop")) {
    active = category === "chicken" || category === "fish" ? category : "shop";
  } else if (pathname.startsWith("/cart")) {
    active = "order";
  } else if (pathname !== "/") {
    active = "";
  }

  const items = [
    { href: "/", label: "Home", key: "home" },
    { href: "/shop", label: "Shop", key: "shop" },
    { href: "/shop?category=chicken", label: "Chicken", key: "chicken" },
    { href: "/shop?category=fish", label: "Fish", key: "fish" },
    {
      href: "/cart",
      label: "Order",
      key: "order",
      badge: itemCount > 0 ? itemCount : undefined,
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/60 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="flex max-w-[600px] mx-auto px-2 py-2">
        {items.map((item) => {
          const isActive = active === item.key;
          return (
            <Link
              key={item.key}
              href={item.href}
              className={`relative flex-1 flex flex-col items-center justify-center gap-1 tap-target text-sm ${
                isActive ? "text-whatsapp" : "text-navy-500"
              } hover:text-whatsapp transition-colors`}
            >
              {item.badge && (
                <span className="absolute top-1 right-1 w-5 h-5 rounded-full bg-whatsapp text-[10px] font-bold text-white flex items-center justify-center">
                  {item.badge}
                </span>
              )}
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
