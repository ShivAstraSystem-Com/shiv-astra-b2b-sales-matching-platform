
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import ShivAstraLogo from '../../ShivAstraLogo';
import {
    HeroWorkflowBg,
    PricingWorkflowBg,
    LeadsEngineWorkflowBg
} from './workflow-overlay';
import {
    ArrowRight, Video, Target, Users, CheckCircle, Phone, MessageCircle, ShieldCheck, Code
} from 'lucide-react';
import {
    SectionProps, H1_STYLE, H2_STYLE, BODY_STYLE,
    BTN_PRIMARY, BTN_SECONDARY, BTN_OUTLINE, SECTION_SPACING, BADGE_STYLE
} from './shared-types';
import { getWhatsAppLink, WHATSAPP_MESSAGES } from '@/lib/whatsapp';
import { EditableText } from '@/components/section-kit/editable-text';

/* -------------------------------------------------------------------------- */
/*                                SECTIONS                                    */
/* -------------------------------------------------------------------------- */

// 1. Services Hero Section
export const ServicesHeroSection: React.FC<SectionProps> = ({
    title, subtitle, badgeText, ctaPrimaryLabel, ctaSecondaryLabel, ctaSecondaryLink, onContactClick, footerNote, heroImage, heroImageUrl, exploreLink,
    isEditing, onUpdate
}) => {
    return (
        <section className={`relative pt-32 pb-24 lg:pt-48 lg:pb-32 overflow-hidden z-10`}>
            <HeroWorkflowBg />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
                    <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-8">
                        {badgeText && (
                            <div className={BADGE_STYLE}>
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--matte-blue)] opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--matte-blue)]"></span>
                                </span>
                                <EditableText value={badgeText || ''} onChange={v => onUpdate?.('badgeText', v)} isEditing={isEditing} />
                            </div>
                        )}
                        <h1 className={H1_STYLE}>
                            {isEditing ? (
                                <EditableText value={title || ''} onChange={v => onUpdate?.('title', v)} isEditing={isEditing} />
                            ) : (
                                <span dangerouslySetInnerHTML={{ __html: title || '' }} />
                            )}
                        </h1>
                        <div className={`${BODY_STYLE} max-w-2xl`}>
                            <EditableText value={subtitle || ''} onChange={v => onUpdate?.('subtitle', v)} isEditing={isEditing} />
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-4">
                            <button onClick={onContactClick} className={BTN_PRIMARY}>
                                <Phone size={18} /> <EditableText value={ctaPrimaryLabel || ''} onChange={v => onUpdate?.('ctaPrimaryLabel', v)} isEditing={isEditing} />
                            </button>
                            <a href={(ctaSecondaryLink?.trim()) ? ctaSecondaryLink : getWhatsAppLink(WHATSAPP_MESSAGES.SERVICES_CHOOSER)} target="_blank" rel="noreferrer noopener" className={BTN_SECONDARY}>
                                <MessageCircle size={18} /> <EditableText value={ctaSecondaryLabel || ''} onChange={v => onUpdate?.('ctaSecondaryLabel', v)} isEditing={isEditing} />
                            </a>
                        </div>
                        <div className="pt-2">
                            <Link href={exploreLink || "/services/content-system"} className="text-sm font-bold text-[var(--matte-blue)] dark:text-blue-400 hover:underline flex items-center gap-1">
                                Explore Content System <ArrowRight size={14} />
                            </Link>
                        </div>
                        {footerNote && (
                            <p className="text-xs text-slate-500 dark:text-slate-500 flex items-center gap-2">
                                <ShieldCheck size={14} className="text-[var(--matte-green)]" /> {footerNote}
                            </p>
                        )}
                    </div>
                    <div className="relative h-[400px] lg:h-[500px] w-full flex items-center justify-center">
                        <div className="relative w-full h-full max-w-md mx-auto flex items-center justify-center">
                            <div className="absolute inset-0 bg-[var(--matte-blue)]/5 blur-3xl rounded-full"></div>
                            {/* Hero Image or Abstract Node Representation */}
                            {(heroImage || heroImageUrl) ? (
                                <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800">
                                    <Image
                                        src={heroImageUrl || heroImage || ""}
                                        alt="Hero Visual"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            ) : (
                                <div className="relative z-10 grid grid-cols-1 gap-6 w-full max-w-xs opacity-90">
                                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-xl flex items-center gap-4 animate-float">
                                        <div className="w-12 h-12 rounded-xl bg-[var(--matte-blue)]/10 dark:bg-blue-900/30 text-[var(--matte-blue)] flex items-center justify-center"><Video size={24} /></div>
                                        <div>
                                            <div className="h-2 w-24 bg-slate-200 dark:bg-slate-700 rounded mb-2"></div>
                                            <div className="h-2 w-16 bg-slate-100 dark:bg-slate-800 rounded"></div>
                                        </div>
                                    </div>
                                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-xl flex items-center gap-4 animate-float" style={{ animationDelay: '1.5s' }}>
                                        <div className="w-12 h-12 rounded-xl bg-[var(--matte-green)]/10 dark:bg-green-900/30 text-[var(--matte-green)] flex items-center justify-center"><Target size={24} /></div>
                                        <div>
                                            <div className="h-2 w-24 bg-slate-200 dark:bg-slate-700 rounded mb-2"></div>
                                            <div className="h-2 w-16 bg-slate-100 dark:bg-slate-800 rounded"></div>
                                        </div>
                                    </div>
                                    {/* Connection Line */}
                                    <div className="absolute top-1/2 left-12 w-0.5 h-16 bg-slate-300 dark:bg-slate-700 -translate-y-1/2 -z-10"></div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

// 2. Deep Engine Section (Twin Content & Lead-to-Meet)
export const DeepEngineSection: React.FC<SectionProps> = ({
    title, subtitle, items, onContactClick, id, whatsappLink, isEditing, onUpdate
}) => {
    const isTwinEngine = id?.includes('twin_content');
    console.log("DeepEngineSection rendering with patch for items:", items);

    return (
        <section className={`${SECTION_SPACING} relative z-10 overflow-hidden`}>
            {/* Workflow Background applied appropriately */}
            {isTwinEngine ?
                <div className="absolute inset-0 opacity-40"><PricingWorkflowBg /></div> :
                <div className="absolute inset-0 opacity-40"><LeadsEngineWorkflowBg /></div>
            }

            <div className="max-w-7xl mx-auto px-4 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
                    {/* Left: Content */}
                    <div className="flex flex-col items-center text-center lg:items-center lg:text-center w-full">
                        <h2 className={H2_STYLE + " mb-4"}>
                            <EditableText value={title || ''} onChange={v => onUpdate?.('title', v)} isEditing={isEditing} />
                        </h2>
                        <div className={BODY_STYLE + " mb-8"}>
                            <EditableText value={subtitle || ''} onChange={v => onUpdate?.('subtitle', v)} isEditing={isEditing} />
                        </div>

                        <div className="space-y-8 w-full text-left">
                            {items?.slice(0, 2).map((block, idx) => (
                                <div key={idx}>
                                    <h4 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                                        {block.itemIcon === 'users' ? <Users size={20} className="text-[var(--matte-blue)]" /> : <CheckCircle size={20} className="text-[var(--matte-blue)]" />}
                                        {block.itemTitle}
                                    </h4>
                                    <ul className="space-y-3">
                                        {block.itemItems?.map((li: string | { text: string }, i: number) => (
                                            <li key={i} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-400">
                                                <div className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-600 mt-2 shrink-0"></div>
                                                <span>{(typeof li === 'object' && li !== null && 'text' in li) ? (li as any).text : (typeof li === 'string' ? li : '')}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>

                        <div className="mt-10 flex flex-wrap justify-center gap-4 w-full">
                            <button onClick={onContactClick} className={BTN_PRIMARY}>Contact</button>
                            <a href={whatsappLink || (isTwinEngine ? getWhatsAppLink(WHATSAPP_MESSAGES.CONTENT_SERVICE) : getWhatsAppLink(WHATSAPP_MESSAGES.LEAD_SERVICE))} target="_blank" rel="noreferrer noopener" className={BTN_SECONDARY}><MessageCircle size={18} /> WhatsApp</a>
                        </div>
                    </div>

                    {/* Right: Deliverables/Cards */}
                    <div className="space-y-6">
                        {items?.slice(2).map((card, idx) => (
                            <div key={idx} className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                    <ShivAstraLogo mode="monochrome" className="w-16 h-16" />
                                </div>
                                <h4 className="font-bold text-slate-900 dark:text-white mb-3 text-lg">{card.itemTitle}</h4>
                                <ul className="space-y-2 relative z-10">
                                    {card.itemItems?.map((li: string | { text: string }, i: number) => (
                                        <li key={i} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-400">
                                            <CheckCircle size={14} className="text-[var(--matte-green)] mt-1 shrink-0" />
                                            <span>{(typeof li === 'object' && li !== null && 'text' in li) ? (li as any).text : (typeof li === 'string' ? li : '')}</span>
                                        </li>
                                    ))}
                                </ul>
                                {card.itemSubtitle && <p className="text-sm text-slate-500 mt-4 italic relative z-10">{card.itemSubtitle}</p>}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

// 3. Minimal Strip (Development)
export const MinimalStripSection: React.FC<SectionProps> = ({ title, subtitle, ctaPrimaryLabel, onContactClick, isEditing, onUpdate }) => {
    return (
        <section className="py-16 bg-slate-100 dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800 relative z-10">
            <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-[var(--matte-blue)] rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-blue-900/10">
                        <Code size={32} />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                            <EditableText value={title || ''} onChange={v => onUpdate?.('title', v)} isEditing={isEditing} />
                        </h2>
                        <div className="text-slate-600 dark:text-slate-400 max-w-2xl">
                            <EditableText value={subtitle || ''} onChange={v => onUpdate?.('subtitle', v)} isEditing={isEditing} />
                        </div>
                    </div>
                </div>
                <button onClick={onContactClick} className={BTN_OUTLINE}>
                    <EditableText value={ctaPrimaryLabel || "Contact"} onChange={v => onUpdate?.('ctaPrimaryLabel', v)} isEditing={isEditing} /> <ArrowRight size={18} />
                </button>
            </div>
        </section>
    )
}
