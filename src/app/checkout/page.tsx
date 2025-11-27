
'use client';

import Navbar from '@/components/layout/Navbar';
import { useCartStore } from '@/store/cart';
import { useAuthStore } from '@/store/auth';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function CheckoutPage() {
    const { items, total, clearCart } = useCartStore();
    const { isAuthenticated } = useAuthStore();
    const router = useRouter();
    const [isProcessing, setIsProcessing] = useState(false);
    const [step, setStep] = useState<'shipping' | 'payment' | 'success'>('shipping');

    useEffect(() => {
        if (items.length === 0 && step !== 'success') {
            router.push('/shop');
        }
    }, [items, router, step]);

    const handleShippingSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStep('payment');
    };

    const handlePaymentSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsProcessing(true);

        // Simulate payment processing
        await new Promise((resolve) => setTimeout(resolve, 2000));

        clearCart();
        setStep('success');
        setIsProcessing(false);
    };

    if (items.length === 0 && step !== 'success') {
        return null;
    }

    return (
        <main className="bg-gray-50 min-h-screen pb-20">
            <Navbar />

            <div className="container mx-auto px-6 pt-32">
                <h1 className="text-3xl font-bold mb-8">CHECKOUT</h1>

                {step === 'success' ? (
                    <div className="max-w-2xl mx-auto bg-white p-12 rounded-lg shadow-sm text-center">
                        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold mb-4">Order Confirmed!</h2>
                        <p className="text-gray-600 mb-8">
                            Thank you for your purchase. We've sent a confirmation email to your inbox.
                        </p>
                        <button
                            onClick={() => router.push('/')}
                            className="bg-black text-white px-8 py-3 font-bold tracking-wider hover:bg-gray-900 transition-colors"
                        >
                            CONTINUE SHOPPING
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        {/* Forms */}
                        <div className="lg:col-span-2">
                            <div className="bg-white p-8 rounded-lg shadow-sm mb-6">
                                <div className="flex items-center space-x-4 mb-8 border-b pb-4">
                                    <div className={`flex items-center space-x-2 ${step === 'shipping' ? 'text-black' : 'text-gray-400'}`}>
                                        <div className="w-8 h-8 rounded-full border-2 border-current flex items-center justify-center font-bold">1</div>
                                        <span className="font-bold">SHIPPING</span>
                                    </div>
                                    <div className="w-8 h-px bg-gray-300" />
                                    <div className={`flex items-center space-x-2 ${step === 'payment' ? 'text-black' : 'text-gray-400'}`}>
                                        <div className="w-8 h-8 rounded-full border-2 border-current flex items-center justify-center font-bold">2</div>
                                        <span className="font-bold">PAYMENT</span>
                                    </div>
                                </div>

                                {step === 'shipping' ? (
                                    <form onSubmit={handleShippingSubmit} className="space-y-6">
                                        <div className="grid grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-sm font-bold uppercase mb-2">First Name</label>
                                                <input required className="w-full border p-3 rounded-md" />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-bold uppercase mb-2">Last Name</label>
                                                <input required className="w-full border p-3 rounded-md" />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold uppercase mb-2">Address</label>
                                            <input required className="w-full border p-3 rounded-md" />
                                        </div>
                                        <div className="grid grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-sm font-bold uppercase mb-2">City</label>
                                                <input required className="w-full border p-3 rounded-md" />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-bold uppercase mb-2">Postal Code</label>
                                                <input required className="w-full border p-3 rounded-md" />
                                            </div>
                                        </div>
                                        <button
                                            type="submit"
                                            className="w-full bg-black text-white py-4 font-bold tracking-widest uppercase hover:bg-gray-900 transition-colors"
                                        >
                                            Continue to Payment
                                        </button>
                                    </form>
                                ) : (
                                    <form onSubmit={handlePaymentSubmit} className="space-y-6">
                                        <div className="p-4 border rounded-md bg-gray-50 mb-6">
                                            <p className="text-sm text-gray-500 mb-2">Credit Card (Simulated)</p>
                                            <div className="flex space-x-2">
                                                <div className="w-8 h-5 bg-gray-300 rounded" />
                                                <div className="w-8 h-5 bg-gray-300 rounded" />
                                                <div className="w-8 h-5 bg-gray-300 rounded" />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold uppercase mb-2">Card Number</label>
                                            <input required placeholder="0000 0000 0000 0000" className="w-full border p-3 rounded-md" />
                                        </div>
                                        <div className="grid grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-sm font-bold uppercase mb-2">Expiry</label>
                                                <input required placeholder="MM/YY" className="w-full border p-3 rounded-md" />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-bold uppercase mb-2">CVC</label>
                                                <input required placeholder="123" className="w-full border p-3 rounded-md" />
                                            </div>
                                        </div>
                                        <button
                                            type="submit"
                                            disabled={isProcessing}
                                            className="w-full bg-black text-white py-4 font-bold tracking-widest uppercase hover:bg-gray-900 transition-colors disabled:opacity-70"
                                        >
                                            {isProcessing ? 'Processing...' : `Pay $${total()}`}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setStep('shipping')}
                                            className="w-full text-sm text-gray-500 hover:text-black mt-4"
                                        >
                                            Back to Shipping
                                        </button>
                                    </form>
                                )}
                            </div>
                        </div>

                        {/* Order Summary */}
                        <div className="lg:col-span-1">
                            <div className="bg-white p-6 rounded-lg shadow-sm sticky top-32">
                                <h3 className="font-bold text-lg mb-6">Order Summary</h3>
                                <div className="space-y-4 mb-6 max-h-80 overflow-y-auto">
                                    {items.map((item) => (
                                        <div key={`${item.id}-${item.selectedSize}`} className="flex space-x-4">
                                            <div className="relative w-16 h-16 bg-gray-100 rounded overflow-hidden flex-shrink-0">
                                                <Image src={item.images[0]} alt={item.name} fill className="object-cover" />
                                            </div>
                                            <div className="flex-1">
                                                <p className="font-medium text-sm">{item.name}</p>
                                                <p className="text-xs text-gray-500">
                                                    {item.selectedSize} | {item.selectedColor} | x{item.quantity}
                                                </p>
                                                <p className="text-sm font-bold mt-1">${item.price * item.quantity}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="border-t pt-4 space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Subtotal</span>
                                        <span>${total()}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Shipping</span>
                                        <span>Free</span>
                                    </div>
                                    <div className="flex justify-between font-bold text-lg pt-2 border-t mt-2">
                                        <span>Total</span>
                                        <span>${total()}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </main>
    );
}
