
'use client';

import CartDrawer from '@/components/layout/CartDrawer';
import Navbar from '@/components/layout/Navbar';
import ProductCard from '@/components/ui/ProductCard';
import { products, categories } from '@/lib/data';
import { useSearchParams } from 'next/navigation';
import { useState, useMemo, Suspense } from 'react';

function ShopContent() {
    const searchParams = useSearchParams();
    const categoryParam = searchParams.get('category');
    const [selectedCategory, setSelectedCategory] = useState(categoryParam || 'all');
    const [sortBy, setSortBy] = useState('newest');

    const filteredProducts = useMemo(() => {
        let filtered = products;

        if (selectedCategory !== 'all') {
            filtered = filtered.filter((p) => p.category === selectedCategory);
        }

        return filtered.sort((a, b) => {
            if (sortBy === 'price-low') return a.price - b.price;
            if (sortBy === 'price-high') return b.price - a.price;
            return 0; // Default (newest logic would go here if we had dates)
        });
    }, [selectedCategory, sortBy]);

    return (
        <main className="bg-white min-h-screen pt-24">
            <Navbar />
            <CartDrawer />

            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
                    <div>
                        <h1 className="text-4xl font-bold tracking-tight mb-2">SHOP</h1>
                        <p className="text-gray-500">{filteredProducts.length} Products</p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 mt-6 md:mt-0">
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="border-b border-gray-300 py-2 bg-transparent focus:outline-none focus:border-black min-w-[150px]"
                        >
                            <option value="all">All Categories</option>
                            {categories.map((c) => (
                                <option key={c.id} value={c.slug}>{c.name}</option>
                            ))}
                        </select>

                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="border-b border-gray-300 py-2 bg-transparent focus:outline-none focus:border-black min-w-[150px]"
                        >
                            <option value="newest">Newest Arrivals</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-20">
                    {filteredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </main>
    );
}

export default function Shop() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ShopContent />
        </Suspense>
    );
}
