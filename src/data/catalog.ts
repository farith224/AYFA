import { products, type Product } from "./products";

const STORAGE_KEY = "ayfa-admin-products";

export function isSafeProductImage(value: unknown): value is string {
  return typeof value === "string" && /^(data:image\/(png|jpeg|webp);base64,[a-z0-9+/=]+)$/i.test(value);
}

export function getCatalog(): Product[] {
  try {
    const saved = (JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]") as Product[])
      .filter((product) => isSafeProductImage(product.imageUrl));
    return [...saved, ...products];
  } catch {
    return products;
  }
}

export function getAdminProducts(): Product[] {
  try {
    return (JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]") as Product[])
      .filter((product) => isSafeProductImage(product.imageUrl));
  } catch {
    return [];
  }
}

export function saveAdminProducts(items: Product[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}
