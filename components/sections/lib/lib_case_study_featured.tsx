import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { getWhatsAppLink, WHATSAPP_MESSAGES } from '@/lib/whatsapp';
import { Youtube, Instagram, Linkedin, CheckCircle, ShieldCheck, MessageCircle, Globe, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { EditableText } from '@/components/section-kit/editable-text';
import Link from 'next/link';

const H2_STYLE = "text-3xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 leading-tight";
const SECTION_SPACING = "py-24";

// Helper to safely get image source string from potential object or string
const getImageSrc = (img: string | { src: string } | null | undefined): string | null => {
    if (!img) return null;
    const url = typeof img === 'string' ? img : (img.src || null);
    if (!url) return null;

    // Fix builder prefixing issue for external URLs
    if (url.startsWith('/uploads/http')) {
        return url.replace('/uploads/', '');
    }
    return url;
};

interface CaseStudyItem {
    isSynthetic?: boolean;
    title?: string;
    videoPreviewUrl?: string | { src: string };
    videoEmbedUrl?: string;
    thumbnailImage?: string | { src: string };
    thumbnails?: any[]; // Repeater items often tricky, keeping any[] for sub-items for now or specific
    clientName?: string;
    clientNiche?: string;
    clientAvatar?: string | { src: string };
    socialWebsite?: string;
    socialYoutube?: string;
    socialInsta?: string;
    socialLinkedin?: string;
    deliverables?: any[];
    workflowHighlights?: any[];
    ctaLabel?: string;
    ctaUrl?: string;
    showWhatsappIcon?: boolean;
    [key: string]: any;
}

export const FeaturedCaseStudy: React.FC<SectionProps> = ({
    title,
    // Updated Props - Support BOTH new and old keys for robustness
    thumbnailImage, videoPreviewUrl,
    clientName, clientNiche, clientAvatar,
    socialWebsite, socialYoutube, socialInsta, socialLinkedin,
    deliverables, workflowHighlights,
    ctaLabel, ctaUrl, showWhatsappIcon,
    onContactClick,
    items, // Support for legacy/grid-like data structure
    ...props // Catch-all for other props
}) => {
    // --- DATA NORMALIZATION ---
    // If we have 'items' array, iterate. If not, treat top-level props as single item.
    let studies: CaseStudyItem[] = [];
    if (items && Array.isArray(items) && items.length > 0) {
        studies = items;
    } else {
        // Fallback: Create a synthetic item from top-level props
        studies = [{
            isSynthetic: true, // Marker to indicate this came from top-level props
            ...props,
            title, thumbnailImage, videoPreviewUrl,
            clientName, clientNiche, clientAvatar,
            socialWebsite, socialYoutube, socialInsta, socialLinkedin,
            deliverables, workflowHighlights,
            ctaLabel, ctaUrl, showWhatsappIcon
        }];
    }


    const { isEditing, onUpdate } = props as any;

    return (
        <section className={`${SECTION_SPACING} relative z-10 flex flex-col gap-24`}>
            {studies.map((study, index) => (
                <SingleCaseStudy
                    key={index}
                    item={study}
                    index={index}
                    isEditing={isEditing}
                    // If we are editing a specific item in the array
                    onUpdate={(field: string, val: any) => {
                        if (!onUpdate) return;

                        // If we are working with the synthetic single item (legacy mode), just update top level
                        if (study.isSynthetic) {
                            onUpdate(field, val);
                            return;
                        }

                        // If we are working with real items array, we need to update the item at index
                        const newItems = [...studies];
                        newItems[index] = { ...newItems[index], [field]: val };
                        onUpdate('items', newItems);
                    }}
                    onContactClick={onContactClick}
                    allProps={props} // Pass top level props for global fallbacks if needed
                />
            ))}
        </section>
    );
};

// --- SUB-COMPONENT FOR SINGLE STUDY ---
const SingleCaseStudy = ({
    item,
    // index, // Unused
    isEditing,
    onUpdate,
    onContactClick
}: {
    item: CaseStudyItem;
    index: number;
    isEditing: boolean;
    onUpdate: (field: string, val: any) => void;
    onContactClick: ((e: React.MouseEvent) => void) | undefined;
    allProps: any;
}) => {
    // Helper to resolve value (Priority: Item -> Top Level (if synthetic/fallback))
    const resolve = (key: string, ...aliases: string[]) => {
        if (item[key]) return item[key];
        for (const alias of aliases) {
            if (item[alias]) return item[alias];
        }
        return null;
    };

    const effectiveTitle = resolve('title', 'itemTitle', 'headline');
    const effectiveClientName = resolve('clientName', 'client', 'subtitle', 'itemSubtitle');
    const effectiveClientNiche = resolve('clientNiche', 'role', 'niche');

    // Images
    const videoEmbedUrl = resolve('videoEmbedUrl'); // New resolution
    const previewRaw = resolve('videoPreviewUrl');
    const thumbRaw = resolve('thumbnailImage');
    const imageLegacy = resolve('image', 'itemImage', 'thumbnailUrl');
    const effectiveImage = getImageSrc(previewRaw || thumbRaw || imageLegacy);

    // Thumbnails Repeater
    const thumbnails = item.thumbnails || [];

    const avatarRaw = resolve('clientAvatar');
    const clientImage = resolve('avatar', 'clientImage', 'userImage');
    const effectiveAvatar = getImageSrc(avatarRaw || clientImage);

    // Lists
    const rawDeliverables = resolve('deliverables', 'items', 'itemItems');
    const deliverableList = Array.isArray(rawDeliverables) ? rawDeliverables : [];

    const rawHighlights = resolve('workflowHighlights', 'highlights');
    const highlightList = Array.isArray(rawHighlights) ? rawHighlights : [];

    // Defaults
    const effectiveCtaLabel = resolve('ctaLabel', 'ctaText', 'buttonText') || "Want this setup?";
    const effectiveCtaUrl = resolve('ctaUrl', 'link', 'href', 'itemLink', 'linkHref');
    const effectiveShowWhatsapp = resolve('showWhatsappIcon') !== false;

    // Socials
    const socialWebsite = resolve('socialWebsite');
    const socialYoutube = resolve('socialYoutube');
    const socialInsta = resolve('socialInsta');
    const socialLinkedin = resolve('socialLinkedin');

    const handleCtaClick = (e: React.MouseEvent) => {
        if (!effectiveCtaUrl && onContactClick) {
            onContactClick(e);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 w-full">
            <div className="mb-12">
                <h2 className={H2_STYLE}>
                    <EditableText
                        value={effectiveTitle}
                        onChange={(value) => onUpdate('title', value)}
                        isEditing={isEditing}
                        tag="span"
                    />
                </h2>
            </div>
            <div className="grid lg:grid-cols-2 gap-12 items-start">
                {/* Left: Client Card */}
                <div className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow order-2 lg:order-1">
                    <div className="flex items-start justify-between mb-8">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 bg-slate-200 dark:bg-slate-800 rounded-full flex items-center justify-center text-2xl overflow-hidden relative">
                                {effectiveAvatar ? (
                                    <Image src={effectiveAvatar} alt={effectiveClientName || 'Client'} fill className="object-cover" />
                                ) : (
                                    "👤"
                                )}
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                                    <EditableText
                                        value={effectiveClientName || 'Client Name'}
                                        onChange={(value) => onUpdate('clientName', value)}
                                        isEditing={isEditing}
                                        tag="span"
                                    />
                                </h3>
                                <div className="text-slate-500 text-sm">
                                    <EditableText
                                        value={effectiveClientNiche || 'Niche'}
                                        onChange={(value) => onUpdate('clientNiche', value)}
                                        isEditing={isEditing}
                                        tag="span"
                                    />
                                </div>
                            </div>
                            <div className="flex gap-2">
                                {socialWebsite && (
                                    <a href={socialWebsite} target="_blank" rel="noreferrer" className="p-2 bg-slate-50 text-slate-600 rounded-full hover:bg-slate-100 transition-colors" aria-label="Website"><Globe size={20} /></a>
                                )}
                                {socialYoutube && (
                                    <a href={socialYoutube} target="_blank" rel="noreferrer" className="p-2 bg-red-50 text-red-600 rounded-full hover:bg-red-100 transition-colors" aria-label="YouTube Channel"><Youtube size={20} /></a>
                                )}
                                {socialInsta && (
                                    <a href={socialInsta} target="_blank" rel="noreferrer" className="p-2 bg-pink-50 text-pink-600 rounded-full hover:bg-pink-100 transition-colors" aria-label="Instagram Profile"><Instagram size={20} /></a>
                                )}
                                {socialLinkedin && (
                                    <a href={socialLinkedin} target="_blank" rel="noreferrer" className="p-2 bg-blue-50 text-blue-600 rounded-full hover:bg-blue-100 transition-colors" aria-label="LinkedIn Profile"><Linkedin size={20} /></a>
                                )}
                            </div>
                        </div>

                        <div className="space-y-8">
                            <div>
                                {(deliverableList.length > 0 || isEditing) && (
                                    <h4 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">What we delivered</h4>
                                )}
                                <ul className="space-y-3">
                                    {deliverableList.map((item: string | { text: string }, i: number) => (
                                        <li key={i} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
                                            <CheckCircle size={16} className="text-green-500 shrink-0 mt-0.5" />
                                            <EditableText
                                                value={typeof item === 'string' ? item : item.text}
                                                onChange={(val) => {
                                                    const newItems = [...deliverableList];
                                                    if (typeof newItems[i] === 'object') {
                                                        newItems[i] = { ...newItems[i], text: val };
                                                    } else {
                                                        newItems[i] = { text: val };
                                                    }
                                                    onUpdate('deliverables', newItems);
                                                }}
                                                isEditing={isEditing}
                                                tag="span"
                                            />
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                {(highlightList.length > 0 || isEditing) && (
                                    <h4 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Workflow Highlights</h4>
                                )}
                                <ul className="space-y-3">
                                    {highlightList.map((item: string | { text: string }, i: number) => (
                                        <li key={i} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
                                            <ShieldCheck size={16} className="text-blue-500 shrink-0 mt-0.5" />
                                            <EditableText
                                                value={typeof item === 'string' ? item : item.text}
                                                onChange={(val) => {
                                                    const newItems = [...highlightList];
                                                    if (typeof newItems[i] === 'object') {
                                                        newItems[i] = { ...newItems[i], text: val };
                                                    } else {
                                                        newItems[i] = { text: val };
                                                    }
                                                    onUpdate('workflowHighlights', newItems);
                                                }}
                                                isEditing={isEditing}
                                                tag="span"
                                            />
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row gap-4">
                            {effectiveCtaUrl ? (
                                <Link
                                    href={effectiveCtaUrl}
                                    target={effectiveCtaUrl.startsWith('http') ? '_blank' : undefined}
                                    className="flex-1 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-xl hover:opacity-90 transition-opacity flex justify-center text-center items-center"
                                >
                                    <EditableText
                                        value={effectiveCtaLabel}
                                        onChange={(val) => onUpdate('ctaLabel', val)}
                                        isEditing={isEditing}
                                        tag="span"
                                    />
                                </Link>
                            ) : (
                                <button onClick={handleCtaClick} aria-label={effectiveCtaLabel || "Contact Us"} className="flex-1 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-xl hover:opacity-90 transition-opacity">
                                    <EditableText
                                        value={effectiveCtaLabel}
                                        onChange={(val) => onUpdate('ctaLabel', val)}
                                        isEditing={isEditing}
                                        tag="span"
                                    />
                                </button>
                            )}

                            {(effectiveShowWhatsapp) && (
                                <a href={getWhatsAppLink(WHATSAPP_MESSAGES.CASE_STUDY_INTEREST)} target="_blank" rel="noreferrer" className="px-4 py-3 bg-green-50 text-green-600 font-bold rounded-xl flex items-center justify-center" aria-label="Contact on WhatsApp">
                                    <MessageCircle size={20} />
                                </a>
                            )}
                        </div>
                    </div >

                    {/* Right: Images / Thumbnails */}
                    < div className="flex flex-col gap-4 order-1 lg:order-2" >
                        {/* Main Preview - Prioritize Video Embed URL, then CTA URL */}
                        {
                            (videoEmbedUrl || effectiveCtaUrl) ? (
                                <Link
                                    href={videoEmbedUrl || effectiveCtaUrl}
                                    target={(videoEmbedUrl || effectiveCtaUrl).startsWith('http') ? '_blank' : undefined}
                                    className="aspect-video bg-slate-900 rounded-2xl flex items-center justify-center relative overflow-hidden shadow-2xl group cursor-pointer"
                                >
                                    {effectiveImage ? (
                                        <Image src={effectiveImage} alt="Case Study" fill className="object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                                    ) : (
                                        <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-950 flex items-center justify-center text-slate-500">No Image</div>
                                    )}
                                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                        <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                                            <ArrowRight size={40} className="text-white opacity-90" />
                                        </div>
                                    </div>
                                </Link>
                            ) : (
                                <div className="aspect-video bg-slate-900 rounded-2xl flex items-center justify-center relative overflow-hidden shadow-2xl group">
                                    {effectiveImage ? (
                                        <Image src={effectiveImage} alt="Video Preview" fill className="object-cover opacity-60 group-hover:opacity-40 transition-opacity" />
                                    ) : (
                                        <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-950"></div>
                                    )}
                                </div>
                            )
                        }

                        {/* Thumbnails Repeater */}
                        {/* Thumbnails Repeater */}
                        {
                            thumbnails.length > 0 && (
                                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                                    {thumbnails.map((thumb: { image: string | { src: string }, videoUrl?: string, redirectUrl?: string }, tIndex: number) => {
                                        const thumbSrc = getImageSrc(thumb.image);
                                        if (!thumbSrc) return null;

                                        const Content = (
                                            <Image
                                                src={thumbSrc}
                                                alt="Thumbnail"
                                                fill
                                                className="object-cover hover:scale-105 transition-transform"
                                            />
                                        );

                                        return (
                                            <div key={tIndex} className="aspect-video bg-slate-100 dark:bg-slate-800 rounded-xl overflow-hidden relative shadow-md group">
                                                {(thumb.redirectUrl || thumb.videoUrl) ? (
                                                    <a
                                                        href={thumb.redirectUrl || thumb.videoUrl}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="absolute inset-0 block cursor-pointer"
                                                    >
                                                        {Content}
                                                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
                                                            <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white">
                                                                <ArrowRight size={16} />
                                                            </div>
                                                        </div>
                                                    </a>
                                                ) : (
                                                    Content
                                                )}
                                            </div>
                                        )
                                    })}
                                </div>
                            )
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}

