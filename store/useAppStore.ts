// store/useAppStore.ts — Zustand global state management
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

interface Notification {
  id: string;
  type: 'badge' | 'budget' | 'deal' | 'info';
  title: string;
  message: string;
  timestamp: Date;
}

interface AppState {
  // Mode
  mode: 'focus' | 'explore';
  setMode: (mode: 'focus' | 'explore') => void;

  // Cart (local state for guest users + optimistic UI)
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;

  // Budget
  sessionBudget: number | null;
  setSessionBudget: (amount: number | null) => void;

  // Savings tracking
  savedAmount: number;
  addSavedAmount: (amount: number) => void;

  // Notifications
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp'>) => void;
  clearNotifications: () => void;

  // Search
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Mode
      mode: 'explore',
      setMode: (mode) => set({ mode }),

      // Cart
      cart: [],
      addToCart: (item) =>
        set((state) => {
          const existingIndex = state.cart.findIndex(
            (c) => c.productId === item.productId
          );
          if (existingIndex >= 0) {
            const updated = [...state.cart];
            updated[existingIndex].quantity += item.quantity;
            return { cart: updated };
          }
          return { cart: [...state.cart, item] };
        }),
      removeFromCart: (productId) =>
        set((state) => ({
          cart: state.cart.filter((c) => c.productId !== productId),
        })),
      updateQuantity: (productId, quantity) =>
        set((state) => ({
          cart: state.cart.map((c) =>
            c.productId === productId ? { ...c, quantity: Math.max(1, quantity) } : c
          ),
        })),
      clearCart: () => set({ cart: [] }),
      getCartTotal: () => {
        const state = get();
        return state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
      },

      // Budget
      sessionBudget: null,
      setSessionBudget: (amount) => set({ sessionBudget: amount }),

      // Savings
      savedAmount: 0,
      addSavedAmount: (amount) =>
        set((state) => ({ savedAmount: state.savedAmount + amount })),

      // Notifications
      notifications: [],
      addNotification: (notification) =>
        set((state) => ({
          notifications: [
            {
              ...notification,
              id: Math.random().toString(36).slice(2),
              timestamp: new Date(),
            },
            ...state.notifications,
          ],
        })),
      clearNotifications: () => set({ notifications: [] }),

      // Search
      searchQuery: '',
      setSearchQuery: (query) => set({ searchQuery: query }),
    }),
    {
      name: 'mindcart-store',
      partialize: (state) => ({
        mode: state.mode,
        cart: state.cart,
        sessionBudget: state.sessionBudget,
        savedAmount: state.savedAmount,
      }),
    }
  )
);
