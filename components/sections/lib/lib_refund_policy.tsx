import React from 'react';
import { SectionProps } from '@/components/section-kit/types';

import { EditableText } from '@/components/section-kit/editable-text';

export const RefundPolicy: React.FC<SectionProps> = ({ title, subtitle, isEditing, onUpdate }) => {
    return (
        <section className="py-12 relative z-10 px-4 text-center">
            <div className="max-w-2xl mx-auto">
                <h4 className="text-slate-900 dark:text-white font-bold mb-3 text-sm">
                    <EditableText
                        value={title || ''}
                        onChange={(val) => onUpdate?.('title', val)}
                        isEditing={isEditing}
                        tag="span"
                    />
                </h4>
                <div className="text-slate-500 dark:text-slate-500 text-xs leading-relaxed max-w-lg mx-auto">
                    <EditableText
                        value={subtitle || ''}
                        onChange={(val) => onUpdate?.('subtitle', val)}
                        isEditing={isEditing}
                        tag="p"
                    />
                </div>
            </div>
        </section>
    )
}

