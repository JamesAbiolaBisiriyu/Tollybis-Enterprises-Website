export type Product = {
  id: string;
  name: string;
  category: "fish" | "chicken" | "seafood" | "meat";
  sizeRange: string;
  price: number;
  image: string;
  imageAlt: string;
};

export const products: Product[] = [
  {
    id: "catfish-1kg",
    name: "Catfish",
    category: "fish",
    sizeRange: "1 kg",
    price: 4500,
    image: "/images/products/catfish-1kg.jpg",
    imageAlt: "Frozen catfish 1 kg",
  },
  {
    id: "tilapia-1kg",
    name: "Tilapia",
    category: "fish",
    sizeRange: "1 kg",
    price: 4000,
    image: "/images/products/tilapia-1kg.jpg",
    imageAlt: "Frozen tilapia 1 kg",
  },
  {
    id: "mackerel-1kg",
    name: "Mackerel (Titus)",
    category: "fish",
    sizeRange: "1 kg",
    price: 3500,
    image: "/images/products/mackerel-1kg.jpg",
    imageAlt: "Frozen mackerel (Titus) 1 kg",
  },
  {
    id: "stockfish-500g",
    name: "Stockfish",
    category: "fish",
    sizeRange: "500 g",
    price: 6000,
    image: "/images/products/stockfish-500g.jpg",
    imageAlt: "Frozen stockfish 500 g",
  },
  {
    id: "whole-chicken",
    name: "Whole Chicken",
    category: "chicken",
    sizeRange: "1.5 kg",
    price: 6500,
    image: "/images/products/whole-chicken.jpg",
    imageAlt: "Frozen whole chicken",
  },
  {
    id: "chicken-wings",
    name: "Chicken Wings",
    category: "chicken",
    sizeRange: "1 kg",
    price: 4200,
    image: "/images/products/chicken-wings.jpg",
    imageAlt: "Frozen chicken wings",
  },
  {
    id: "chicken-drumsticks",
    name: "Chicken Drumsticks",
    category: "chicken",
    sizeRange: "1 kg",
    price: 3800,
    image: "/images/products/chicken-drumsticks.jpg",
    imageAlt: "Frozen chicken drumsticks",
  },
];

export const categories = [
  { value: "fish", label: "Fish" },
  { value: "chicken", label: "Chicken" },
  { value: "seafood", label: "Seafood" },
  { value: "meat", label: "Meat" },
] as const;

export const productById = new Map(products.map((p) => [p.id, p]));

export function getProductsByCategory(category?: string): Product[] {
  if (!category || category === "all") return products;
  return products.filter((p) => p.category === category);
}
