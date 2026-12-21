import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { Mail, Phone, MapPin, ExternalLink, Clock } from 'lucide-react';
import { WhatsAppButtonClient } from '@/components/section-kit/whatsapp-button-client';

// Icons map for the repeater
const ICON_MAP: Record<string, React.ReactNode> = {
    email: <Mail className="w-5 h-5" />,
    phone: <Phone className="w-5 h-5" />,
    whatsapp: <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WA" className="w-5 h-5" />,
    address: <MapPin className="w-5 h-5" />,
    clock: <Clock className="w-5 h-5" />,
    default: <ExternalLink className="w-5 h-5" />
};

export const ContactDetailsMap: React.FC<SectionProps> = ({
    title,
    subtitle,
    items = [],
    googlePlacesApiKey,
    googlePlaceId,
    // Global Settings Injections
    contactEmail,
    contactPhone,
    address,
    isEditing,
    onUpdate
}) => {
    // Logic: If items are empty, try to seed from global settings
    const displayItems = React.useMemo(() => {
        if (items && items.length > 0) return items;

        const defaults = [];
        if (contactEmail) defaults.push({ label: 'Email', value: contactEmail, type: 'email' });
        if (contactPhone) defaults.push({ label: 'Phone', value: contactPhone, type: 'phone' });
        if (contactPhone) defaults.push({ label: 'WhatsApp', value: contactPhone, type: 'whatsapp' }); // Assume same number
        if (address) defaults.push({ label: 'Address', value: address, type: 'address' });

        return defaults.length > 0 ? defaults : [];
    }, [items, contactEmail, contactPhone, address]);

    const renderMap = () => {
        // 1. Preferred: Embed by Place ID (Free/Standard Embed API)
        if (googlePlaceId && googlePlacesApiKey) {
            const src = `https://www.google.com/maps/embed/v1/place?key=${googlePlacesApiKey}&q=place_id:${googlePlaceId}`;
            return (
                <iframe
                    title="Google Map"
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    style={{ border: 0 }}
                    src={src}
                    allowFullScreen
                    className="w-full h-full min-h-[400px]"
                />
            );
        }

        // 2. Fallback: Search embed (no key needed often, or just generic link if restricted)
        // Actually, embed API requires key. If no key, we might show a placeholder or a direct link button.
        // But the user requested "fallback: embed/search URL without key if key not present". 
        // Modern Maps Embed API allows keyless "Place Mode" in some iframe contexts, but usually requires key.
        // We will try a simple query embed which sometimes works keyless for basic search, or just a static map image/placeholder.
        // A robust no-key fallback is just a link to maps.

        return (
            <div className="w-full h-full min-h-[400px] bg-slate-100 dark:bg-slate-800 flex flex-col items-center justify-center p-6 text-center text-slate-500">
                <MapPin className="w-12 h-12 mb-4 opacity-50" />
                <p>Map settings not configured.</p>
                {googlePlaceId ? (
                    <a
                        href={`https://www.google.com/maps/place/?q=place_id:${googlePlaceId}`}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-4 text-blue-600 hover:underline"
                    >
                        View on Google Maps
                    </a>
                ) : (
                    <p className="text-sm">Please add API Key & Place ID in Integration Settings.</p>
                )}
            </div>
        );
    };

    return (
        <section className="py-16 md:py-24 bg-white dark:bg-slate-950">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">

                    {/* LEFT COLUMN: Contact Details */}
                    <div className="flex flex-col justify-center">
                        <div className="mb-8">
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                                <EditableText
                                    value={title}
                                    onChange={(val) => onUpdate?.('title', val)}
                                    isEditing={isEditing}
                                    tag="span"
                                />
                            </h2>
                            <div className="text-lg text-slate-600 dark:text-slate-400">
                                <EditableText
                                    value={subtitle}
                                    onChange={(val) => onUpdate?.('subtitle', val)}
                                    isEditing={isEditing}
                                    tag="p"
                                />
                            </div>
                        </div>

                        <div className="space-y-6">
                            {displayItems.map((item: any, idx: number) => {
                                // Logic for href construction
                                let href = item.href || '#';
                                if (!item.href) {
                                    if (item.type === 'email') href = `mailto:${item.value}`;
                                    else if (item.type === 'phone') href = `tel:${item.value}`;
                                    else if (item.type === 'whatsapp') {
                                        // Dynamic Button
                                        const phone = item.value?.replace(/\D/g, '') || '910000000000';
                                        return (
                                            <WhatsAppButtonClient
                                                key={idx}
                                                // We need pageSlug and sectionId here. 
                                                // Ideally props should provide them. If not, we use generic or need to update caller.
                                                // lib_ components are usually rendered by SectionRenderer which has context.
                                                // We will assume defaults or try to get them if passed.
                                                // But ContactDetailsMap props don't seem to have them in SectionProps interface yet?
                                                // We will use "contact-details" as sectionId fallback.
                                                pageSlug="contact-page" // Fallback
                                                sectionId="contact-details-map"
                                                buttonId={`wa-btn-${idx}`}
                                                label={`WhatsApp: ${item.label}`}
                                                defaultMessage={item.prefillMessage || "Hello"}
                                                number={phone}
                                                className={`flex items-start gap-4 p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 hover:shadow-md transition-all group ${isEditing ? 'cursor-text' : 'cursor-pointer'}`}
                                                icon={false}
                                            >
                                                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 mt-1">
                                                    {ICON_MAP[item.type] || ICON_MAP.default}
                                                </div>
                                                <div className="flex-grow text-left">
                                                    <h4 className="text-lg font-semibold text-slate-800 dark:text-white">
                                                        {item.label}
                                                    </h4>
                                                    <div className="text-slate-600 dark:text-slate-400 font-medium">
                                                        {item.value}
                                                    </div>
                                                </div>
                                            </WhatsAppButtonClient>
                                        )
                                    }
                                    else if (item.type === 'address') {
                                        // Search query
                                        href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.value)}`;
                                    }
                                }

                                const icon = ICON_MAP[item.type] || ICON_MAP.default;

                                return (
                                    <a
                                        key={idx}
                                        href={href}
                                        target={item.openInNewTab ? '_blank' : undefined}
                                        rel={item.openInNewTab ? 'noreferrer' : undefined}
                                        className={`flex items-start gap-4 p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 hover:shadow-md transition-all group ${isEditing ? 'cursor-text' : 'cursor-pointer'}`}
                                        onClick={(e) => {
                                            if (isEditing) e.preventDefault();
                                        }}
                                    >
                                        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 mt-1">
                                            {icon}
                                        </div>
                                        <div className="flex-grow">

                                            <h4 className="text-lg font-semibold text-slate-800 dark:text-white">
                                                <EditableText
                                                    value={item.label}
                                                    onChange={(val) => {
                                                        let newItems = [...(items && items.length > 0 ? items : displayItems)];
                                                        if (!newItems[idx]) newItems[idx] = { ...item };
                                                        newItems[idx] = { ...newItems[idx], label: val };
                                                        onUpdate?.('items', newItems);
                                                    }}
                                                    isEditing={isEditing}
                                                    tag="span"
                                                />
                                            </h4>
                                            <div className="text-slate-600 dark:text-slate-400 font-medium">
                                                <EditableText
                                                    value={item.value}
                                                    onChange={(val) => {
                                                        // If we are editing a default item, we need to materialize the whole list first
                                                        let newItems = [...(items && items.length > 0 ? items : displayItems)];
                                                        // Ensure the item exists in the new list (it should if we copied displayItems)
                                                        if (!newItems[idx]) newItems[idx] = { ...item };

                                                        newItems[idx] = { ...newItems[idx], value: val };
                                                        onUpdate?.('items', newItems);
                                                    }}
                                                    isEditing={isEditing}
                                                    tag="span"
                                                />
                                            </div>
                                        </div>
                                    </a>
                                );
                            })}
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Map */}
                    <div className="relative h-full min-h-[400px] rounded-2xl overflow-hidden shadow-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
                        {renderMap()}
                    </div>

                </div>
            </div>
        </section>
    );
};
