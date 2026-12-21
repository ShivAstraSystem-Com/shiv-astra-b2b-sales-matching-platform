import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { ArrowRight, CheckCircle2, Workflow, LayoutTemplate } from 'lucide-react';
import Link from 'next/link';

const SECTION_SPACING = "py-24";
const H2_STYLE = "text-3xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 leading-tight";
const BODY_STYLE = "text-lg text-slate-600 dark:text-slate-400 leading-relaxed";
const BTN_OUTLINE = "inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl font-bold transition-all cursor-pointer";

export const SystemFlow: React.FC<SectionProps> = ({
    title, subtitle, isEditing, onUpdate
}) => {
    return (
        <section className={`${SECTION_SPACING} bg-white dark:bg-slate-950 relative overflow-hidden`}>
            {/* Dotted Grid Background */}
            <div className="absolute inset-0 opacity-[0.1]" style={{ backgroundImage: 'radial-gradient(circle, #64748b 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>

            <div className="max-w-7xl mx-auto px-4 relative z-10">
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <h2 className={H2_STYLE + " mb-4"}>
                        <EditableText value={title || "How It Fits Together"} onChange={(val) => onUpdate?.('title', val)} isEditing={isEditing} />
                    </h2>
                    <p className={BODY_STYLE}>
                        <EditableText value={subtitle || "A glimpse of the system flow. No operational detail."} onChange={(val) => onUpdate?.('subtitle', val)} isEditing={isEditing} tag="span" />
                    </p>
                </div>

                {/* Flow Diagram */}
                <div className="flex flex-col md:flex-row items-center justify-center gap-8 max-w-5xl mx-auto">
                    {/* Box 1: Content System */}
                    <div className="flex-1 bg-[var(--matte-blue)]/10 dark:bg-[var(--matte-blue)]/20 border-2 border-[var(--matte-blue)]/30 dark:border-[var(--matte-blue)]/40 rounded-2xl p-8 text-center relative">
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[var(--matte-blue)] text-white px-3 py-1 rounded-full text-xs font-bold">
                            01
                        </div>
                        <LayoutTemplate size={48} className="mx-auto mb-4 text-[var(--matte-blue)]" />
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Content System</h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400">Build visibility & authority daily</p>
                    </div>

                    {/* Arrow */}
                    <ArrowRight size={32} className="text-slate-400 hidden md:block" />

                    {/* Box 2: Lead-to-Meet */}
                    <div className="flex-1 bg-[var(--matte-green)]/10 dark:bg-[var(--matte-green)]/20 border-2 border-[var(--matte-green)]/30 dark:border-[var(--matte-green)]/40 rounded-2xl p-8 text-center relative">
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[var(--matte-green)] text-white px-3 py-1 rounded-full text-xs font-bold">
                            02
                        </div>
                        <Workflow size={48} className="mx-auto mb-4 text-[var(--matte-green)]" />
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Lead-to-Meet</h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400">Convert interest into conversations</p>
                    </div>

                    {/* Arrow */}
                    <ArrowRight size={32} className="text-slate-400 hidden md:block" />

                    {/* Box 3: Sales */}
                    <div className="flex-1 bg-slate-100 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-2xl p-8 text-center relative">
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-slate-600 text-white px-3 py-1 rounded-full text-xs font-bold">
                            03
                        </div>
                        <CheckCircle2 size={48} className="mx-auto mb-4 text-slate-600 dark:text-slate-400" />
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Sales</h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400">You close deals, we feed the pipe</p>
                    </div>
                </div>

                <div className="text-center mt-12">
                    <Link href="/services" className={BTN_OUTLINE}>
                        Explore Services <ArrowRight size={18} />
                    </Link>
                </div>
            </div>
        </section>
    );
};
