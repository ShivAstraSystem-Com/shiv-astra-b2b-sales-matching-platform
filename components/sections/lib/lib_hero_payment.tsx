import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { CheckCircle, Clock } from 'lucide-react';
import { EditableText } from '@/components/section-kit/editable-text';

const H1_STYLE = "text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-slate-900 dark:text-slate-100 leading-[1.1]";
const BODY_STYLE = "text-lg text-slate-600 dark:text-slate-400 leading-relaxed";

export const HeroPayment: React.FC<SectionProps> = ({ title, subtitle, footerNote, isEditing, onUpdate }) => {
    return (
        <section className="pt-24 pb-12 relative z-10 text-center px-4">
            <div className="inline-flex items-center justify-center p-3 mb-6 bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-full">
                <CheckCircle size={32} />
            </div>
            <h1 className={H1_STYLE + " mb-4"}>
                <EditableText
                    value={title}
                    onChange={(value) => onUpdate?.('title', value)}
                    isEditing={isEditing}
                    tag="span"
                />
            </h1>
            <div className={BODY_STYLE + " max-w-xl mx-auto mb-4"}>
                <EditableText
                    value={subtitle}
                    onChange={(value) => onUpdate?.('subtitle', value)}
                    isEditing={isEditing}
                    tag="p"
                />
            </div>
            <div className="text-sm text-slate-500 flex items-center justify-center gap-2">
                <Clock size={14} />
                <EditableText
                    value={footerNote}
                    onChange={(value) => onUpdate?.('footerNote', value)}
                    isEditing={isEditing}
                    tag="span"
                />
            </div>
        </section>
    )
}

