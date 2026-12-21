
import React from 'react';
import { ROUTES } from '@/lib/routes';
import {
    ProcessWorkflowBg
} from './workflow-overlay';
import {
    Phone, MessageCircle, Star, User
} from 'lucide-react';
import Link from 'next/link';
import {
    SectionProps, H1_STYLE, H2_STYLE, BODY_STYLE,
    BTN_PRIMARY, BTN_SECONDARY, SECTION_SPACING, BADGE_STYLE
} from './shared-types';
import { EditableText } from '@/components/section-kit/editable-text';
import { EditableImage } from '@/components/section-kit/editable-image';

/* -------------------------------------------------------------------------- */
/*                                SECTIONS                                    */
/* -------------------------------------------------------------------------- */

// 1. About Hero
export const AboutHeroSection: React.FC<SectionProps> = ({
    title, subtitle, badgeText, ctaPrimaryLabel, ctaSecondaryLabel, onContactClick, ctaSecondaryLink, isEditing, onUpdate
}) => {
    return (
        <section className={`relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden z-10 bg-slate-50 dark:bg-slate-950`}>
            <ProcessWorkflowBg />
            <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
                {badgeText && (
                    <div className={`mb-8 ${BADGE_STYLE} border-[var(--matte-blue)]/20 bg-[var(--matte-blue)]/10 text-[var(--matte-blue)] dark:bg-indigo-900/20 dark:text-indigo-300 dark:border-indigo-900/30`}>
                        <EditableText
                            value={badgeText}
                            onChange={(val) => onUpdate?.('badgeText', val)}
                            isEditing={isEditing}
                            tag="span"
                        />
                    </div>
                )}
                <h1 className={H1_STYLE + " mb-6"}>
                    <EditableText
                        value={title || ''}
                        onChange={(val) => onUpdate?.('title', val)}
                        isEditing={isEditing}
                        tag="span"
                    />
                </h1>
                <div className={BODY_STYLE + " max-w-2xl mx-auto mb-10"}>
                    <EditableText
                        value={subtitle || ''}
                        onChange={(val) => onUpdate?.('subtitle', val)}
                        isEditing={isEditing}
                        tag="p"
                    />
                </div>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <button onClick={onContactClick} className={BTN_PRIMARY}>
                        <Phone size={18} />
                        <EditableText
                            value={ctaPrimaryLabel || 'Contact'}
                            onChange={(val) => onUpdate?.('ctaPrimaryLabel', val)}
                            isEditing={isEditing}
                            tag="span"
                            className="inline"
                        />
                    </button>
                    <a href={ctaSecondaryLink || ROUTES.WHATSAPP} target="_blank" rel="noreferrer noopener" className={BTN_SECONDARY}>
                        <MessageCircle size={18} />
                        <EditableText
                            value={ctaSecondaryLabel || 'WhatsApp'}
                            onChange={(val) => onUpdate?.('ctaSecondaryLabel', val)}
                            isEditing={isEditing}
                            tag="span"
                            className="inline"
                        />
                    </a>
                </div>
            </div>
        </section>
    );
};

