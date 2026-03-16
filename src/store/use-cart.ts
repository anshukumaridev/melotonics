import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

interface CartStore {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  setTotalItems: (count: number) => void;
}

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      
      addItem: (newItem) => set((state) => {
        const existingItem = state.items.find(item => item.productId === newItem.productId);
        if (existingItem) {
          return {
            items: state.items.map(item => 
              item.productId === newItem.productId 
                ? { ...item, quantity: item.quantity + newItem.quantity }
                : item
            )
          };
        }
        return { items: [...state.items, newItem] };
      }),

      removeItem: (productId) => set((state) => ({
        items: state.items.filter(item => item.productId !== productId)
      })),

      updateQuantity: (productId, quantity) => set((state) => ({
        items: state.items.map(item => 
          item.productId === productId ? { ...item, quantity: Math.max(1, quantity) } : item
        )
      })),

      clearCart: () => set({ items: [] }),

      // Override totalItems from server-side cart data
      setTotalItems: (count) => set((state) => {
        // Only update if the count differs from current computed total
        const currentTotal = state.items.reduce((t, i) => t + i.quantity, 0);
        if (currentTotal !== count) {
          // Create a placeholder items array so the computed getter returns the correct count
          return { items: Array.from({ length: count }, (_, i) => ({ productId: `server-${i}`, name: '', price: 0, quantity: 1 })) };
        }
        return {};
      }),

      get totalItems() {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },

      get totalPrice() {
        return get().items.reduce((total, item) => total + (item.price * item.quantity), 0);
      }
    }),
    {
      name: 'melotonics-cart',
    }
  )
);
