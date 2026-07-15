export type Category = "Sets" | "Tees" | "Shorts" | "Accessories";

export type Product = {
  id: string;
  name: string;
  category: Category;
  price: number;
  rating: number;
  reviews: number;
  color: string;
  sizes: string[];
  stock: number;
  imagePosition: string;
  imageUrl?: string;
  description: string;
  badge?: string;
};

export const products: Product[] = [
  {
    id: "grey-essential-set",
    name: "Grey Essential Co-Ord Set",
    category: "Sets",
    price: 1699,
    rating: 4.9,
    reviews: 128,
    color: "Stone Grey",
    sizes: ["1-2Y", "2-3Y", "3-4Y", "4-5Y"],
    stock: 18,
    imagePosition: "left top",
    badge: "Best Seller",
    description:
      "Oversized cotton tee with embroidered AYFA chest detail, paired with contrast-piped black shorts.",
  },
  {
    id: "graphite-graffiti-set",
    name: "Graphite Street Tee Set",
    category: "Sets",
    price: 1799,
    rating: 4.8,
    reviews: 96,
    color: "Graphite",
    sizes: ["1-2Y", "2-3Y", "3-4Y", "5-6Y"],
    stock: 12,
    imagePosition: "right top",
    badge: "New Arrival",
    description:
      "A relaxed charcoal tee with artful print energy and soft shorts made for all-day movement.",
  },
  {
    id: "pink-piping-set",
    name: "Blush Piping Tee Set",
    category: "Sets",
    price: 1899,
    rating: 5,
    reviews: 72,
    color: "Dusty Pink",
    sizes: ["2-3Y", "3-4Y", "4-5Y", "5-6Y"],
    stock: 9,
    imagePosition: "left bottom",
    badge: "Limited",
    description:
      "Premium cotton tee with sleeve piping and black French-terry shorts with a clean embroidered mark.",
  },
  {
    id: "weekend-flatlay-kit",
    name: "Weekend Style Kit",
    category: "Accessories",
    price: 1199,
    rating: 4.7,
    reviews: 41,
    color: "Cream",
    sizes: ["One Size"],
    stock: 22,
    imagePosition: "right bottom",
    description:
      "A curated flat-lay styling kit with soft essentials and neutral accessories for gifting.",
  },
  {
    id: "contrast-running-shorts",
    name: "Contrast Piping Shorts",
    category: "Shorts",
    price: 799,
    rating: 4.6,
    reviews: 55,
    color: "Black",
    sizes: ["1-2Y", "2-3Y", "3-4Y", "4-5Y", "5-6Y"],
    stock: 35,
    imagePosition: "right bottom",
    description:
      "Pull-on shorts in soft French terry with cream piping and a secure drawcord waist.",
  },
  {
    id: "oversized-core-tee",
    name: "Oversized Core Tee",
    category: "Tees",
    price: 899,
    rating: 4.8,
    reviews: 84,
    color: "Stone Grey",
    sizes: ["1-2Y", "2-3Y", "3-4Y", "4-5Y"],
    stock: 28,
    imagePosition: "left top",
    description:
      "A clean oversized tee cut from breathable cotton with an easy dropped shoulder.",
  },
];

export const categories: Category[] = ["Sets", "Tees", "Shorts", "Accessories"];
