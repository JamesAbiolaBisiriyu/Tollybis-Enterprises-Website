"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import type { Product } from "@/data/products";
import { formatNaira } from "@/lib/cart";

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  return (
    <article className="group rounded-xl border border-white/80 bg-white shadow-sm overflow-hidden">
      <div className="relative aspect-video">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          priority={false}
          className="object-cover"
          loading="lazy"
        />
        <button
          onClick={() => add(product)}
          className="absolute bottom-3 right-3 tap-target bg-whatsapp text-white rounded-full p-2 hover:bg-whatsapp-hover transition-colors shadow-md"
          aria-label={`Add ${product.name} to cart`}
        >
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold text-navy-900">{product.name}</h3>
        <p className="text-sm text-navy-600">{product.sizeRange}</p>
        <div className="mt-2 flex items-baseline gap-1">
          <span className="text-xl font-bold text-navy-900">{formatNaira(product.price)}</span>
        </div>
        <Link
          href="/shop"
          className="mt-3 block tap-target text-center py-2 rounded-md bg-navy-900 text-white text-sm font-medium hover:bg-navy-800 transition-colors"
        >
          View details
        </Link>
      </div>
    </article>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
