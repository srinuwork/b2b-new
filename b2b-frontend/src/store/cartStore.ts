import { create } from "zustand";
import { persist } from "zustand/middleware";

interface CartItem {
  _id: string;
  title: string;
  price: number;
  image: any;
  quantity: number;
}

interface CartStore {
  items: CartItem[];

  addToCart: (product: CartItem) => void;

  increaseQuantity: (_id: string) => void;

  decreaseQuantity: (_id: string) => void;

  removeItem: (_id: string) => void;

  clearCart: () => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      items: [],

      addToCart: (product) =>
        set((state) => {
          const existingItem = state.items.find(
            (item) => item._id === product._id
          );

          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item._id === product._id
                  ? {
                      ...item,
                      quantity: item.quantity + 1,
                    }
                  : item
              ),
            };
          }

          return {
            items: [...state.items, product],
          };
        }),

      increaseQuantity: (_id) =>
        set((state) => ({
          items: state.items.map((item) =>
            item._id === _id
              ? {
                  ...item,
                  quantity: item.quantity + 1,
                }
              : item
          ),
        })),

      decreaseQuantity: (_id) =>
        set((state) => ({
          items: state.items
            .map((item) =>
              item._id === _id
                ? {
                    ...item,
                    quantity: item.quantity - 1,
                  }
                : item
            )
            .filter((item) => item.quantity > 0),
        })),

      removeItem: (_id) =>
        set((state) => ({
          items: state.items.filter(
            (item) => item._id !== _id
          ),
        })),

      clearCart: () => set({ items: [] }),
    }),
    {
      name: "cart-storage",
    }
  )
);