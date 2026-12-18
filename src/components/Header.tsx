"use client";

import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { site } from "@/data/site";
import { navLinks } from "@/data/site";

export function Header() {
  const { itemCount } = useCart();
  return (
    <header className="sticky top-0 z-40 border-b border-white/60 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-6 md:py-3">
        <div className="flex items-center gap-2 tap-target">
          <span className="text-2xl font-bold tracking-tight text-navy-900">
            {site.name}
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-navy-700">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="tap-target px-3 py-2 rounded-md hover:bg-ice-blue-light hover:text-navy-900 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          <button className="tap-target bg-navy-900 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-navy-800 transition-colors">
            Order
            <span className="ml-1 inline-flex items-center justify-center w-5 h-5 text-[10px] font-bold rounded-full bg-ice-blue text-navy-900">
              {itemCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
