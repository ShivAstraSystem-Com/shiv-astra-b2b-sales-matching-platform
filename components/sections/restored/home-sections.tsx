
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ROUTES } from '@/lib/routes';
import ShivAstraLogo from '../../ShivAstraLogo';
import {
    ProcessWorkflowBg,
    CalculatorWorkflowBg,
    PricingWorkflowBg
} from './workflow-overlay';
import EarthVisualOrbit9 from '@/components/visuals/earth-visual-orbit-9';
import {
    CheckCircle, MessageCircle, Bot,
    AlertTriangle, Phone, ShieldCheck, UserCheck, ChevronDown, ChevronUp,
    Target, Video, Workflow, ArrowRight
} from 'lucide-react';
import {
    SectionProps, H1_STYLE, H2_STYLE, H3_STYLE, BODY_STYLE,
    BTN_PRIMARY, BTN_SECONDARY, BTN_OUTLINE, SECTION_SPACING,
    CARD_STYLE, BADGE_STYLE
} from './shared-types';
import { getWhatsAppLink, WHATSAPP_MESSAGES } from '@/lib/whatsapp';
import { EditableText } from '@/components/section-kit/editable-text';

/* -------------------------------------------------------------------------- */
/*                                EARTH VISUAL & PARTICLES                    */
/* -------------------------------------------------------------------------- */

const ParticleBackground: React.FC = () => {
    const [particles, setParticles] = useState<Array<{ id: number; left: string; size: string; delay: string; duration: string }>>([]);
    useEffect(() => {
        const timer = setTimeout(() => {
            const newParticles = Array.from({ length: 80 }).map((_, i) => ({
                id: i, left: `${Math.random() * 100}%`, size: `${Math.random() * 2 + 1}px`, delay: `${Math.random() * -40}s`, duration: `${Math.random() * 30 + 30}s`,
            }));
            setParticles(newParticles);
        }, 0);
        return () => clearTimeout(timer);
    }, []);
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 select-none">
            {particles.map((p) => <div key={p.id} className="absolute bg-[var(--matte-blue)]/40 dark:bg-blue-500/40 rounded-full opacity-0" style={{ left: p.left, width: p.size, height: p.size, animation: `fallSlowly ${p.duration} linear infinite`, animationDelay: p.delay }} />)}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-blue-50/80 dark:to-slate-950/80" />
        </div>
    );
};



export { ParticleBackground };

/* -------------------------------------------------------------------------- */
/*                                SECTIONS                                    */
/* -------------------------------------------------------------------------- */

// 1. Hero Section (Reuse)
export const HeroSection: React.FC<SectionProps> = ({
    title, subtitle, badgeText, ctaPrimaryLabel, ctaSecondaryLabel, ctaSecondaryLink, onContactClick, videoUrl, footerNote
}) => {
    return (
        <section id="hero" className={`relative pt-32 pb-24 lg:pt-48 lg:pb-32 overflow-hidden z-10`}>
            <ParticleBackground />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
                    <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-8">
                        {badgeText && (
                            <div className={BADGE_STYLE}>
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--matte-blue)] opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--matte-blue)]"></span>
                                </span>
                                <span>{badgeText}</span>
                            </div>
                        )}
                        <h1 className={H1_STYLE}>
                            <span dangerouslySetInnerHTML={{ __html: title || '' }} />
                        </h1>
                        <p className={`${BODY_STYLE} max-w-2xl`}>
                            {subtitle}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-4">
                            <button onClick={onContactClick} className={BTN_PRIMARY}>
                                <Phone size={18} /> {ctaPrimaryLabel}
                            </button>
                            <a href={(ctaSecondaryLink && ctaSecondaryLink.trim() !== '') ? ctaSecondaryLink : getWhatsAppLink(WHATSAPP_MESSAGES.SERVICES_CHOOSER)} target="_blank" rel="noreferrer noopener" className={BTN_SECONDARY}>
                                <MessageCircle size={18} /> {ctaSecondaryLabel}
                            </a>
                        </div>
                        {footerNote && (
                            <p className="text-xs text-slate-500 dark:text-slate-500 flex items-center gap-2">
                                <ShieldCheck size={14} className="text-[var(--matte-green)]" /> {footerNote}
                            </p>
                        )}
                    </div>
                    <div className="relative h-[500px] lg:h-[600px] w-full flex items-center justify-center">
                        <EarthVisualOrbit9 videoUrl={videoUrl} />
                    </div>
                </div>
            </div>
        </section>
    );
};

