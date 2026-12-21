'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { adminLogin } from '@/app/actions/admin-auth';

export default function AdminLoginPage() {
    const router = useRouter();
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setLoading(true);
        setError(null);

        const formData = new FormData(event.currentTarget);
        const result = await adminLogin(formData);

        if (result.error) {
            setError(result.error);
            setLoading(false);
        } else {
            router.push(result.role === 'SUPER_ADMIN' ? '/admin/settings' : '/admin/sales-forms');
            router.refresh();
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-950 p-4">
            <div className="max-w-md w-full space-y-6 bg-white p-8 rounded-2xl shadow-2xl border border-slate-200">
                <div className="text-center">
                    <h1 className="text-2xl font-extrabold text-slate-900">Admin Portal Login</h1>
                    <p className="mt-2 text-sm text-slate-600">
                        Sign in to manage ShivAstra B2B Matching &amp; CMS
                    </p>
                </div>

                <form className="space-y-4" onSubmit={handleSubmit}>
                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                            {error}
                        </div>
                    )}

                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                            Email
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            autoComplete="email"
                            className="mt-1 block w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                            placeholder="admin.demo@example.test"
                        />
                    </div>

                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-slate-700">
                            Password
                        </label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            required
                            autoComplete="current-password"
                            className="mt-1 block w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                            placeholder="Enter your password"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-2.5 px-4 rounded-lg bg-slate-900 text-white font-semibold hover:bg-slate-800 disabled:opacity-50 transition-colors"
                    >
                        {loading ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>

                <div className="border-t border-slate-200 pt-4 text-xs text-slate-500 space-y-1">
                    <p className="font-semibold text-slate-700">Local Demo Environment Only</p>
                    <p>Password login is strictly disabled when <code>NODE_ENV=production</code>.</p>
                    <p>
                        See <code className="bg-slate-100 px-1 rounded">docs/LOCAL_DEMO_GUIDE.md</code> for documented synthetic demo accounts.
                    </p>
                    <div className="pt-2 flex justify-between">
                        <Link href="/team/login" className="text-blue-600 hover:underline">
                            Team Member Login
                        </Link>
                        <Link href="/" className="text-slate-600 hover:underline">
                            Back to Site
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
