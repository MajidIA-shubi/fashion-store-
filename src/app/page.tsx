
import CartDrawer from '@/components/layout/CartDrawer';
import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/ui/Hero';
import ProductCard from '@/components/ui/ProductCard';
import { products } from '@/lib/data';
import Link from 'next/link';

export default function Home() {
  const featuredProducts = products.filter((p) => p.isTrending || p.isNew).slice(0, 4);

  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      <CartDrawer />
      <Hero />

      <section className="py-20 px-6 container mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">TRENDING NOW</h2>
            <p className="text-gray-500">Curated selection of this season's favorites.</p>
          </div>
          <Link href="/shop" className="hidden md:block text-sm font-bold border-b border-black pb-1 hover:text-gray-600 hover:border-gray-600 transition-colors">
            VIEW ALL
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-12 text-center md:hidden">
          <Link href="/shop" className="inline-block border border-black px-8 py-3 font-bold text-sm tracking-wider hover:bg-black hover:text-white transition-colors">
            VIEW ALL PRODUCTS
          </Link>
        </div>
      </section>

      <section className="relative py-32 bg-black text-white overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <div
            className="absolute inset-0 bg-cover bg-center bg-fixed"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1523396870717-81661585270b?auto=format&fit=crop&q=80&w=2070')" }}
          />
        </div>
        <div className="relative z-10 container mx-auto px-6 text-center">
          <span className="text-sm tracking-[0.2em] uppercase mb-4 block">Limited Edition</span>
          <h2 className="text-4xl md:text-6xl font-bold mb-8">STREETWEAR ESSENTIALS</h2>
          <Link
            href="/shop?category=clothing"
            className="inline-block bg-white text-black px-10 py-4 font-bold tracking-wider hover:bg-gray-200 transition-colors"
          >
            DISCOVER
          </Link>
        </div>
      </section>

      <footer className="bg-white py-20 border-t">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <h3 className="text-xl font-bold mb-6">FASHION.</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Premium streetwear and sneakers for the modern urban explorer. Quality, style, and authenticity in every piece.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6">SHOP</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><Link href="/shop" className="hover:text-black">All Products</Link></li>
              <li><Link href="/shop?category=sneakers" className="hover:text-black">Sneakers</Link></li>
              <li><Link href="/shop?category=clothing" className="hover:text-black">Clothing</Link></li>
              <li><Link href="/shop?category=accessories" className="hover:text-black">Accessories</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">SUPPORT</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-black">Contact Us</a></li>
              <li><a href="#" className="hover:text-black">FAQs</a></li>
              <li><a href="#" className="hover:text-black">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-black">Size Guide</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">NEWSLETTER</h4>
            <p className="text-gray-500 text-sm mb-4">Subscribe to get special offers and updates.</p>
            <form className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 border-b border-gray-300 py-2 focus:outline-none focus:border-black text-sm"
              />
              <button type="submit" className="ml-2 font-bold text-sm hover:text-gray-600">JOIN</button>
            </form>
          </div>
        </div>
        <div className="container mx-auto px-6 mt-20 pt-8 border-t text-center text-xs text-gray-400">
          © 2025 FASHION STORE. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