// 2. Quick Diagnosis Strip
export const QuickDiagnosisSection: React.FC<SectionProps> = ({ title, leftTitle, rightTitle, ctaPrimaryLabel, ctaSecondaryLabel, onContactClick, leftImage, rightImage }) => {
    return (
        <section className="py-20 bg-slate-50 dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800 relative z-10 overflow-hidden">
            {/* Dot Grid Background */}
            <div className="absolute inset-0 opacity-[0.15] dark:opacity-[0.1]" style={{ backgroundImage: 'radial-gradient(circle, #64748b 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>

            <div className="max-w-7xl mx-auto px-4 relative z-10">
                <div className="text-center mb-10">
                    <h2 className={H2_STYLE}>{title}</h2>
                </div>
                <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-10">
                    <div className="bg-white dark:bg-slate-950 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col items-center text-center relative overflow-hidden group hover:border-red-500/30 dark:hover:border-red-900/50 transition-colors">
                        <div className="absolute -right-6 -bottom-6 opacity-5">
                            <ShivAstraLogo mode="monochrome" className="w-24 h-24" />
                        </div>
                        <div className="w-16 h-16 rounded-full bg-red-500/10 dark:bg-red-900/20 text-red-700 dark:text-red-400 flex items-center justify-center mb-4 relative overflow-hidden">
                            {leftImage ? <Image src={leftImage} alt={leftTitle || "Diagnosis"} fill className="object-cover" /> : <AlertTriangle size={32} />}
                        </div>
                        <p className="text-slate-700 dark:text-slate-300 font-medium relative z-10">{leftTitle}</p>
                    </div>
                    <div className="bg-white dark:bg-slate-950 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col items-center text-center relative overflow-hidden group hover:border-[var(--matte-green)]/30 dark:hover:border-green-900/50 transition-colors">
                        <div className="absolute -left-6 -bottom-6 opacity-5 transform scale-x-[-1]">
                            <ShivAstraLogo mode="monochrome" className="w-24 h-24" />
                        </div>
                        <div className="w-16 h-16 rounded-full bg-[var(--matte-green)]/10 dark:bg-green-900/20 text-[var(--matte-green)] dark:text-green-400 flex items-center justify-center mb-4 relative overflow-hidden">
                            {rightImage ? <Image src={rightImage} alt={rightTitle || "Solution"} fill className="object-cover" /> : <Workflow size={32} />}
                        </div>
                        <p className="text-slate-700 dark:text-slate-300 font-medium relative z-10">{rightTitle}</p>
                    </div>
                </div>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <button onClick={onContactClick} className="px-6 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors flex items-center justify-center gap-2">
                        {ctaPrimaryLabel} <ArrowRight size={16} />
                    </button>
                    <button onClick={onContactClick} className="px-6 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors flex items-center justify-center gap-2">
                        {ctaSecondaryLabel} <ArrowRight size={16} />
                    </button>
                </div>
            </div>
        </section>
    );
}

// 3. Features Grid
export const FeaturesGridSection: React.FC<SectionProps> = ({ title, subtitle, items, id, viewAllLabel, viewAllLink }) => {
    return (
        <section id={id} className={`${SECTION_SPACING} relative z-10 overflow-hidden`}>
            {id === 'home_2_03_what_you_get' && (
                <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none">
                    <ShivAstraLogo mode="monochrome" className="w-[600px] h-[600px]" />
                </div>
            )}

            {id === 'case_studies' && (
                <div className="absolute inset-0 opacity-[0.1]" style={{ backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
            )}

            <div className="max-w-7xl mx-auto px-4 relative z-10">
                {title && (
                    <div className="text-center mb-16 max-w-3xl mx-auto">
                        <h2 className={H2_STYLE + " mb-4"}>{title}</h2>
                        <p className={BODY_STYLE}>{subtitle}</p>
                    </div>
                )}
                <div className="grid md:grid-cols-3 gap-8">
                    {Array.isArray(items) && items.map((item, i) => {
                        if (!item) return null;
                        // Image priority: thumbnailImage -> image -> imageUrl -> itemImage
                        const imageSource = item.thumbnailImage || item.image || item.imageUrl || item.itemImage;
                        const isCaseStudies = id === 'case_studies' || title?.toLowerCase().includes('case studies');

                        const isValidSrc = imageSource && (imageSource.startsWith('/') || imageSource.startsWith('http'));

                        // Validating Image Source
                        if (imageSource && !isValidSrc) {
                            console.warn(`[FeaturesGrid] Invalid image source detected: "${imageSource}". Falling back to placeholder.`);
                        }

                        const CardContent = (
                            <>
                                {imageSource ? (
                                    <div className="aspect-video bg-slate-100 dark:bg-slate-800 rounded-xl mb-6 relative overflow-hidden border border-slate-200 dark:border-slate-700">
                                        <Image
                                            src={(isValidSrc && !imageSource.toLowerCase().includes('hero-placeholder.svg')) ? imageSource : (
                                                isCaseStudies
                                                    ? '/placeholders/case-study-placeholder.png'
                                                    : '/placeholders/hero-abstract.png'
                                            )}
                                            alt={item.altText || item.imageAlt || item.itemTitle || "Feature"}
                                            fill
                                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                    </div>
                                ) : (
                                    <div className="aspect-video bg-slate-100 dark:bg-slate-800 rounded-xl mb-6 relative overflow-hidden border border-slate-200 dark:border-slate-700">
                                        <Image
                                            src={isCaseStudies ? '/placeholders/case-study-placeholder.png' : '/placeholders/hero-abstract.png'}
                                            alt={item.itemTitle || "Feature"}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                )}
                                <h3 className={H3_STYLE + " mb-3 group-hover:text-[var(--matte-blue)] dark:group-hover:text-blue-400 transition-colors"}>{item.itemTitle || item.title}</h3>
                                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{item.itemSubtitle || item.description || item.subtitle}</p>
                            </>
                        );

                        // Strict V2: Force /case-studies redirect if this component is used for Case Studies section
                        // Also check for individual card links
                        // Prioritize item link, no forced override unless requested.
                        const effectiveLink = item.url || item.linkHref || item.itemLink || item.href;

                        if (effectiveLink) {
                            return (
                                <Link key={i} href={effectiveLink} className={`${CARD_STYLE} flex flex-col h-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm cursor-pointer group`} prefetch={false}>
                                    {CardContent}
                                </Link>
                            );
                        }

                        return (
                            <div key={i} className={`${CARD_STYLE} flex flex-col h-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm group`}>
                                {CardContent}
                            </div>
                        );
                    })}
                </div>
                {(id === 'case_studies' || title?.toLowerCase().includes('case') || id === 'home_2_03_what_you_get') && (
                    <div className="mt-12 text-center">
                        {id === 'home_2_03_what_you_get' ? (
                            <Link href="/case-studies" className="text-[var(--matte-blue)] dark:text-blue-400 font-bold text-sm hover:underline" prefetch={false}>
                                {viewAllLabel || "See All"}
                            </Link>
                        ) : (
                            <Link href={viewAllLink || ROUTES.CASE_STUDIES} className={BTN_OUTLINE} prefetch={false}>
                                {viewAllLabel || "See More"}
                            </Link>
                        )}
                    </div>
                )}
            </div>
        </section>
    );
};

// 4. Two Core Engines
export const CoreEnginesSection: React.FC<SectionProps> = ({ items, engine1CtaLabel, engine2CtaLabel, footerNote, subFooterNote }) => {
    return (
        <section className={`${SECTION_SPACING} bg-slate-50 dark:bg-slate-900/50 relative z-10 border-t border-slate-200 dark:border-slate-800 overflow-hidden`}>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-[0.03]">
                <ShivAstraLogo mode="monochrome" className="w-[800px] h-[800px] blur-xl" />
            </div>
            <div className="max-w-7xl mx-auto px-4 relative z-10">
                <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
                    {/* Engine 1 */}
                    <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl flex flex-col relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
                        <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Video size={120} />
                        </div>
                        <h3 className={H3_STYLE + " text-2xl mb-4"}>{items?.[0]?.itemTitle}</h3>
                        <ul className="space-y-4 mb-8 flex-1 relative z-10">
                            {items?.[0]?.itemItems?.map((f, i) => (
                                <li key={i} className="flex items-start gap-3 text-slate-600 dark:text-slate-300 font-medium">
                                    <CheckCircle size={18} className="text-[var(--matte-blue)] shrink-0 mt-0.5" />
                                    <span>{f}</span>
                                </li>
                            ))}
                        </ul>
                        <Link href="/services" className="w-full py-3 bg-[var(--matte-blue)]/10 dark:bg-blue-900/10 text-[var(--matte-blue)] dark:text-blue-400 font-bold rounded-xl border border-[var(--matte-blue)]/20 dark:border-blue-900/30 hover:bg-[var(--matte-blue)]/20 dark:hover:bg-blue-900/20 transition-colors relative z-10 flex items-center justify-center">
                            {engine1CtaLabel || "Explore Content System"}
                        </Link>
                    </div>

                    {/* Engine 2 */}
                    <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl flex flex-col relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
                        <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Target size={120} />
                        </div>
                        <h3 className={H3_STYLE + " text-2xl mb-4"}>{items?.[1]?.itemTitle}</h3>
                        <ul className="space-y-4 mb-8 flex-1 relative z-10">
                            {items?.[1]?.itemItems?.map((f, i) => (
                                <li key={i} className="flex items-start gap-3 text-slate-600 dark:text-slate-300 font-medium">
                                    <CheckCircle size={18} className="text-[var(--matte-green)] shrink-0 mt-0.5" />
                                    <span>{f}</span>
                                </li>
                            ))}
                        </ul>
                        <Link href="/services" className="w-full py-3 bg-[var(--matte-green)]/10 dark:bg-green-900/10 text-[var(--matte-green)] dark:text-green-400 font-bold rounded-xl border border-[var(--matte-green)]/20 dark:border-green-900/30 hover:bg-[var(--matte-green)]/20 dark:hover:bg-green-900/20 transition-colors relative z-10 flex items-center justify-center">
                            {engine2CtaLabel || "Explore Lead System"}
                        </Link>
                    </div>
                </div>

                <div className="text-center mt-12">
                    <p className="text-lg font-medium text-slate-800 dark:text-slate-200 mb-2">{footerNote}</p>
                    <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold">{subFooterNote || "Respectful, structured communication."}</p>
                </div>
            </div>
        </section>
    )
}

// 5. Process (Shared)
export const ProcessSection: React.FC<SectionProps> = ({ title, items }) => {
    return (
        <section className={`${SECTION_SPACING} relative z-10 bg-white dark:bg-slate-950 overflow-hidden`}>
            <ProcessWorkflowBg />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <h2 className={H2_STYLE + " mb-4"}>{title}</h2>
                </div>
                <div className="grid md:grid-cols-4 gap-6 relative z-10">
                    {items?.map((step, i) => (
                        <div key={i} className={`${CARD_STYLE} relative overflow-hidden group bg-white/80 dark:bg-slate-900/80 backdrop-blur`}>
                            <div className="absolute top-0 right-0 opacity-10">
                                <ShivAstraLogo mode="monochrome" className="w-24 h-24 transform translate-x-4 -translate-y-4" />
                            </div>
                            <div className="text-5xl font-black text-slate-100 dark:text-slate-800 mb-4">{step.itemValue}</div>
                            <h3 className={H3_STYLE + " mb-3 relative z-10"}>{step.itemTitle}</h3>
                            <p className={BODY_STYLE + " text-sm relative z-10"}>{step.itemSubtitle}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// 6. Trust Engineering
export const TrustEngineeringSection: React.FC<SectionProps> = ({
    title, subtitle, items, badgeText, kycTitle, kycDescription, protocolsTitle,
    isEditing, onUpdate
}) => {
    return (
        <section className={`${SECTION_SPACING} bg-slate-50 dark:bg-slate-900/50 border-y border-slate-200 dark:border-slate-800 relative z-10`}>
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    <div>
                        <div className={`${BADGE_STYLE} mb-6 border-[var(--matte-green)]/20 bg-[var(--matte-green)]/10 text-[var(--matte-green)] dark:bg-green-900/20 dark:text-green-400 dark:border-green-900/30`}>
                            <ShieldCheck size={14} /> <EditableText value={badgeText || "Trust Engineering"} onChange={v => onUpdate?.('badgeText', v)} isEditing={isEditing} />
                        </div>
                        <h2 className={H2_STYLE + " mb-6"}><EditableText value={title || ''} onChange={v => onUpdate?.('title', v)} isEditing={isEditing} /></h2>
                        <div className={BODY_STYLE + " mb-8"}><EditableText value={subtitle || ''} onChange={v => onUpdate?.('subtitle', v)} isEditing={isEditing} /></div>
                        <div className="bg-[var(--matte-blue)]/10 dark:bg-blue-900/10 border border-[var(--matte-blue)]/20 dark:border-blue-900/30 p-6 rounded-xl">
                            <h4 className="font-bold text-[var(--matte-blue)] dark:text-blue-300 flex items-center gap-2 mb-2">
                                <UserCheck size={18} /> <EditableText value={kycTitle || "KYC Required"} onChange={v => onUpdate?.('kycTitle', v)} isEditing={isEditing} />
                            </h4>
                            <div className="text-sm text-[var(--matte-blue)]/80 dark:text-blue-300/70">
                                <EditableText value={kycDescription || "For all AI twin services, we verify identity to prevent misuse."} onChange={v => onUpdate?.('kycDescription', v)} isEditing={isEditing} />
                            </div>
                        </div>
                    </div>
                    <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden">
                        {/* Logo Watermark */}
                        <div className="absolute -bottom-10 -right-10 opacity-[0.05]">
                            <ShivAstraLogo mode="monochrome" className="w-64 h-64" />
                        </div>

                        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6 border-b border-slate-100 dark:border-slate-800 pb-4 relative z-10">
                            <EditableText value={protocolsTitle || "Safety Protocols"} onChange={v => onUpdate?.('protocolsTitle', v)} isEditing={isEditing} />
                        </h3>
                        <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-6 relative z-10">
                            {items?.map((item, i) => (
                                <li key={i} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
                                    <CheckCircle size={16} className="text-[var(--matte-green)] shrink-0 mt-0.5" />
                                    <span>{item.itemTitle}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

// 7. Text Teaser
export const TextTeaserSection: React.FC<SectionProps> = ({ title, subtitle, ctaPrimaryLabel, ctaSecondaryLabel, onContactClick, ctaSecondaryLink, viewPricingLabel }) => {
    return (
        <section className="py-24 bg-white dark:bg-slate-950 text-center px-4 z-10 relative overflow-hidden">
            <PricingWorkflowBg />
            <div className="max-w-3xl mx-auto relative z-10">
                <h2 className={H2_STYLE + " mb-6"}>{title}</h2>
                <p className={BODY_STYLE + " mb-10"}>{subtitle}</p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <Link href={ROUTES.PRICING} className={BTN_OUTLINE}>{viewPricingLabel || "View Pricing"}</Link>
                    <button onClick={onContactClick} className={BTN_PRIMARY}><Phone size={18} /> {ctaPrimaryLabel}</button>
                    <a href={(ctaSecondaryLink && ctaSecondaryLink.trim() !== '') ? ctaSecondaryLink : getWhatsAppLink(WHATSAPP_MESSAGES.GENERAL)} target="_blank" rel="noreferrer noopener" className={BTN_SECONDARY}><MessageCircle size={18} /> {ctaSecondaryLabel}</a>
                </div>
            </div>
        </section>
    );
};

// 9. Agent Teaser
export const AgentTeaserSection: React.FC<SectionProps> = ({ title, items, ctaPrimaryLabel, ctaPrimaryLink }) => {
    return (
        <section className="py-24 bg-slate-50 dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800 relative z-10 overflow-hidden">
            <CalculatorWorkflowBg />
            <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
                <div className="w-16 h-16 bg-[var(--matte-blue)] rounded-2xl mx-auto flex items-center justify-center text-white mb-6 shadow-lg shadow-blue-900/10">
                    <Bot size={32} />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">{title || "Ask ShivAstra Agent"}</h2>
                <div className="bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm max-w-2xl mx-auto mb-8 bg-opacity-80 backdrop-blur-sm">
                    <div className="flex flex-wrap justify-center gap-3">
                        {items?.map((item, i) => (
                            <Link key={i} href="/agent">
                                <span className="px-4 py-2 bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300 rounded-full text-sm font-medium hover:bg-[var(--matte-blue)]/10 dark:hover:bg-blue-900/20 hover:text-[var(--matte-blue)] dark:hover:text-blue-400 transition-colors border border-transparent hover:border-[var(--matte-blue)]/30 dark:hover:border-blue-800 cursor-pointer inline-block">
                                    {item.itemTitle}
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
                <Link href="/agent">
                    <span className={BTN_PRIMARY + " inline-flex items-center gap-2 cursor-pointer"}>
                        {ctaPrimaryLabel || "Open Agent"} <ArrowRight size={18} />
                    </span>
                </Link>
            </div>
        </section>
    );
};

// 10. FAQ
export const FaqSection: React.FC<SectionProps> = ({ title, items, seeAllLabel }) => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section className={`${SECTION_SPACING} bg-white dark:bg-slate-950 relative z-10`}>
            <div className="max-w-3xl mx-auto px-4">
                <h2 className={H2_STYLE + " text-center mb-12"}>{title}</h2>
                <div className="space-y-4">
                    {items?.map((item, i) => (
                        <div key={i} className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                            <button
                                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                                className="w-full flex items-center justify-between p-5 text-left bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
                            >
                                <span className="font-bold text-slate-800 dark:text-slate-200">{item.itemTitle}</span>
                                {openIndex === i ? <ChevronUp size={20} className="text-slate-400" /> : <ChevronDown size={20} className="text-slate-400" />}
                            </button>
                            {openIndex === i && (
                                <div className="p-5 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
                                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{item.itemSubtitle}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
                <div className="text-center mt-10">
                    <Link href="/faq" className="text-[var(--matte-blue)] dark:text-blue-400 font-bold text-sm hover:underline" prefetch={false}>{seeAllLabel || "See all FAQs"}</Link>
                </div>
            </div>
        </section>
    );
};

// 11. Final CTA
export const FinalCtaSection: React.FC<SectionProps> = ({
    title, subtitle, ctaPrimaryLabel, onContactClick, ctaSecondaryLabel, ctaSecondaryLink,
    isEditing, onUpdate
}) => {
    return (
        <section className={`${SECTION_SPACING} relative z-10 px-4`}>
            <div className="max-w-6xl mx-auto rounded-3xl p-10 md:p-20 shadow-2xl relative overflow-hidden flex flex-col items-center text-center bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800">
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[var(--matte-blue)] to-transparent opacity-50"></div>
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>

                <div className="absolute -top-10 -left-10 opacity-10 animate-float">
                    <ShivAstraLogo mode="monochrome" className="w-48 h-48 text-[var(--matte-blue)]" />
                </div>

                <div className="relative z-10 max-w-2xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                        <EditableText value={title || ''} onChange={v => onUpdate?.('title', v)} isEditing={isEditing} />
                    </h2>
                    <div className="text-xl text-slate-400 mb-10">
                        <EditableText value={subtitle || ''} onChange={v => onUpdate?.('subtitle', v)} isEditing={isEditing} />
                    </div>

                    <div className="flex flex-col sm:flex-row justify-center gap-4 w-full">
                        <button onClick={onContactClick} className={BTN_PRIMARY + " w-full sm:w-auto"}>
                            <Phone size={18} /> <EditableText value={ctaPrimaryLabel || ''} onChange={v => onUpdate?.('ctaPrimaryLabel', v)} isEditing={isEditing} />
                        </button>
                        <a href={(ctaSecondaryLink && ctaSecondaryLink.trim() !== '') ? ctaSecondaryLink : getWhatsAppLink(WHATSAPP_MESSAGES.GENERAL)} target="_blank" rel="noreferrer noopener" className={BTN_SECONDARY + " w-full sm:w-auto"}>
                            <MessageCircle size={18} /> <EditableText value={ctaSecondaryLabel || ''} onChange={v => onUpdate?.('ctaSecondaryLabel', v)} isEditing={isEditing} />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};
