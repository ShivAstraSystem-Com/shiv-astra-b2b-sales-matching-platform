"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import { SectionProps } from '../restored/shared-types';
import { HeroWorkflowBg } from '../restored/workflow-overlay';

/* -------------------------------------------------------------------------- */
/*                                PARTICLES                                   */
/* -------------------------------------------------------------------------- */
const ParticleBackground: React.FC = () => {
    const [particles, setParticles] = useState<Array<{ id: number; left: string; size: string; delay: string; duration: string }>>([]);
    useEffect(() => {
        const timer = setTimeout(() => {
            setParticles(Array.from({ length: 40 }).map((_, i) => ({
                id: i,
                left: `${Math.random() * 100}%`,
                size: `${Math.random() * 2 + 1}px`,
                delay: `${Math.random() * -40}s`,
                duration: `${Math.random() * 20 + 20}s`,
            })));
        }, 0);
        return () => clearTimeout(timer);
    }, []);
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 select-none">
            {particles.map((p) => (
                <div key={p.id} className="absolute bg-blue-500/20 rounded-full" style={{
                    left: p.left, top: '-10px', width: p.size, height: p.size,
                    animation: `fallSlowly ${p.duration} linear infinite`, animationDelay: p.delay
                }} />
            ))}
            <style jsx>{`
                @keyframes fallSlowly {
                    0% { transform: translateY(-20px); opacity: 0; }
                    10% { opacity: 0.5; }
                    90% { opacity: 0.5; }
                    100% { transform: translateY(100vh); opacity: 0; }
                }
            `}</style>
        </div>
    );
};

/* -------------------------------------------------------------------------- */
/*                                COMPONENT                                   */
/* -------------------------------------------------------------------------- */
export const LandingHero: React.FC<SectionProps> = ({
    badgeText, title, subtitle, primaryCtaText, primaryCtaUrl,
    microLine, secondaryLinkText, secondaryLinkUrl, onContactClick
}) => {
    return (
        <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-slate-950 text-white selection:bg-blue-500/30">
            {/* Backgrounds */}
            <div className="absolute inset-0 z-0 opacity-20">
                <HeroWorkflowBg />
            </div>
            <ParticleBackground />

            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/50 to-slate-950 z-0" />

            {/* Content */}
            <div className="max-w-4xl mx-auto px-4 relative z-10 text-center flex flex-col items-center">

                {/* Badge */}
                {badgeText && (
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-900/40 border border-blue-500/30 text-blue-300 text-xs font-bold tracking-wider uppercase mb-6 backdrop-blur-md">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                        </span>
                        {badgeText}
                    </div>
                )}

                {/* H1 */}
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1] mb-6 text-transparent bg-clip-text bg-gradient-to-br from-white via-slate-200 to-slate-400 drop-shadow-sm">
                    {title || "Get 1 free MSME match"}
                </h1>

                {/* Subtitle */}
                <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed font-light">
                    {subtitle || "Fill a short form. We manually verify your details and connect you with one relevant business where a real fit is available."}
                </p>

                {/* CTAs */}
                <div className="w-full sm:w-auto flex flex-col gap-4 mb-8">
                    <Link
                        href={primaryCtaUrl || "/forms/sales"}
                        className="w-full sm:w-auto px-8 py-4 bg-[var(--matte-blue)] hover:bg-[var(--matte-blue-hover)] text-white font-bold rounded-xl shadow-lg shadow-[var(--matte-blue)]/20 transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2"
                        prefetch={false}
                    >
                        {primaryCtaText || "Start Free Match Form"}
                    </Link>
                </div>

                {/* Micro Line */}
                {microLine && (
                    <div className="flex items-center gap-2 text-xs text-slate-500 font-medium tracking-wide uppercase mb-8">
                        <ShieldCheck size={14} className="text-green-500" />
                        {microLine}
                    </div>
                )}

                {/* Secondary Link */}
                {secondaryLinkText && (
                    <Link
                        href={secondaryLinkUrl || "/services/lead-to-meet-system"}
                        className="text-sm text-slate-500 hover:text-blue-400 transition-colors border-b border-transparent hover:border-blue-500/50 pb-0.5"
                    >
                        {secondaryLinkText}
                    </Link>
                )}
            </div>
        </section>
    );
};
