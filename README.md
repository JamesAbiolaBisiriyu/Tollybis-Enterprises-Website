# Tollybis Nigeria Enterprises — Frozen Fish Delivery

Premium frozen fish and frozen foods delivered to your doorstep across Lagos. Order catfish, tilapia, mackerel, stockfish, chicken, and more with same-day delivery, cleaning and cutting on request, and secure payment on delivery or via bank transfer.

## What this app does

This is a Next.js e-commerce storefront for **Tollybis Nigeria Enterprises**, a frozen-foods delivery business. Visitors can:

- Browse products by category: Fish, Chicken, Seafood, Meat
- View product details, prices, and size ranges
- Add items to a cart and place orders
- Order directly via WhatsApp or phone call
- See delivery areas, delivery times/fees, and business hours
- Get same-day delivery within Lagos

The home page surfaces popular items, business benefits (cold chain, same-day delivery, cleaning/cutting, secure payment), and a call-to-action band for ordering on WhatsApp.

## Tech stack

- [Next.js 16](https://nextjs.org) — App Router, server & client components
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS 4](https://tailwindcss.com)
- [ESLint](https://eslint.org)

## Project structure

```
fishWebsite/
├── public/             # Static assets (product images, og-image, icons)
├── src/
│   ├── app/            # Next.js App Router pages
│   │   ├── page.tsx    # Home page
│   │   ├── layout.tsx  # Root layout + metadata + JSON-LD
│   │   └── shop/       # Product listing page
│   ├── components/     # UI components (Hero, ProductCard, CartProvider, Header, Footer, etc.)
│   ├── data/           # Business config (site.ts) and product catalog (products.ts)
│   └── lib/            # Cart logic (cart.ts)
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Getting started

### Prerequisites

Node.js 18 or newer.

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Build for production

```bash
npm run build
npm run start
```

### Lint

```bash
npm run lint
```

## Configuration

Business details live in `src/data/site.ts`. Before deploying, replace the `[TODO: ...]` placeholders with real values:

- `name`, `tagline`, `targetArea`, `targetAreaLandmark`
- `whatsapp`, `phone`, `email`
- `openingHours`, `deliveryTime`, `deliveryFee`, `paymentMethods`
- `socialLinks` (Instagram, Facebook, Twitter, TikTok)
- `nearbyDeliveryAreas`, `url`

The product catalog lives in `src/data/products.ts` — add or edit products there.

## Deploy on Vercel

The easiest way to deploy this Next.js app is to use the [Vercel Platform](https://vercel.com/new) from the creators of Next.js.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Learn more

- [Next.js Documentation](https://nextjs.org/docs)
- [Learn Next.js](https://nextjs.org/learn)

## License

This project is private and maintained by Tollybis Nigeria Enterprises.