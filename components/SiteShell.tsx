"use client";

import React, { useState, useEffect } from 'react';
import ShivAstraLogo from './ShivAstraLogo';
import { Moon, Sun, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { ROUTES } from '@/lib/routes';

interface SiteShellProps {
    children: React.ReactNode;
}

export default function SiteShell({ children }: SiteShellProps) {
    const [isDark, setIsDark] = useState(true);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Sync with document class for Tailwind dark mode
    useEffect(() => {
        if (isDark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDark]);

    const toggleTheme = () => {
        setIsDark(!isDark);
    };

    // Note: These links are currently hash links tailored for the homepage sections.
    // In a full implementation, these might be passed as props or be absolute paths.
    const navLinks = [
        { label: 'Home', href: ROUTES.HOME },
        { label: 'Services', href: ROUTES.SERVICES },
        { label: 'Work', href: ROUTES.WORK },
        { label: 'About', href: ROUTES.ABOUT },
        { label: 'Pricing', href: ROUTES.PRICING },
        { label: 'Contact', href: ROUTES.CONTACT },
    ];

    return (
        <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'}`}>
            {/* Navbar */}
            <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/homepagecontent" className="flex items-center gap-2 cursor-pointer">
                        <ShivAstraLogo className="w-8 h-8 md:w-10 md:h-10 text-blue-600" />
                        <span className="text-xl md:text-2xl font-black tracking-tight text-slate-900 dark:text-white">
                            Shiv<span className="text-[var(--matte-blue)]">Astra</span>
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link key={link.label} href={link.href} className="text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    {/* Actions */}
                    <div className="hidden md:flex items-center gap-4">
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 transition-colors"
                            aria-label="Toggle Theme"
                        >
                            {isDark ? <Sun size={20} /> : <Moon size={20} />}
                        </button>
                        <button className="px-5 py-2.5 bg-[var(--matte-blue)] hover:bg-[var(--matte-blue-hover)] text-white font-bold rounded-lg transition-all shadow-sm text-sm">
                            Book a Call
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="flex md:hidden items-center gap-4">
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 transition-colors"
                        >
                            {isDark ? <Sun size={20} /> : <Moon size={20} />}
                        </button>
                        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-slate-900 dark:text-white">
                            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden absolute top-20 left-0 right-0 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 p-4 shadow-xl">
                        <nav className="flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.label}
                                    href={link.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="block py-2 text-lg font-bold text-slate-600 dark:text-slate-300"
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <button className="w-full py-3 bg-[var(--matte-blue)] text-white font-bold rounded-xl shadow-sm mt-4">
                                Book a Strategy Call
                            </button>
                        </nav>
                    </div>
                )}
            </header>

            {/* Main Content */}
            <main>
                {children}
            </main>

            {/* Footer */}
            <footer className="py-12 bg-slate-100 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 relative z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                        <div className="flex items-center gap-2">
                            <ShivAstraLogo className="w-8 h-8 text-slate-400" mode="monochrome" />
                            <span className="text-xl font-bold text-slate-400">ShivAstra System</span>
                        </div>
                        <div className="text-slate-500 text-sm text-center md:text-right">
                            <p>© {new Date().getFullYear()} ShivAstra. All rights reserved.</p>
                            <p className="mt-1">Building the future of advisory with AI.</p>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
