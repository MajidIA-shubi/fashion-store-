
'use client';

import Link from 'next/link';
import { ShoppingBag, Menu, Search, X, User } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '@/store/cart';
import { useAuthStore } from '@/store/auth';
import clsx from 'clsx';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { items, toggleCart } = useCartStore();
    const { isAuthenticated } = useAuthStore();
    const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            className={clsx(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
                isScrolled ? 'bg-white/80 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'
            )}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                <Link href="/" className="text-2xl font-bold tracking-tighter">
                    FASHION<span className="text-gray-500">.</span>
                </Link>

                <div className="hidden md:flex items-center space-x-8">
                    <Link href="/shop" className="text-sm font-medium hover:text-gray-600 transition-colors">
                        SHOP
                    </Link>
                    <Link href="/shop?category=sneakers" className="text-sm font-medium hover:text-gray-600 transition-colors">
                        SNEAKERS
                    </Link>
                    <Link href="/shop?category=clothing" className="text-sm font-medium hover:text-gray-600 transition-colors">
                        CLOTHING
                    </Link>
                    <Link href="/about" className="text-sm font-medium hover:text-gray-600 transition-colors">
                        ABOUT
                    </Link>
                </div>

                <div className="flex items-center space-x-6">
                    <button className="hover:text-gray-600 transition-colors">
                        <Search size={20} />
                    </button>

                    <AuthButton />

                    <button className="relative hover:text-gray-600 transition-colors" onClick={toggleCart}>
                        <ShoppingBag size={20} />
                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                                {cartCount}
                            </span>
                        )}
                    </button>
                    <button
                        className="md:hidden hover:text-gray-600 transition-colors"
                        onClick={() => setIsMobileMenuOpen(true)}
                    >
                        <Menu size={20} />
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        className="fixed inset-0 bg-white z-50 flex flex-col p-8 md:hidden"
                    >
                        <div className="flex justify-end mb-8">
                            <button onClick={() => setIsMobileMenuOpen(false)}>
                                <X size={24} />
                            </button>
                        </div>
                        <div className="flex flex-col space-y-6 text-2xl font-bold">
                            <Link href="/shop" onClick={() => setIsMobileMenuOpen(false)}>
                                SHOP
                            </Link>
                            <Link href="/shop?category=sneakers" onClick={() => setIsMobileMenuOpen(false)}>
                                SNEAKERS
                            </Link>
                            <Link href="/shop?category=clothing" onClick={() => setIsMobileMenuOpen(false)}>
                                CLOTHING
                            </Link>
                            <Link href="/about" onClick={() => setIsMobileMenuOpen(false)}>
                                ABOUT
                            </Link>
                            <Link href={isAuthenticated ? "/account" : "/login"} onClick={() => setIsMobileMenuOpen(false)} className="text-gray-500">
                                {isAuthenticated ? "MY ACCOUNT" : "LOGIN"}
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}

function AuthButton() {
    const { isAuthenticated, logout } = useAuthStore();
    const [showDropdown, setShowDropdown] = useState(false);

    if (!isAuthenticated) {
        return (
            <Link href="/login" className="hover:text-gray-600 transition-colors">
                <User size={20} />
            </Link>
        );
    }

    return (
        <div className="relative">
            <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="hover:text-gray-600 transition-colors flex items-center"
            >
                <User size={20} className="text-black" />
            </button>

            {showDropdown && (
                <>
                    <div className="fixed inset-0 z-40" onClick={() => setShowDropdown(false)} />
                    <div className="absolute right-0 mt-2 w-48 bg-white shadow-xl border z-50 py-2 rounded-md animate-in fade-in zoom-in-95 duration-200">
                        <Link href="/account" className="block px-4 py-2 hover:bg-gray-50 text-sm">My Account</Link>
                        <Link href="/orders" className="block px-4 py-2 hover:bg-gray-50 text-sm">Orders</Link>
                        <button
                            onClick={() => { logout(); setShowDropdown(false); }}
                            className="block w-full text-left px-4 py-2 hover:bg-gray-50 text-sm text-red-500"
                        >
                            Logout
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}
