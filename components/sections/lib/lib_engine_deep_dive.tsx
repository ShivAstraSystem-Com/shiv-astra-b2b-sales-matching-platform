import React from 'react';
import { ROUTES } from '@/lib/routes';
import { SectionProps } from '@/components/section-kit/types';
import { Users, CheckCircle, MessageCircle } from 'lucide-react';
import { PricingWorkflowBg, LeadsEngineWorkflowBg } from '@/components/visuals/workflow-overlay';
import ShivAstraLogo from '@/components/ShivAstraLogo';
import { EditableText } from '@/components/section-kit/editable-text';

const H2_STYLE = "text-3xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 leading-tight";
const BODY_STYLE = "text-lg text-slate-600 dark:text-slate-400 leading-relaxed";
const BTN_PRIMARY = "inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all transform hover:-translate-y-0.5 cursor-pointer";
const BTN_SECONDARY = "inline-flex items-center justify-center gap-2 px-8 py-4 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold transition-all transform hover:-translate-y-0.5 cursor-pointer";
const SECTION_SPACING = "py-24";

export const EngineDeepDive: React.FC<SectionProps> = ({
    title, subtitle, items, onContactClick, id, isEditing, onUpdate
}) => {
    const isTwinEngine = id?.includes('twin_content');

    return (
        <section className={`${SECTION_SPACING} relative z-10 overflow-hidden`}>
            {/* Workflow Background applied appropriately */}
            {isTwinEngine ?
                <div className="absolute inset-0 opacity-40"><PricingWorkflowBg /></div> :
                <div className="absolute inset-0 opacity-40"><LeadsEngineWorkflowBg /></div>
            }

            <div className="max-w-7xl mx-auto px-4 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
                    {/* Left: Content */}
                    <div className="flex flex-col items-center text-center lg:items-center lg:text-center w-full">
                        <h2 className={H2_STYLE + " mb-4"}>
                            <EditableText
                                value={title}
                                onChange={(value) => onUpdate?.('title', value)}
                                isEditing={isEditing}
                                tag="span"
                            />
                        </h2>
                        <div className={BODY_STYLE + " mb-8"}>
                            <EditableText
                                value={subtitle}
                                onChange={(value) => onUpdate?.('subtitle', value)}
                                isEditing={isEditing}
                                tag="p"
                            />
                        </div>

                        <div className="space-y-8 w-full text-left">
                            {items?.slice(0, 2).map((block: { itemTitle?: string; itemIcon?: string; itemItems?: string[] }, idx: number) => (
                                <div key={idx}>
                                    <h4 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                                        {block.itemIcon === 'users' ? <Users size={20} className="text-blue-500" /> : <CheckCircle size={20} className="text-blue-500" />}
                                        <EditableText
                                            value={block.itemTitle || ''}
                                            onChange={(val) => {
                                                const newItems = [...(items || [])];
                                                newItems[idx] = { ...newItems[idx], itemTitle: val };
                                                onUpdate?.('items', newItems);
                                            }}
                                            isEditing={isEditing}
                                            tag="span"
                                        />
                                    </h4>
                                    <ul className="space-y-3">
                                        {block.itemItems?.map((li: string | { text: string }, i: number) => (
                                            <li key={i} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-400">
                                                <div className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-600 mt-2 shrink-0"></div>
                                                <span>
                                                    <EditableText
                                                        value={(typeof li === 'object' && li !== null && 'text' in li) ? (li as any).text : (li || '')}
                                                        onChange={(val) => {
                                                            const newItems = [...(items || [])];
                                                            const newPoints = [...(newItems[idx].itemItems || [])];
                                                            newPoints[i] = val;
                                                            newItems[idx] = { ...newItems[idx], itemItems: newPoints };
                                                            onUpdate?.('items', newItems);
                                                        }}
                                                        isEditing={isEditing}
                                                        tag="span"
                                                    />
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>

                        <div className="mt-10 flex flex-wrap justify-center gap-4 w-full">
                            <button onClick={onContactClick} className={BTN_PRIMARY}>Contact</button>
                            <a href={ROUTES.WHATSAPP} target="_blank" rel="noreferrer" className={BTN_SECONDARY}><MessageCircle size={18} /> WhatsApp</a>
                        </div>
                    </div>

                    {/* Right: Deliverables/Cards */}
                    <div className="space-y-6">
                        {items?.slice(2).map((card: { itemTitle?: string; itemItems?: string[]; itemSubtitle?: string }, idxShift: number) => {
                            const idx = idxShift + 2; // Adjust index because we sliced first 2
                            return (
                                <div key={idx} className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
                                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                        <ShivAstraLogo mode="monochrome" className="w-16 h-16" />
                                    </div>
                                    <h4 className="font-bold text-slate-900 dark:text-white mb-3 text-lg">
                                        <EditableText
                                            value={card.itemTitle || ''}
                                            onChange={(val) => {
                                                const newItems = [...(items || [])];
                                                newItems[idx] = { ...newItems[idx], itemTitle: val };
                                                onUpdate?.('items', newItems);
                                            }}
                                            isEditing={isEditing}
                                            tag="span"
                                        />
                                    </h4>
                                    <ul className="space-y-2 relative z-10">
                                        {card.itemItems?.map((li: string | { text: string }, i: number) => (
                                            <li key={i} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-400">
                                                <CheckCircle size={14} className="text-green-500 mt-1 shrink-0" />
                                                <span>
                                                    <EditableText
                                                        value={(typeof li === 'object' && li !== null && 'text' in li) ? (li as any).text : (li || '')}
                                                        onChange={(val) => {
                                                            const newItems = [...(items || [])];
                                                            const newPoints = [...(newItems[idx].itemItems || [])];
                                                            newPoints[i] = val;
                                                            newItems[idx] = { ...newItems[idx], itemItems: newPoints };
                                                            onUpdate?.('items', newItems);
                                                        }}
                                                        isEditing={isEditing}
                                                        tag="span"
                                                    />
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                    {card.itemSubtitle && <p className="text-sm text-slate-500 mt-4 italic relative z-10">
                                        <EditableText
                                            value={card.itemSubtitle}
                                            onChange={(val) => {
                                                const newItems = [...(items || [])];
                                                newItems[idx] = { ...newItems[idx], itemSubtitle: val };
                                                onUpdate?.('items', newItems);
                                            }}
                                            isEditing={isEditing}
                                            tag="span"
                                        />
                                    </p>}
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </section>
    )
}

