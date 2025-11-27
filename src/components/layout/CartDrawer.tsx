
'use client';

import { useCartStore } from '@/store/cart';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, Trash2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function CartDrawer() {
    const { isOpen, toggleCart, items, removeItem, updateQuantity, total } = useCartStore();

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.5 }}
                        exit={{ opacity: 0 }}
                        onClick={toggleCart}
                        className="fixed inset-0 bg-black z-[60]"
                    />
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed top-0 right-0 h-full w-full md:w-[450px] bg-white z-[70] shadow-2xl flex flex-col"
                    >
                        <div className="p-6 flex items-center justify-between border-b">
                            <h2 className="text-xl font-bold">Shopping Cart ({items.length})</h2>
                            <button onClick={toggleCart} className="p-2 hover:bg-gray-100 rounded-full">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            {items.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                                        <ShoppingBagIcon className="w-8 h-8 text-gray-400" />
                                    </div>
                                    <p className="text-gray-500">Your cart is empty</p>
                                    <button
                                        onClick={toggleCart}
                                        className="text-black font-medium underline hover:text-gray-600"
                                    >
                                        Continue Shopping
                                    </button>
                                </div>
                            ) : (
                                items.map((item) => (
                                    <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="flex space-x-4">
                                        <div className="relative w-24 h-24 bg-gray-50 rounded-md overflow-hidden flex-shrink-0">
                                            <Image
                                                src={item.images[0]}
                                                alt={item.name}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                        <div className="flex-1 flex flex-col justify-between">
                                            <div>
                                                <div className="flex justify-between items-start">
                                                    <h3 className="font-medium">{item.name}</h3>
                                                    <button
                                                        onClick={() => removeItem(item.id, item.selectedSize, item.selectedColor)}
                                                        className="text-gray-400 hover:text-red-500"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                                <p className="text-sm text-gray-500">{item.brand}</p>
                                                <p className="text-sm text-gray-500 mt-1">
                                                    Size: {item.selectedSize} | Color: {item.selectedColor}
                                                </p>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <div className="flex items-center border rounded-md">
                                                    <button
                                                        onClick={() =>
                                                            updateQuantity(item.id, item.selectedSize, item.selectedColor, Math.max(1, item.quantity - 1))
                                                        }
                                                        className="p-1 hover:bg-gray-100"
                                                    >
                                                        <Minus size={14} />
                                                    </button>
                                                    <span className="w-8 text-center text-sm">{item.quantity}</span>
                                                    <button
                                                        onClick={() =>
                                                            updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity + 1)
                                                        }
                                                        className="p-1 hover:bg-gray-100"
                                                    >
                                                        <Plus size={14} />
                                                    </button>
                                                </div>
                                                <p className="font-medium">${item.price * item.quantity}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {items.length > 0 && (
                            <div className="p-6 border-t bg-gray-50">
                                <div className="flex justify-between mb-4">
                                    <span className="text-gray-600">Subtotal</span>
                                    <span className="font-bold text-lg">${total()}</span>
                                </div>
                                <p className="text-xs text-gray-500 mb-6">
                                    Shipping and taxes calculated at checkout.
                                </p>
                                <Link
                                    href="/checkout"
                                    onClick={toggleCart}
                                    className="block w-full bg-black text-white text-center py-4 font-medium hover:bg-gray-900 transition-colors"
                                >
                                    CHECKOUT
                                </Link>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}

function ShoppingBagIcon({ className }: { className?: string }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
            <path d="M3 6h18" />
            <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
    );
}
