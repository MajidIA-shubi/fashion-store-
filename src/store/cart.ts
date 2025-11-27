
import { create } from 'zustand';
import { CartItem, Product } from '@/types';

interface CartStore {
    items: CartItem[];
    isOpen: boolean;
    addItem: (product: Product, size: string, color: string) => void;
    removeItem: (productId: string, size: string, color: string) => void;
    updateQuantity: (productId: string, size: string, color: string, quantity: number) => void;
    toggleCart: () => void;
    clearCart: () => void;
    total: () => number;
}

export const useCartStore = create<CartStore>((set, get) => ({
    items: [],
    isOpen: false,
    addItem: (product, size, color) => {
        set((state) => {
            const existingItem = state.items.find(
                (item) => item.id === product.id && item.selectedSize === size && item.selectedColor === color
            );

            if (existingItem) {
                return {
                    items: state.items.map((item) =>
                        item.id === product.id && item.selectedSize === size && item.selectedColor === color
                            ? { ...item, quantity: item.quantity + 1 }
                            : item
                    ),
                    isOpen: true,
                };
            }

            return {
                items: [...state.items, { ...product, quantity: 1, selectedSize: size, selectedColor: color }],
                isOpen: true,
            };
        });
    },
    removeItem: (productId, size, color) => {
        set((state) => ({
            items: state.items.filter(
                (item) => !(item.id === productId && item.selectedSize === size && item.selectedColor === color)
            ),
        }));
    },
    updateQuantity: (productId, size, color, quantity) => {
        set((state) => ({
            items: state.items.map((item) =>
                item.id === productId && item.selectedSize === size && item.selectedColor === color
                    ? { ...item, quantity }
                    : item
            ),
        }));
    },
    toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
    clearCart: () => set({ items: [] }),
    total: () => get().items.reduce((acc, item) => acc + item.price * item.quantity, 0),
}));
