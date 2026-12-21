import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { CheckCircle } from 'lucide-react';
import ShivAstraLogo from '@/components/ShivAstraLogo';
import { EditableText } from '@/components/section-kit/editable-text';
import Link from 'next/link';
import Image from 'next/image';

const H2_STYLE = "text-3xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 leading-tight";
const H3_STYLE = "text-xl font-semibold text-slate-900 dark:text-white";
const BODY_STYLE = "text-lg text-slate-600 dark:text-slate-400 leading-relaxed";
const SECTION_SPACING = "py-24";
const CARD_STYLE = "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 hover:-translate-y-1 transition-transform duration-200 shadow-sm hover:shadow-md";
const BTN_OUTLINE = "inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl font-bold transition-all cursor-pointer";

export const FeaturesGrid: React.FC<SectionProps> = ({ title, subtitle, items, id, isEditing, onUpdate }) => {
    return (
        <section id={id} className={`${SECTION_SPACING} relative z-10 overflow-hidden`}>
            {/* Branding Watermark for specific sections */}
            {id === 'home_2_03_what_you_get' && (
                <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none">
                    <ShivAstraLogo mode="monochrome" className="w-[600px] h-[600px]" />
                </div>
            )}

            {/* Dot Grid for Case Studies */}
            {id === 'case_studies' && (
                <div className="absolute inset-0 opacity-[0.1] bg-[radial-gradient(#94a3b8_1px,transparent_1px)] bg-[length:20px_20px]"></div>
            )}

            <div className="max-w-7xl mx-auto px-4 relative z-10">
                {title && (
                    <div className="text-center mb-16 max-w-3xl mx-auto">
                        <h2 className={H2_STYLE + " mb-4"}>
                            <EditableText
                                value={title}
                                onChange={(value) => onUpdate?.('title', value)}
                                isEditing={isEditing}
                                tag="span"
                            />
                        </h2>
                        <div className={BODY_STYLE}>
                            <EditableText
                                value={subtitle}
                                onChange={(value) => onUpdate?.('subtitle', value)}
                                isEditing={isEditing}
                                tag="p"
                            />
                        </div>
                    </div>
                )}
                <div className="grid md:grid-cols-3 gap-8">
                    {Array.isArray(items) && items.map((item: any, i: number) => {
                        if (!item) return null;
                        const linkHref = item.url || item.linkHref || item.itemLink || item.href;
                        const CardWrapper = linkHref ? Link : 'div';
                        const wrapperProps = linkHref ? { href: linkHref, className: 'contents', prefetch: false } : { className: 'contents' };

                        return (
                            <CardWrapper key={i} {...(wrapperProps as any)}>
                                <div className={`${CARD_STYLE} flex flex-col h-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm cursor-pointer group`}>
                                    {(() => {
                                        const imageSource = item.thumbnailImage || item.image || item.imageUrl || item.itemImage;

                                        if (imageSource) {
                                            const isValidSrc = imageSource.startsWith('/') || imageSource.startsWith('http');
                                            return (
                                                <div className="aspect-video bg-slate-100 dark:bg-slate-800 rounded-xl mb-6 relative overflow-hidden border border-slate-200 dark:border-slate-700">
                                                    <Image
                                                        src={(isValidSrc && !imageSource.toLowerCase().includes('hero-placeholder.svg')) ? imageSource : (
                                                            id === 'case_studies'
                                                                ? '/placeholders/case-study-placeholder.png'
                                                                : '/placeholders/hero-abstract.png'
                                                        )}
                                                        alt={item.altText || item.imageAlt || item.itemTitle || "Feature"}
                                                        fill
                                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                                    />
                                                </div>
                                            );
                                        }

                                        return (
                                            <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-6">
                                                <CheckCircle size={24} />
                                            </div>
                                        );
                                    })()}
                                    <h3 className={H3_STYLE + " mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors"}>
                                        <EditableText
                                            value={item.itemTitle}
                                            onChange={(val) => {
                                                const newItems = [...(items || [])];
                                                newItems[i] = { ...newItems[i], itemTitle: val };
                                                onUpdate?.('items', newItems);
                                            }}
                                            isEditing={isEditing}
                                            tag="span"
                                        />
                                    </h3>
                                    <div className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                                        <EditableText
                                            value={item.itemSubtitle}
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
                            </CardWrapper>
                        );
                    })}
                </div>
                {(id === 'case_studies' || id === 'home_2_03_what_you_get') && (
                    <div className="mt-12 text-center">
                        {id === 'home_2_03_what_you_get' ? (
                            <Link href="/case-studies" className="text-[var(--matte-blue)] dark:text-blue-400 font-bold text-sm hover:underline" prefetch={false}>
                                See All
                            </Link>
                        ) : (
                            <Link href="/case-studies" className={BTN_OUTLINE} prefetch={false}>
                                See More
                            </Link>
                        )}
                    </div>
                )}
            </div>
        </section>
    );
};

