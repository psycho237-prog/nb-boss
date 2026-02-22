"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Gatekeeper() {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const router = useRouter();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, this would be an API call and check env vars
        // For this demo, we use a simple hardcoded key or check localStorage
        if (password === 'secure-pm-gate-2026') {
            localStorage.setItem('nb_admin_auth', 'true');
            router.push('/admin-nb-secure-gate');
        } else {
            setError('Invalid Access Key');
        }
    };

    return (
        <div className="min-h-screen bg-[#121212] flex items-center justify-center p-6 text-white font-sans">
            <div className="max-w-md w-full bg-[#1e1e1e] border border-white/10 p-10 rounded-2xl shadow-2xl text-center space-y-8">
                <h1 className="text-3xl font-bold text-yellow-500">Admin Access</h1>
                <p className="text-gray-400">Please enter the security key to access the CMS.</p>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <input
                        type="password"
                        placeholder="Security Key"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-[#121212] border border-white/10 p-4 rounded-lg focus:border-yellow-500 outline-none transition-all text-center tracking-widest"
                    />
                    {error && <p className="text-red-500 text-sm font-medium">{error}</p>}
                    <button type="submit" className="w-full bg-yellow-500 hover:bg-yellow-600 text-black py-4 rounded-lg font-bold text-lg transition-all hover:shadow-lg">Authorize</button>
                </form>
            </div>
        </div>
    );
}
