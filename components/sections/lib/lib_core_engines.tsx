import React from 'react';
import Link from 'next/link';
import { SectionProps } from '@/components/section-kit/types';
import { Video, Target, CheckCircle } from 'lucide-react';
import ShivAstraLogo from '@/components/ShivAstraLogo';
import { EditableText } from '@/components/section-kit/editable-text';

const H3_STYLE = "text-xl font-semibold text-slate-900 dark:text-white";
const SECTION_SPACING = "py-24";

export const CoreEngines: React.FC<SectionProps> = ({ footerNote, items, onContactClick, isEditing, onUpdate }) => {
    return (
        <section className={`${SECTION_SPACING} bg-slate-50 dark:bg-slate-900/50 relative z-10 border-t border-slate-200 dark:border-slate-800 overflow-hidden`}>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-[0.03]">
                <ShivAstraLogo mode="monochrome" className="w-[800px] h-[800px] blur-xl" />
            </div>
            <div className="max-w-7xl mx-auto px-4 relative z-10">
                <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
                    {/* Engine 1 */}
                    {/* Engine 1 */}
                    <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl flex flex-col relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
                        <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Video size={120} />
                        </div>
                        <h3 className={H3_STYLE + " text-2xl mb-4"}>
                            <EditableText
                                value={items?.[0]?.itemTitle || "Twin Content System"}
                                onChange={(val) => {
                                    const newItems = [...(items || [])];
                                    if (!newItems[0]) newItems[0] = { itemTitle: val };
                                    else newItems[0] = { ...newItems[0], itemTitle: val };
                                    onUpdate?.('items', newItems);
                                }}
                                isEditing={isEditing}
                                tag="span"
                            />
                        </h3>
                        <ul className="space-y-4 mb-8 flex-1 relative z-10">
                            {items?.[0]?.itemItems?.map((f: string, i: number) => (
                                <li key={i} className="flex items-start gap-3 text-slate-600 dark:text-slate-300 font-medium">
                                    <CheckCircle size={18} className="text-blue-500 shrink-0 mt-0.5" />
                                    <span>
                                        <EditableText
                                            value={f}
                                            onChange={(val) => {
                                                const newItems = [...(items || [])];
                                                const newPoints = [...(newItems[0].itemItems || [])];
                                                newPoints[i] = val;
                                                newItems[0] = { ...newItems[0], itemItems: newPoints };
                                                onUpdate?.('items', newItems);
                                            }}
                                            isEditing={isEditing}
                                            tag="span"
                                        />
                                    </span>
                                </li>
                            ))}
                        </ul>
                        <Link href="/services" className="flex items-center justify-center w-full py-3 bg-blue-50 dark:bg-blue-900/10 text-blue-600 dark:text-blue-400 font-bold rounded-xl border border-blue-100 dark:border-blue-900/30 hover:bg-blue-100 dark:hover:bg-blue-900/20 transition-colors relative z-10">
                            Explore Content System
                        </Link>
                    </div>

                    {/* Engine 2 */}
                    <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl flex flex-col relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
                        <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Target size={120} />
                        </div>
                        <h3 className={H3_STYLE + " text-2xl mb-4"}>
                            <EditableText
                                value={items?.[1]?.itemTitle || "Lead-to-Meet System"}
                                onChange={(val) => {
                                    const newItems = [...(items || [])];
                                    if (!newItems[1]) newItems[1] = { itemTitle: val };
                                    else newItems[1] = { ...newItems[1], itemTitle: val };
                                    onUpdate?.('items', newItems);
                                }}
                                isEditing={isEditing}
                                tag="span"
                            />
                        </h3>
                        <ul className="space-y-4 mb-8 flex-1 relative z-10">
                            {items?.[1]?.itemItems?.map((f: string, i: number) => (
                                <li key={i} className="flex items-start gap-3 text-slate-600 dark:text-slate-300 font-medium">
                                    <CheckCircle size={18} className="text-green-500 shrink-0 mt-0.5" />
                                    <span>
                                        <EditableText
                                            value={f}
                                            onChange={(val) => {
                                                const newItems = [...(items || [])];
                                                const newPoints = [...(newItems[1].itemItems || [])];
                                                newPoints[i] = val;
                                                newItems[1] = { ...newItems[1], itemItems: newPoints };
                                                onUpdate?.('items', newItems);
                                            }}
                                            isEditing={isEditing}
                                            tag="span"
                                        />
                                    </span>
                                </li>
                            ))}
                        </ul>
                        <Link href="/services" className="flex items-center justify-center w-full py-3 bg-green-50 dark:bg-green-900/10 text-green-600 dark:text-green-400 font-bold rounded-xl border border-green-100 dark:border-green-900/30 hover:bg-green-100 dark:hover:bg-green-900/20 transition-colors relative z-10">
                            Explore Lead System
                        </Link>
                    </div>
                </div>

                <div className="text-center mt-12">
                    <div className="text-lg font-medium text-slate-800 dark:text-slate-200 mb-2">
                        <EditableText
                            value={footerNote}
                            onChange={(value) => onUpdate?.('footerNote', value)}
                            isEditing={isEditing}
                            tag="p"
                        />
                    </div>
                    <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold">Respectful, structured communication.</p>
                </div>
            </div>
        </section>
    )
}

