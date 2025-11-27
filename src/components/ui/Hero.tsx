
'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Hero() {
    return (
        <div className="relative h-screen w-full overflow-hidden">
            <div className="absolute inset-0 bg-black/30 z-10" />
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 animate-slow-zoom"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=2070')" }}
            />

            <div className="relative z-20 h-full flex flex-col items-center justify-center text-center text-white px-4">
                <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-sm md:text-base tracking-[0.2em] uppercase mb-4"
                >
                    New Collection 2025
                </motion.span>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-5xl md:text-7xl lg:text-9xl font-bold tracking-tighter mb-8"
                >
                    URBAN
                    <br />
                    MINIMALIST
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                >
                    <Link
                        href="/shop"
                        className="group relative inline-flex items-center justify-center px-8 py-4 bg-white text-black font-bold tracking-wider overflow-hidden transition-transform active:scale-95"
                    >
                        <span className="relative z-10 group-hover:text-white transition-colors duration-300">
                            SHOP NOW
                        </span>
                        <div className="absolute inset-0 bg-black transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                    </Link>
                </motion.div>
            </div>

            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
                <span className="text-white text-xs tracking-widest">SCROLL</span>
            </div>
        </div>
    );
}
