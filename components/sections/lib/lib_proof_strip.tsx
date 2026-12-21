import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { Lock } from 'lucide-react';

import { EditableText } from '@/components/section-kit/editable-text';

export const ProofStrip: React.FC<SectionProps> = ({ title, subtitle, isEditing, onUpdate }) => {
    return (
        <section className="py-12 bg-slate-100 dark:bg-slate-950 border-y border-slate-200 dark:border-slate-800 text-center px-4">
            <div className="inline-flex items-center gap-2 text-slate-500 dark:text-slate-400 font-medium text-sm mb-2">
                <Lock size={14} />
                <EditableText
                    value={title || ''}
                    onChange={(val) => onUpdate?.('title', val)}
                    isEditing={isEditing}
                    tag="span"
                />
            </div>
            <div className="text-xs text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                <EditableText
                    value={subtitle || ''}
                    onChange={(val) => onUpdate?.('subtitle', val)}
                    isEditing={isEditing}
                    tag="span"
                />
            </div>
        </section>
    )
}

