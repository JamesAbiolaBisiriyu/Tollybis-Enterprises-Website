import { Metadata } from "next";
import { Breadcrumb } from "@/components/AnnouncementBar";
import { Hero } from "@/components/Hero";
import { Benefits, AboutFish, DeliveryAreas, CategoryChips, ReviewSection, CTABand } from "@/components/sections";
import { ProductGrid } from "@/components/ProductCard";
import { products } from "@/data/products";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: `${site.name} — Frozen Fish Delivery`,
  description: "Premium frozen fish and frozen foods delivered to your doorstep in Lagos.",
};

export default function Home() {
  const area = site.targetArea;
  return (
    <div className="flex flex-col flex-1">
      <Breadcrumb area={area} />
      <Hero area={area} />
      <Benefits />
      <AboutFish />
      <DeliveryAreas area={area} />
      <CategoryChips />
      <ReviewSection />
      <CTABand area={area} />
      <section className="px-4 py-12 md:px-6 md:py-16" id="popular-items">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-navy-900">Popular items</h2>
            <a href="/shop" className="text-sm font-medium text-navy-900 hover:text-ice-blue transition-colors">
              View all
            </a>
          </div>
          <ProductGrid products={products} />
        </div>
      </section>
    </div>
  );
}
