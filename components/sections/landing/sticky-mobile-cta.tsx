"use client";

import React, { useState, useEffect } from 'react';
import { SectionProps } from '../restored/shared-types';
import Link from 'next/link';
import { MessageCircle } from 'lucide-react';

export const StickyMobileCta: React.FC<SectionProps> = ({
    enabled, primaryCtaText, primaryCtaUrl, secondaryCtaText, secondaryCtaUrl
}) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Show after scrolling past hero (100px)
            if (window.scrollY > 100) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    if (enabled === false) return null;

    return (
        <div className={`fixed bottom-0 left-0 w-full z-50 bg-slate-950 border-t border-slate-800 p-4 pb-6 md:hidden transition-transform duration-300 ${isVisible ? 'translate-y-0' : 'translate-y-full'}`}>
            <div className="flex gap-3">
                <Link
                    href={primaryCtaUrl || "/forms/sales"}
                    className="flex-1 py-3 bg-blue-600 text-white font-bold rounded-xl text-center shadow-lg shadow-blue-900/20 text-sm flex items-center justify-center"
                    prefetch={false}
                >
                    {primaryCtaText || "Start Free Match Form"}
                </Link>

                <a
                    href={secondaryCtaUrl || "https://wa.me/910000000000?text=Hi%20ShivAstra%2C%20I%20want%20a%20Free%20MSME%20Match."}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="w-auto px-4 h-12 bg-green-600 text-white rounded-xl flex items-center justify-center gap-2 shadow-lg"
                >
                    <MessageCircle size={20} />
                    <span className="font-bold">{secondaryCtaText || "WhatsApp"}</span>
                </a>
            </div>
        </div>
    );
};
