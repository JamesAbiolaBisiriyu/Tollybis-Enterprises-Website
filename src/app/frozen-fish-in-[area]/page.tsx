import type { Metadata } from "next";
import { Breadcrumb } from "@/components/AnnouncementBar";
import { ProductGrid } from "@/components/ProductCard";
import { getProductsByCategory } from "@/data/products";
import { site } from "@/data/site";

type AreaPageProps = {
  params: Promise<{ area: string }>;
};

function areaName(slug: string) {
  return decodeURIComponent(slug)
    .replace(/-/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export async function generateMetadata({ params }: AreaPageProps): Promise<Metadata> {
  const { area } = await params;
  const name = areaName(area);
  return {
    title: `Frozen fish in ${name} — ${site.name}`,
    description: `Order frozen fish for delivery in ${name}.`,
  };
}

export default async function FrozenFishAreaPage({ params }: AreaPageProps) {
  const { area } = await params;
  const name = areaName(area);
  const fish = getProductsByCategory("fish");

  return (
    <section className="px-4 py-12 md:px-6 md:py-16">
      <div className="max-w-7xl mx-auto">
        <Breadcrumb area={name} />
        <h1 className="text-2xl font-bold text-navy-900 md:text-3xl mb-3">Frozen fish in {name}</h1>
        <p className="text-navy-700 mb-8 max-w-2xl">
          Same-day frozen fish delivery in {name}. Choose a cut and order on WhatsApp.
        </p>
        <ProductGrid products={fish} />
      </div>
    </section>
  );
}
