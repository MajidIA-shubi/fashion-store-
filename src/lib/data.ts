
import { Product, Category } from '@/types';

export const categories: Category[] = [
    {
        id: '1',
        name: 'Sneakers',
        slug: 'sneakers',
        image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=800',
    },
    {
        id: '2',
        name: 'Streetwear',
        slug: 'clothing',
        image: 'https://images.unsplash.com/photo-1523396870717-81661585270b?auto=format&fit=crop&q=80&w=800',
    },
    {
        id: '3',
        name: 'Accessories',
        slug: 'accessories',
        image: 'https://images.unsplash.com/photo-1523206489230-c012c64b2b48?auto=format&fit=crop&q=80&w=800',
    },
];

export const products: Product[] = [
    {
        id: '1',
        name: 'Air Max Future',
        brand: 'Nike',
        price: 180,
        category: 'sneakers',
        images: [
            'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800',
        ],
        description: 'The future of air technology. Comfortable, stylish, and ready for the streets.',
        sizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11'],
        colors: ['Red', 'Black', 'White'],
        isTrending: true,
        isNew: true,
    },
    {
        id: '2',
        name: 'Essential Hoodie',
        brand: 'Fear of God',
        price: 120,
        category: 'clothing',
        images: [
            'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&q=80&w=800',
        ],
        description: 'Premium cotton blend hoodie with oversized fit.',
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['Beige', 'Black', 'Grey'],
        isTrending: true,
    },
    {
        id: '3',
        name: 'Urban Cargo Pants',
        brand: 'Stone Island',
        price: 350,
        category: 'clothing',
        images: [
            'https://images.unsplash.com/photo-1517445312882-566334360555?auto=format&fit=crop&q=80&w=800',
        ],
        description: 'Technical cargo pants with multiple pockets and durable fabric.',
        sizes: ['30', '32', '34', '36'],
        colors: ['Black', 'Olive'],
        isNew: true,
    },
    {
        id: '4',
        name: 'Retro High OG',
        brand: 'Jordan',
        price: 200,
        category: 'sneakers',
        images: [
            'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=800',
        ],
        description: 'Classic silhouette with premium leather construction.',
        sizes: ['US 8', 'US 9', 'US 10', 'US 11'],
        colors: ['Blue', 'White'],
        isTrending: true,
    },
];
