"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Breadcrumb } from "@/components/AnnouncementBar";
import { ProductGrid } from "@/components/ProductCard";
import { getProductsByCategory, categories } from "@/data/products";

export default function ShopClient() {
  const searchParams = useSearchParams();
  const category = searchParams.get("category") || "all";
  const filtered = getProductsByCategory(category);
  const currentCat = categories.find((c) => c.value === category);
  const title = currentCat ? currentCat.label : "All Products";

  return (
    <div className="flex flex-col flex-1">
      <Breadcrumb current={title} />
      <section className="px-4 py-12 md:px-6 md:py-16" id="shop">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl font-bold text-navy-900 mb-6">{title}</h1>
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            <Link
              href="/shop"
              className={`tap-target px-4 py-2 rounded-full border text-sm font-medium transition-colors ${
                category === "all"
                  ? "bg-navy-900 border-navy-900 text-white"
                  : "border-navy-200 text-navy-700 bg-white hover:bg-navy-50"
              }`}
            >
              All
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.value}
                href={`/shop?category=${cat.value}`}
                className={`tap-target px-4 py-2 rounded-full border text-sm font-medium transition-colors ${
                  category === cat.value
                    ? "bg-navy-900 border-navy-900 text-white"
                    : "border-navy-200 text-navy-700 bg-white hover:bg-navy-50"
                }`}
              >
                {cat.label}
              </Link>
            ))}
          </div>
          <p className="text-navy-600 mb-8">
            {filtered.length} product{filtered.length !== 1 ? "s" : ""} available
          </p>
          {filtered.length > 0 ? (
            <ProductGrid products={filtered} />
          ) : (
            <div className="text-center py-20 text-navy-500">
              No products found in this category.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
