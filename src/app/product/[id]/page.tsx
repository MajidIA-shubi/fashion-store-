
'use client';

import CartDrawer from '@/components/layout/CartDrawer';
import Navbar from '@/components/layout/Navbar';
import { products } from '@/lib/data';
import { useCartStore } from '@/store/cart';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ShoppingBag } from 'lucide-react';

export default function ProductDetail() {
    const params = useParams();
    const product = products.find((p) => p.id === params.id);
    const { addItem, toggleCart } = useCartStore();

    const [selectedSize, setSelectedSize] = useState('');
    const [selectedColor, setSelectedColor] = useState('');

    if (!product) {
        return <div>Product not found</div>;
    }

    const handleAddToCart = () => {
        if (!selectedSize || !selectedColor) return;
        addItem(product, selectedSize, selectedColor);
        // toggleCart(); // Optional: open cart immediately
    };

    return (
        <main className="bg-white min-h-screen pt-24">
            <Navbar />
            <CartDrawer />

            <div className="container mx-auto px-6 pb-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                    {/* Image Gallery */}
                    <div className="space-y-4">
                        <div className="relative aspect-[3/4] bg-gray-100 overflow-hidden">
                            <Image
                                src={product.images[0]}
                                alt={product.name}
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>
                        {/* Additional images would go here */}
                    </div>

                    {/* Product Info */}
                    <div className="lg:sticky lg:top-32 h-fit">
                        <div className="mb-8">
                            <h2 className="text-sm text-gray-500 uppercase tracking-wider mb-2">{product.brand}</h2>
                            <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
                            <p className="text-2xl font-medium">${product.price}</p>
                        </div>

                        <p className="text-gray-600 leading-relaxed mb-8">
                            {product.description}
                        </p>

                        <div className="space-y-6 mb-8">
                            <div>
                                <h3 className="text-sm font-bold uppercase mb-3">Color</h3>
                                <div className="flex space-x-3">
                                    {product.colors.map((color) => (
                                        <button
                                            key={color}
                                            onClick={() => setSelectedColor(color)}
                                            className={`h-10 px-4 border text-sm transition-all ${selectedColor === color
                                                    ? 'border-black bg-black text-white'
                                                    : 'border-gray-300 hover:border-black'
                                                }`}
                                        >
                                            {color}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h3 className="text-sm font-bold uppercase mb-3">Size</h3>
                                <div className="grid grid-cols-4 gap-3">
                                    {product.sizes.map((size) => (
                                        <button
                                            key={size}
                                            onClick={() => setSelectedSize(size)}
                                            className={`h-12 border text-sm font-medium transition-all ${selectedSize === size
                                                    ? 'border-black bg-black text-white'
                                                    : 'border-gray-300 hover:border-black'
                                                }`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={handleAddToCart}
                            disabled={!selectedSize || !selectedColor}
                            className={`w-full py-4 text-sm font-bold tracking-widest uppercase transition-colors ${selectedSize && selectedColor
                                    ? 'bg-black text-white hover:bg-gray-900'
                                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                }`}
                        >
                            {selectedSize && selectedColor ? 'Add to Cart' : 'Select Size & Color'}
                        </button>

                        <div className="mt-8 border-t pt-8 space-y-4 text-sm text-gray-500">
                            <div className="flex items-center space-x-3">
                                <Check size={16} />
                                <span>Free shipping on orders over $200</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <Check size={16} />
                                <span>30-day return policy</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
