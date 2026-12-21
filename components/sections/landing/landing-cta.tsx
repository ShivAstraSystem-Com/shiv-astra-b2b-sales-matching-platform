"use client";

import React from 'react';
import { SectionProps } from '../restored/shared-types';
import Link from 'next/link';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { getWhatsAppLink, WHATSAPP_MESSAGES } from '@/lib/whatsapp';

export const LandingCta: React.FC<SectionProps> = ({
    heading, subtitle, ctaText, ctaUrl, linkText, linkUrl, supportText, supportUrl
}) => {
    return (
        <section className="py-24 bg-slate-950 text-white relative">
            <div className="max-w-4xl mx-auto px-4 text-center">
                <h2 className="text-3xl sm:text-4xl font-black mb-6 tracking-tight">
                    {heading || "Ready to request your free match?"}
                </h2>
                <p className="text-lg text-slate-400 mb-10 max-w-2xl mx-auto">
                    {subtitle || "Start the form now. We’ll verify your details and email your update within 3–7 business days."}
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
                    <Link
                        href={ctaUrl || "/forms/sales"}
                        className="w-full sm:w-auto px-8 py-4 bg-[var(--matte-blue)] hover:bg-[var(--matte-blue-hover)] text-white font-bold rounded-xl flex items-center justify-center gap-2 transform hover:scale-105 transition-all shadow-lg shadow-[var(--matte-blue)]/20"
                        prefetch={false}
                    >
                        {ctaText || "Start Free Match Form"} <ArrowRight size={18} />
                    </Link>

                    <a
                        href={supportUrl || `https://wa.me/910000000000?text=${encodeURIComponent("Hi ShivAstra, I want a Free MSME Match.")}`}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="w-full sm:w-auto px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-colors border border-slate-700"
                    >
                        <MessageCircle size={18} /> {supportText || "WhatsApp ShivAstra"}
                    </a>
                </div>

                {linkText && (
                    <Link
                        href={linkUrl || "/services/lead-to-meet-system"}
                        className="text-sm text-slate-500 hover:text-white transition-colors border-b border-transparent hover:border-slate-500 pb-1"
                    >
                        {linkText}
                    </Link>
                )}
            </div>
        </section>
    );
};
