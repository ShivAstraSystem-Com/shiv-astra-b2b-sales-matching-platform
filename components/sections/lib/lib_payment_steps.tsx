import React from 'react';
import { ROUTES } from '@/lib/routes';
import { SectionProps } from '@/components/section-kit/types';
import { MessageCircle, Mail } from 'lucide-react';
import { EditableText } from '@/components/section-kit/editable-text';

export const PaymentSteps: React.FC<SectionProps> = ({ items, isEditing, onUpdate }) => {
    return (
        <section className="py-12 relative z-10 px-4">
            <div className="max-w-4xl mx-auto">
                <div className="grid md:grid-cols-3 gap-8 text-center relative">
                    {/* Connecting Line */}
                    <div className="hidden md:block absolute top-8 left-1/6 right-1/6 h-0.5 bg-slate-200 dark:bg-slate-800 -z-10"></div>

                    {items?.map((step: any, i: number) => (
                        <div key={i} className="flex flex-col items-center">
                            <div className="w-16 h-16 bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-full flex items-center justify-center text-xl font-bold text-slate-900 dark:text-white shadow-sm mb-4 relative z-10">
                                {i + 1}
                            </div>
                            <h4 className="font-bold text-slate-900 dark:text-white mb-2">
                                <EditableText
                                    value={step.itemTitle}
                                    onChange={(val) => {
                                        const newItems = [...(items || [])];
                                        newItems[i] = { ...newItems[i], itemTitle: val };
                                        onUpdate?.('items', newItems);
                                    }}
                                    isEditing={isEditing}
                                    tag="span"
                                />
                            </h4>
                            <div className="text-sm text-slate-500 dark:text-slate-400">
                                <EditableText
                                    value={step.itemSubtitle}
                                    onChange={(val) => {
                                        const newItems = [...(items || [])];
                                        newItems[i] = { ...newItems[i], itemSubtitle: val };
                                        onUpdate?.('items', newItems);
                                    }}
                                    isEditing={isEditing}
                                    tag="p"
                                />
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-12 flex flex-col sm:flex-row justify-center gap-4">
                    <a href={ROUTES.WHATSAPP} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 px-8 py-4 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold transition-all transform hover:-translate-y-0.5 cursor-pointer">
                        <MessageCircle size={20} /> Send Screenshot on WhatsApp
                    </a>
                    <a href="mailto:payments@example.test" className="flex items-center justify-center gap-2 px-8 py-4 bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-all">
                        <Mail size={20} /> Send via Email
                    </a>
                </div>
                <p className="text-center text-xs text-slate-500 mt-4">Please mention your plan name in the message.</p>
            </div>
        </section>
    )
}

