import { site } from "@/data/site";

export function Benefits() {
  return (
    <section className="px-4 py-12 md:px-6 md:py-16" id="why-buy">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-2xl font-bold text-navy-900 md:text-3xl mb-10">
          Why buy from us
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Cold chain guaranteed",
              desc: "Frozen fresh and delivered in insulated packaging.",
            },
            {
              title: "Same-day delivery",
              desc: "Order by cut-off and get it delivered today within Lagos.",
            },
            {
              title: "Cleaning & cutting",
              desc: "Fish cleaned and cut to your specification.",
            },
            {
              title: "Secure payment",
              desc: "Pay on delivery or via bank transfer.",
            },
          ].map((benefit, i) => (
            <li key={i} className="p-5 rounded-xl border border-white/80 bg-white shadow-sm">
              <h3 className="text-lg font-bold text-navy-900 mb-2">{benefit.title}</h3>
              <p className="text-sm text-navy-600">{benefit.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function AboutFish() {
  return (
    <section className="px-4 py-12 md:px-6 md:py-16 bg-ice-blue-light" id="about-fish">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-2xl font-bold text-navy-900 md:text-3xl mb-6">
          About our fish
        </h2>
        <p className="text-center max-w-2xl mx-auto text-navy-700 md:text-lg">
          We stock premium frozen fish including catfish, tilapia, mackerel (Titus), and stockfish.
          Every piece is cleaned, cut to your specification, and delivered frozen.
        </p>
      </div>
    </section>
  );
}

export function DeliveryAreas({ area }: { area: string }) {
  const areas = site.nearbyDeliveryAreas.filter((a) => !a.startsWith("[TODO"));
  const showAreas = areas.length > 0;
  return (
    <section className="px-4 py-12 md:px-6 md:py-16" id="delivery-areas">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-2xl font-bold text-navy-900 md:text-3xl mb-6">
          Delivery areas
        </h2>
        <p className="text-center text-navy-700 mb-8 md:text-lg">
          We deliver frozen foods across {areaText(area)} and surrounding neighbourhoods.
        </p>
        {showAreas ? (
          <div className="flex flex-wrap justify-center gap-3">
            {areas.map((a) => (
              <a
                key={a}
                href={`/frozen-fish-in-${encodeURIComponent(a.toLowerCase().replace(/\s+/g, "-"))}`}
                className="tap-target px-4 py-2 rounded-full border border-navy-200 text-navy-700 text-sm hover:bg-navy-50 transition-colors"
              >
                {a}
              </a>
            ))}
          </div>
        ) : (
          <p className="text-center text-navy-500 text-sm">[TODO: add nearby delivery areas]</p>
        )}
      </div>
    </section>
  );
}

function areaText(area: string) {
  return area.startsWith("[TODO") ? "Lagos" : area;
}

export function CategoryChips() {
  return (
    <section className="px-4 py-12 md:px-6 md:py-16" id="other-categories">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-2xl font-bold text-navy-900 md:text-3xl mb-10">
          Other frozen foods we deliver
        </h2>
        <div className="flex flex-wrap justify-center gap-3">
          {[
            { label: "Chicken", href: "/shop?category=chicken" },
            { label: "Seafood", href: "/shop?category=seafood" },
            { label: "Meat", href: "/shop?category=meat" },
          ].map((cat) => (
            <a
              key={cat.label}
              href={cat.href}
              className="tap-target px-5 py-2 rounded-full border border-navy-200 text-navy-700 text-sm hover:bg-navy-50 transition-colors"
            >
              {cat.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ReviewSection() {
  return null;
}

export function CTABand({ area }: { area: string }) {
  return (
    <section className="px-4 py-10 md:px-6 md:py-12 bg-navy-900 text-white" id="order-cta">
      <div className="max-w-7xl mx-auto">
        <div className="grid gap-4 md:grid-cols-2 md:gap-6 items-center text-center md:text-left">
          <div>
            <h3 className="text-lg font-bold mb-1">Order now</h3>
            <p className="text-sm text-ice-blue-light">{site.openingHours}</p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-3 md:gap-4">
            <a
              href={`https://wa.me/${site.whatsapp}`}
              className="tap-target inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-whatsapp text-white px-6 py-3 text-sm font-medium rounded-lg hover:bg-whatsapp-hover transition-colors"
            >
              WhatsApp Order
            </a>
            <a
              href={`tel:${site.phone}`}
              className="tap-target inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-white text-navy-900 px-6 py-3 text-sm font-medium rounded-lg hover:bg-ice-blue-light transition-colors"
            >
              Call Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
