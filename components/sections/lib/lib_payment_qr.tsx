import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { Copy, QrCode } from 'lucide-react';

import { EditableText } from '@/components/section-kit/editable-text';

export const PaymentQR: React.FC<SectionProps> = ({ title, subtitle, items, isEditing, onUpdate }) => {
    const item = items?.[0];
    return (
        <section className="py-12 relative z-10 px-4">
            <div className="max-w-md mx-auto text-center">
                <div className="bg-white p-8 rounded-3xl shadow-2xl border-4 border-slate-900 dark:border-slate-700 relative inline-block mb-8">
                    <div className="absolute inset-0 border-2 border-white/20 rounded-[20px] pointer-events-none"></div>
                    {/* QR Placeholder */}
                    <div className="w-64 h-64 bg-slate-900 flex flex-col items-center justify-center text-slate-500 rounded-xl relative overflow-hidden">
                        <QrCode size={64} className="text-white mb-2 opacity-80" />
                        <p className="text-xs text-slate-400 uppercase tracking-widest">
                            <EditableText
                                value={title || "Scan to Pay"}
                                onChange={(val) => onUpdate?.('title', val)}
                                isEditing={isEditing}
                                tag="span"
                            />
                        </p>

                        {/* Scan Line Animation */}
                        <div className="absolute inset-x-0 h-1 bg-green-500/50 blur-sm animate-[float_3s_ease-in-out_infinite]" style={{ top: '50%' }}></div>
                    </div>
                </div>

                <div className="bg-slate-100 dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4 max-w-sm mx-auto">
                    <div className="text-left overflow-hidden">
                        <p className="text-xs text-slate-500 uppercase font-bold">UPI ID</p>
                        <p className="text-sm font-mono text-slate-900 dark:text-white truncate">
                            <EditableText
                                value={item?.itemTitle || 'shivastra@upi'}
                                onChange={(val) => {
                                    const newItems = [...(items || [])];
                                    if (newItems[0]) {
                                        newItems[0] = { ...newItems[0], itemTitle: val };
                                    } else {
                                        newItems.push({ itemTitle: val });
                                    }
                                    onUpdate?.('items', newItems);
                                }}
                                isEditing={isEditing}
                                tag="span"
                            />
                        </p>
                    </div>
                    <button className="p-2 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-lg border border-slate-200 dark:border-slate-700 hover:text-blue-600 transition-colors">
                        <Copy size={18} />
                    </button>
                </div>

                <div className="mt-6 text-slate-500 dark:text-slate-400 text-sm">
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

