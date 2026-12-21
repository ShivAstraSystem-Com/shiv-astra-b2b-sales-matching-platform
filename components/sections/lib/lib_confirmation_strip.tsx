import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { Clock } from 'lucide-react';
import { EditableText } from '@/components/section-kit/editable-text';

export const ConfirmationStrip: React.FC<SectionProps> = ({ title, subtitle, isEditing, onUpdate }) => {
    return (
        <section className="py-8 bg-blue-50 dark:bg-blue-900/10 border-y border-blue-100 dark:border-blue-900/20 relative z-10 px-4 text-center">
            <div className="max-w-2xl mx-auto">
                <h4 className="text-blue-900 dark:text-blue-300 font-bold mb-2 flex items-center justify-center gap-2">
                    <Clock size={18} />
                    <EditableText
                        value={title || ''}
                        onChange={(val) => onUpdate?.('title', val)}
                        isEditing={isEditing}
                        tag="span"
                    />
                </h4>
                <div className="text-blue-700/80 dark:text-blue-400/80 text-sm">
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

