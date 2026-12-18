import Image from "next/image";
import { site } from "@/data/site";

export function Hero({ area }: { area: string }) {
  const areaText = area.startsWith("[TODO") ? "your area" : area;
  return (
    <section className="relative px-4 py-12 md:px-6 md:py-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center">
          <Image
            src="/images/hero-fish.jpg"
            alt="Fresh frozen fish for delivery"
            width={800}
            height={600}
            priority
            className="w-full max-w-md rounded-2xl shadow-lg object-cover"
          />
          <span className="mt-6 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ice-blue-light text-navy-900 text-xs font-semibold tracking-wide">
            Frozen fish in {areaText}
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-navy-900 md:text-4xl">
            Premium Frozen Fish Delivered to Your Door
          </h1>
          <p className="mt-3 text-navy-700 max-w-xl md:max-w-none">
            Same-day delivery across {areaText}. Order now on WhatsApp.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={`https://wa.me/${site.whatsapp}`}
              className="tap-target inline-flex items-center justify-center gap-2 bg-whatsapp text-white px-6 py-3 text-sm font-medium rounded-lg hover:bg-whatsapp-hover transition-colors"
            >
              <span>Order on WhatsApp</span>
            </a>
            <a
              href={`tel:${site.phone}`}
              className="tap-target inline-flex items-center justify-center gap-2 bg-white border border-navy-200 text-navy-900 px-6 py-3 text-sm font-medium rounded-lg hover:bg-navy-50 transition-colors"
            >
              <span>Call Us</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
