import React from 'react';
import { ROUTES } from '@/lib/routes';
import { SectionProps } from '@/components/section-kit/types';
import { Phone, MessageCircle } from 'lucide-react';
import ShivAstraLogo from '@/components/ShivAstraLogo';
import { EditableText } from '@/components/section-kit/editable-text';

const SECTION_SPACING = "py-24";
const BTN_PRIMARY = "inline-flex items-center justify-center gap-2 px-8 py-4 bg-[var(--matte-blue)] hover:bg-[var(--matte-blue)]/90 text-white rounded-xl font-bold transition-all transform hover:-translate-y-0.5 cursor-pointer";
const BTN_SECONDARY = "inline-flex items-center justify-center gap-2 px-8 py-4 bg-[var(--matte-green)] hover:bg-[var(--matte-green)]/90 text-white rounded-xl font-bold transition-all transform hover:-translate-y-0.5 cursor-pointer";

export const FinalCta: React.FC<SectionProps> = ({ title, subtitle, ctaPrimaryLabel, ctaSecondaryLabel, primaryCtaUrl, secondaryCtaUrl, onContactClick, isEditing, onUpdate }) => {
    const primaryHref = primaryCtaUrl || null;
    const secondaryHref = secondaryCtaUrl || ROUTES.WHATSAPP;
    return (
        <section className={`${SECTION_SPACING} relative z-10 px-4`}>
            <div className="max-w-6xl mx-auto rounded-3xl p-10 md:p-20 shadow-2xl relative overflow-hidden flex flex-col items-center text-center bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800">
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50"></div>
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>

                <div className="absolute -top-10 -left-10 opacity-10 animate-float">
                    <ShivAstraLogo mode="monochrome" className="w-48 h-48 text-blue-500" />
                </div>

                <div className="relative z-10 max-w-2xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                        <EditableText
                            value={title}
                            onChange={(value) => onUpdate?.('title', value)}
                            isEditing={isEditing}
                            tag="span"
                        />
                    </h2>
                    <div className="text-xl text-slate-400 mb-10">
                        <EditableText
                            value={subtitle}
                            onChange={(value) => onUpdate?.('subtitle', value)}
                            isEditing={isEditing}
                            tag="p"
                        />
                    </div>

                    <div className="flex flex-col sm:flex-row justify-center gap-4 w-full">
                        {primaryHref ? (
                            <a href={primaryHref} className={BTN_PRIMARY + " w-full sm:w-auto"}>
                                <Phone size={18} /> {ctaPrimaryLabel || "Contact"}
                            </a>
                        ) : (
                            <button onClick={onContactClick} className={BTN_PRIMARY + " w-full sm:w-auto"}>
                                <Phone size={18} /> {ctaPrimaryLabel || "Contact"}
                            </button>
                        )}

                        <a href={secondaryHref} target="_blank" rel="noreferrer" className={BTN_SECONDARY + " w-full sm:w-auto"}>
                            <MessageCircle size={18} /> {ctaSecondaryLabel || "WhatsApp"}
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

