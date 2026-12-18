import { Suspense } from "react";
import type { Metadata } from "next";
import { site } from "@/data/site";
import ShopClient from "./ShopClient";

export const metadata: Metadata = {
  title: `${site.name} — Shop`,
  description: "Browse our frozen fish, chicken, seafood, and meat products.",
};

export default function ShopPage() {
  return (
    <Suspense fallback={<p className="px-4 py-12 text-navy-600">Loading products…</p>}>
      <ShopClient />
    </Suspense>
  );
}
