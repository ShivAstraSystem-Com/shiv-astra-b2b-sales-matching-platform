import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { ArrowRight, Box, Boxes } from 'lucide-react';
import Link from 'next/link';

export const SystemBridge: React.FC<SectionProps> = ({ content, isEditing, onUpdate }) => {
    return (
        <section className="py-24 bg-white dark:bg-slate-950">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-4">
                        <EditableText
                            value={content?.headline || "Build your own execution engine."}
                            onChange={(val) => onUpdate?.('headline', val)}
                            isEditing={isEditing}
                        />
                    </h2>
                    <p className="text-slate-600 dark:text-slate-400 text-lg">
                        <EditableText
                            value={content?.subheadline || "Choose the system that matches your current bottleneck."}
                            onChange={(val) => onUpdate?.('subheadline', val)}
                            isEditing={isEditing}
                        />
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {/* Content System Card */}
                    <div className="group relative bg-slate-50 dark:bg-slate-900/50 rounded-2xl p-8 border border-slate-200 dark:border-slate-800 hover:border-blue-500/30 dark:hover:border-blue-500/30 transition-all hover:shadow-lg hover:-translate-y-1">
                        <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400 mb-6">
                            <Box size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">Content System</h3>
                        <p className="text-slate-600 dark:text-slate-400 mb-8 min-h-[48px]">
                            For founders who need consistent visibility but lack the time to write daily.
                        </p>
                        <Link href="/services/content-system" className="inline-flex items-center text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            Explore Content System <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>

                    {/* Lead System Card */}
                    <div className="group relative bg-slate-50 dark:bg-slate-900/50 rounded-2xl p-8 border border-slate-200 dark:border-slate-800 hover:border-green-500/30 dark:hover:border-green-500/30 transition-all hover:shadow-lg hover:-translate-y-1">
                        <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-xl flex items-center justify-center text-green-600 dark:text-green-400 mb-6">
                            <Boxes size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">Lead-to-Meet System</h3>
                        <p className="text-slate-600 dark:text-slate-400 mb-8 min-h-[48px]">
                            For teams drowning in unstructured leads and manual follow-up chaos.
                        </p>
                        <Link href="/services/lead-system" className="inline-flex items-center text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                            Explore Lead-to-Meet <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};
