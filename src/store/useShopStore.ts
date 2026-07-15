import { create } from "zustand";
import type { Product } from "../data/products";

type CartLine = {
  product: Product;
  quantity: number;
  size: string;
};

type ShopState = {
  cart: CartLine[];
  wishlist: string[];
  cartOpen: boolean;
  addToCart: (product: Product, size?: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  toggleWishlist: (productId: string) => void;
  setCartOpen: (open: boolean) => void;
};

export const useShopStore = create<ShopState>((set) => ({
  cart: [],
  wishlist: [],
  cartOpen: false,
  addToCart: (product, size) =>
    set((state) => {
      const selectedSize = size ?? product.sizes[0];
      const existing = state.cart.find(
        (line) => line.product.id === product.id && line.size === selectedSize,
      );

      if (existing) {
        return {
          cart: state.cart.map((line) =>
            line.product.id === product.id && line.size === selectedSize
              ? { ...line, quantity: line.quantity + 1 }
              : line,
          ),
          cartOpen: true,
        };
      }

      return {
        cart: [...state.cart, { product, quantity: 1, size: selectedSize }],
        cartOpen: true,
      };
    }),
  updateQuantity: (productId, quantity) =>
    set((state) => ({
      cart: state.cart
        .map((line) => (line.product.id === productId ? { ...line, quantity } : line))
        .filter((line) => line.quantity > 0),
    })),
  toggleWishlist: (productId) =>
    set((state) => ({
      wishlist: state.wishlist.includes(productId)
        ? state.wishlist.filter((id) => id !== productId)
        : [...state.wishlist, productId],
    })),
  setCartOpen: (open) => set({ cartOpen: open }),
}));
