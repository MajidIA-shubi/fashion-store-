
'use client';

import Navbar from '@/components/layout/Navbar';
import { useAuthStore } from '@/store/auth';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { login } = useAuthStore();
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));

        login(email);
        router.push('/');
        setIsLoading(false);
    };

    return (
        <main className="bg-white min-h-screen">
            <Navbar />

            <div className="container mx-auto px-6 pt-32 pb-20 flex justify-center">
                <div className="w-full max-w-md">
                    <h1 className="text-3xl font-bold mb-8 text-center">LOGIN</h1>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-bold uppercase mb-2" htmlFor="email">
                                Email
                            </label>
                            <input
                                id="email"
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full border-b border-gray-300 py-3 focus:outline-none focus:border-black transition-colors"
                                placeholder="Enter your email"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold uppercase mb-2" htmlFor="password">
                                Password
                            </label>
                            <input
                                id="password"
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full border-b border-gray-300 py-3 focus:outline-none focus:border-black transition-colors"
                                placeholder="Enter your password"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-black text-white py-4 font-bold tracking-widest uppercase hover:bg-gray-900 transition-colors disabled:opacity-70"
                        >
                            {isLoading ? 'Signing In...' : 'Sign In'}
                        </button>

                        <div className="text-center text-sm text-gray-500">
                            <p>Don't have an account? <a href="#" className="text-black underline">Create one</a></p>
                        </div>
                    </form>
                </div>
            </div>
        </main>
    );
}
