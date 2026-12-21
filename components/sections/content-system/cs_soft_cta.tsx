
import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { ArrowRight } from 'lucide-react';
import ShivAstraLogo from '@/components/ShivAstraLogo';

const BTN_PRIMARY = "group inline-flex items-center justify-center px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold transition-all transform hover:-translate-y-0.5 shadow-lg shadow-blue-900/20";
const BTN_OUTLINE = "inline-flex items-center justify-center px-8 py-4 rounded-xl border border-slate-700 text-slate-300 font-bold hover:bg-slate-800 transition-all transform hover:-translate-y-0.5";


export const SoftCTA: React.FC<SectionProps> = ({
    title, subtitle, ctaPrimaryLabel, ctaPrimaryLink, ctaSecondaryLabel, ctaSecondaryLink, isEditing, onUpdate
}) => {
    return (
        <section className="py-32 relative overflow-hidden bg-slate-950">
            {/* Dark Gradient & Noise Background matching FinalCta */}
            <div className="absolute inset-0 bg-gradient-to-b from-slate-900 to-slate-950"></div>
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>

            {/* Floating Logo Watermark */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] scale-150 pointer-events-none">
                <ShivAstraLogo mode="monochrome" className="w-96 h-96 text-white" />
            </div>

            <div className="max-w-3xl mx-auto px-6 relative z-10 text-center text-white">
                <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">
                    <EditableText
                        value={title || "Build your authority."}
                        onChange={(v) => onUpdate?.('title', v)}
                        isEditing={isEditing}
                    />
                </h2>
                <div className="text-slate-400 text-lg mb-10">
                    <EditableText
                        value={subtitle || "The system is ready. Are you?"}
                        onChange={(v) => onUpdate?.('subtitle', v)}
                        isEditing={isEditing}
                        tag="p"
                    />
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                    <a
                        href={ctaPrimaryLink || "#contact"}
                        title="Primary CTA"
                        className={BTN_PRIMARY}
                    >
                        <EditableText
                            value={ctaPrimaryLabel || "Start now"}
                            onChange={v => onUpdate?.('ctaPrimaryLabel', v)}
                            isEditing={isEditing}
                            tag="span"
                        />
                        <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </a>

                    {ctaSecondaryLabel && (
                        <a
                            href={ctaSecondaryLink || "#"}
                            title="Secondary CTA"
                            className={BTN_OUTLINE}
                        >
                            <EditableText
                                value={ctaSecondaryLabel}
                                onChange={v => onUpdate?.('ctaSecondaryLabel', v)}
                                isEditing={isEditing}
                                tag="span"
                            />
                        </a>
                    )}
                </div>
            </div>
        </section>
    );
};
