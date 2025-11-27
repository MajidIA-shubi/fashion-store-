
'use client';

import { Product } from '@/types';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <Link href={`/product/${product.id}`} className="group block">
            <div
                className="relative aspect-[3/4] overflow-hidden bg-gray-100 mb-4"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className={`object-cover transition-transform duration-700 ${isHovered ? 'scale-110' : 'scale-100'}`}
                />

                {product.isNew && (
                    <div className="absolute top-4 left-4 bg-white px-2 py-1 text-xs font-bold tracking-wider">
                        NEW
                    </div>
                )}

                {product.isTrending && (
                    <div className="absolute top-4 right-4 bg-black text-white px-2 py-1 text-xs font-bold tracking-wider">
                        HOT
                    </div>
                )}

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
                    transition={{ duration: 0.3 }}
                    className="absolute bottom-4 left-4 right-4"
                >
                    <button className="w-full bg-white text-black py-3 font-bold text-sm tracking-wider hover:bg-black hover:text-white transition-colors">
                        QUICK VIEW
                    </button>
                </motion.div>
            </div>

            <div>
                <h3 className="text-lg font-medium group-hover:underline decoration-1 underline-offset-4">
                    {product.name}
                </h3>
                <p className="text-gray-500 text-sm mb-1">{product.brand}</p>
                <p className="font-bold">${product.price}</p>
            </div>
        </Link>
    );
}