// 2. Mission Section
export const MissionSection: React.FC<SectionProps> = ({ title, subtitle, items, isEditing, onUpdate }) => {
    return (
        <section className={`${SECTION_SPACING} relative z-10 bg-white dark:bg-slate-950`}>
            <div className="max-w-3xl mx-auto px-4 text-center">
                <h2 className={H2_STYLE + " mb-6"}>
                    <EditableText
                        value={title || ''}
                        onChange={(val) => onUpdate?.('title', val)}
                        isEditing={isEditing}
                        tag="span"
                    />
                </h2>
                <div className={BODY_STYLE + " mb-10"}>
                    <EditableText
                        value={subtitle || ''}
                        onChange={(val) => onUpdate?.('subtitle', val)}
                        isEditing={isEditing}
                        tag="p"
                    />
                </div>
                <div className="grid sm:grid-cols-3 gap-6">
                    {items?.map((item, i) => (
                        <div key={i} className="p-6 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
                            <div className="w-10 h-10 mx-auto bg-[var(--matte-blue)]/10 dark:bg-blue-900/30 text-[var(--matte-blue)] rounded-full flex items-center justify-center mb-4">
                                <Star size={20} />
                            </div>
                            <h4 className="font-bold text-slate-900 dark:text-white mb-2">
                                <EditableText
                                    value={item.itemTitle || ''}
                                    onChange={(val) => {
                                        const newItems = [...(items || [])];
                                        newItems[i] = { ...newItems[i], itemTitle: val };
                                        onUpdate?.('items', newItems);
                                    }}
                                    isEditing={isEditing}
                                    tag="span"
                                />
                            </h4>
                            <div className="text-xs text-slate-500 dark:text-slate-400">
                                <EditableText
                                    value={item.itemSubtitle || ''}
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
            </div>
        </section>
    )
}

// 3. Founder Section
export const FounderSection: React.FC<SectionProps> = ({ title, items, isEditing, onUpdate }) => {
    const founder = items?.[0];

    // Helper to update the founder item within the items array
    const updateFounder = (key: string, value: any) => {
        const newItems = [...(items || [])];
        newItems[0] = { ...newItems[0], [key]: value };
        onUpdate?.('items', newItems);
    };

    // Robust Image Binding: Prioritize Uploaded Image (itemImage) over Manual URL (imageUrl)
    // This fixes the issue where a leftover 'Manual Override' masks a new upload.
    const founderImageSrc = founder?.itemImage || founder?.imageUrl || founder?.image || "/placeholders/founder-placeholder.png";

    return (
        <section className={`${SECTION_SPACING} relative z-10 bg-slate-50 dark:bg-slate-900/50`}>
            <div className="max-w-6xl mx-auto px-4">
                <h2 className={H2_STYLE + " mb-12 text-center"}>
                    <EditableText
                        value={title || ''}
                        onChange={(val) => onUpdate?.('title', val)}
                        isEditing={isEditing}
                        tag="span"
                    />
                </h2>
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="relative aspect-square md:aspect-[4/5] bg-slate-200 dark:bg-slate-800 rounded-2xl overflow-hidden flex items-center justify-center group">
                        {founderImageSrc ? (
                            <EditableImage
                                src={founderImageSrc}
                                alt={founder?.itemTitle || "Founder"}
                                className="w-full h-full object-cover"
                                isEditing={isEditing}
                                onUpdate={(newSrc) => updateFounder('itemImage', newSrc)}
                            />
                        ) : (
                            <div
                                className="text-slate-400 font-bold uppercase tracking-widest flex flex-col items-center gap-4 cursor-pointer"
                                onClick={() => {
                                    if (isEditing) {
                                        const newUrl = prompt("Enter image URL:");
                                        if (newUrl) updateFounder('itemImage', newUrl);
                                    }
                                }}
                            >
                                <User size={64} />
                                <span>{isEditing ? "Click to Add Photo" : "Founder Photo"}</span>
                            </div>
                        )}
                    </div>
                    <div>
                        <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                            <EditableText
                                value={founder?.itemTitle || ''}
                                onChange={(val) => updateFounder('itemTitle', val)}
                                isEditing={isEditing}
                                tag="span"
                            />
                        </h3>
                        <p className="text-[var(--matte-blue)] dark:text-blue-400 font-medium mb-6">Founder, ShivAstra System</p>
                        <div className={BODY_STYLE + " mb-8"}>
                            <EditableText
                                value={founder?.itemSubtitle || ''}
                                onChange={(val) => updateFounder('itemSubtitle', val)}
                                isEditing={isEditing}
                                tag="p"
                            />
                        </div>

                        <h4 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">How we think</h4>
                        <ul className="space-y-4">
                            {founder?.itemItems?.map((point: any, i: number) => (
                                <li key={i} className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
                                    <div className="w-1.5 h-1.5 rounded-full bg-[var(--matte-blue)] mt-2.5 shrink-0"></div>
                                    <div className="flex-1">
                                        <EditableText
                                            value={point?.text || point}
                                            onChange={(val) => {
                                                const newPoints: any[] = [...(founder.itemItems || [])];
                                                newPoints[i] = { text: val };
                                                updateFounder('itemItems', newPoints);
                                            }}
                                            isEditing={isEditing}
                                            tag="span"
                                        />
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
                {founder?.linkHref && (
                    <div className="text-center mt-8">
                        <Link href={founder.linkHref} className={BTN_PRIMARY} prefetch={false}>
                            Connect with Founder
                        </Link>
                    </div>
                )}
            </div>
        </section>
    )
}

// 4. Team Section
export const TeamSection: React.FC<SectionProps> = ({ title, items, isEditing, onUpdate }) => {
    return (
        <section className={`${SECTION_SPACING} relative z-10`}>
            <div className="max-w-7xl mx-auto px-4">
                <h2 className={H2_STYLE + " mb-12 text-center"}>
                    <EditableText
                        value={title || ''}
                        onChange={(val) => onUpdate?.('title', val)}
                        isEditing={isEditing}
                        tag="span"
                    />
                </h2>
                <div className="grid md:grid-cols-3 gap-8">
                    {items?.map((member, i) => {
                        // Robust Image Binding: Prioritize Uploaded Image (itemImage) over Manual URL (imageUrl)
                        const memberImageSrc = member.itemImage || member.imageUrl || member.image || "/placeholders/team-placeholder.png";

                        return (
                            <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all group">
                                <div className="aspect-square bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-300 dark:text-slate-600 group-hover:bg-slate-200 dark:group-hover:bg-slate-700 transition-colors relative">
                                    {memberImageSrc ? (
                                        <EditableImage
                                            src={memberImageSrc}
                                            alt={member.itemTitle || "Team Member"}
                                            className="w-full h-full object-cover"
                                            isEditing={isEditing}
                                            onUpdate={(newSrc) => {
                                                const newItems = [...(items || [])];
                                                newItems[i] = { ...newItems[i], itemImage: newSrc };
                                                onUpdate?.('items', newItems);
                                            }}
                                        />
                                    ) : (
                                        <div
                                            className="flex flex-col items-center justify-center h-full w-full cursor-pointer"
                                            onClick={() => {
                                                if (isEditing) {
                                                    const newSrc = prompt("Enter image URL:");
                                                    if (newSrc) {
                                                        const newItems = [...(items || [])];
                                                        newItems[i] = { ...newItems[i], itemImage: newSrc };
                                                        onUpdate?.('items', newItems);
                                                    }
                                                }
                                            }}
                                        >
                                            <User size={48} />
                                            {isEditing && <span className="text-xs text-[var(--matte-blue)] mt-2 font-bold">Add Image</span>}
                                        </div>
                                    )}
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
                                        <EditableText
                                            value={member.itemTitle || ''}
                                            onChange={(val) => {
                                                const newItems = [...(items || [])];
                                                newItems[i] = { ...newItems[i], itemTitle: val };
                                                onUpdate?.('items', newItems);
                                            }}
                                            isEditing={isEditing}
                                            tag="span"
                                        />
                                    </h3>
                                    <div className="text-sm text-[var(--matte-blue)] dark:text-blue-400 font-medium mb-3">
                                        <EditableText
                                            value={member.itemMeta || ''}
                                            onChange={(val) => {
                                                const newItems = [...(items || [])];
                                                newItems[i] = { ...newItems[i], itemMeta: val };
                                                onUpdate?.('items', newItems);
                                            }}
                                            isEditing={isEditing}
                                            tag="p"
                                        />
                                    </div>
                                    <div className="text-sm text-slate-500 dark:text-slate-400">
                                        <EditableText
                                            value={member.itemSubtitle || ''}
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
                                {member.linkHref && !isEditing && (
                                    <Link href={member.linkHref} className="absolute inset-0 z-10" prefetch={false}>
                                        <span className="sr-only">View {member.itemTitle}</span>
                                    </Link>
                                )}
                            </div>
                        )
                    })}
                </div>
            </div>
        </section >
    )
}
