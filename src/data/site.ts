export type SocialLinks = {
  instagram?: string;
  facebook?: string;
  twitter?: string;
  tiktok?: string;
  whatsapp?: string;
};

export const site = {
  name: "Tollybis Nigeria Enterprises",
  tagline: "[TODO: tagline]",
  targetArea: "[TODO: target area]",
  targetAreaLandmark: "[TODO: landmark]",
  whatsapp: "234XXXXXXXXXX",
  phone: "[TODO: phone]",
  email: "[TODO: email]",
  openingHours: "[TODO: opening hours]",
  deliveryTime: "[TODO: delivery time]",
  deliveryFee: "[TODO: delivery fee]",
  paymentMethods: "[TODO: payment methods]",
  socialLinks: {
    instagram: "[TODO: instagram]",
    facebook: "[TODO: facebook]",
    twitter: "[TODO: twitter]",
    tiktok: "[TODO: tiktok]",
  } as SocialLinks,
  nearbyDeliveryAreas: ["[TODO: delivery area]"],
  image: "/images/og-image.jpg",
  url: "https://tollybis.example.com",
} as const;

export const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  image: site.image,
  telephone: site.whatsapp,
  address: {
    "@type": "PostalAddress",
    addressLocality: site.targetArea,
    addressCountry: "NG",
  },
  geo: {
    "@type": "GeoCoordinates",
  },
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/shop?category=chicken", label: "Chicken" },
  { href: "/shop?category=fish", label: "Fish" },
  { href: "/shop?category=seafood", label: "Seafood" },
  { href: "/shop?category=meat", label: "Meat" },
] as const;

export const benefits = [
  {
    title: "Cold chain guaranteed",
    description: "Frozen fresh and delivered in insulated packaging to keep quality intact.",
  },
  {
    title: "Same-day delivery",
    description: "Order by cut-off and get your frozen foods delivered the same day within Lagos.",
  },
  {
    title: "Cleaning & cutting",
    description: "Fish cleaned and cut to your specification before delivery at no extra stress.",
  },
  {
    title: "Secure payment",
    description: "Pay on delivery or via bank transfer — choose what works for you.",
  },
] as const;

export const otherCategories = [
  { label: "Chicken", href: "/shop?category=chicken" },
  { label: "Seafood", href: "/shop?category=seafood" },
  { label: "Meat", href: "/shop?category=meat" },
] as const;

export const footerColumns = [
  {
    title: "Shop",
    links: [
      { label: "All Products", href: "/shop" },
      { label: "Chicken", href: "/shop?category=chicken" },
      { label: "Fish", href: "/shop?category=fish" },
      { label: "Seafood", href: "/shop?category=seafood" },
      { label: "Meat", href: "/shop?category=meat" },
    ],
  },
  {
    title: "Delivery",
    links: [
      { label: "Delivery Areas", href: "#delivery-areas" },
      { label: "Delivery Time & Fee", href: "#delivery" },
      { label: "Same-Day Delivery", href: "#delivery" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "WhatsApp Order", href: `https://wa.me/${site.whatsapp}` },
      { label: "Call Us", href: `tel:${site.phone}` },
      { label: "Email", href: `mailto:${site.email}` },
    ],
  },
] as const;
