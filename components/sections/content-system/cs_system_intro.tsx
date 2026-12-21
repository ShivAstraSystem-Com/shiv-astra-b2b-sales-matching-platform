
import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { EditableRepeater } from '@/components/section-kit/editable-repeater';

export const SystemIntroModes: React.FC<SectionProps> = ({
    title, description, supportingLines, motionEffects, isEditing, onUpdate
}) => {
    return (
        <section className="py-32 bg-slate-950 text-white relative overflow-hidden">
            {/* Subtle Motion Background (Toggle) */}
            {motionEffects !== false && (
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
                    <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950 animate-slow-spin"></div>
                </div>
            )}

            <div className="max-w-3xl mx-auto px-6 relative z-10 text-center">
                <h2 className="text-4xl md:text-5xl font-bold mb-8">
                    <EditableText
                        value={title || "One system. Three modes."}
                        onChange={(v) => onUpdate?.('title', v)}
                        isEditing={isEditing}
                    />
                </h2>

                <div className="text-xl md:text-2xl text-slate-300 leading-relaxed mb-16 font-light">
                    <EditableText
                        value={description || "Every brand is different. Your content engine shouldn't force you into a box. Choose how much you want to control."}
                        onChange={(v) => onUpdate?.('description', v)}
                        isEditing={isEditing}
                        tag="p"
                    />
                </div>

                <div className="inline-block text-left">
                    <EditableRepeater
                        items={supportingLines || []}
                        onUpdate={(newItems) => onUpdate?.('supportingLines', newItems)}
                        isEditing={isEditing}
                        renderItem={(item: any) => (
                            <div className="flex items-center gap-3 mb-3 text-slate-400">
                                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                                <span>{(typeof item === 'object' && item !== null && 'text' in item) ? item.text : (typeof item === 'string' ? item : "Supporting clarity line")}</span>
                            </div>
                        )}
                        newItemTemplate={{ text: "Fully modular architecture." }}
                    />
                </div>
            </div>
        </section>
    );
};
