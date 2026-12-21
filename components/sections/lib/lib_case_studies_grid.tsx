import React, { useState } from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { ArrowRight, CheckCircle2, AlertCircle, Workflow, LayoutTemplate, MessageSquare } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const SECTION_SPACING = "py-24";

interface CaseStudyItem {
    image?: string | { src: string };
    label?: string;
    title?: string;
    subtitle?: string;
    ctaText?: string;
    ctaUrl?: string;

    // Legacy
    thumbnailImage?: string;
    thumbnailUrl?: string;
    itemImage?: string;
    client?: string;
    sector?: string;
    itemTitle?: string;
    itemSubtitle?: string;

    // New
    problem?: string;
    system?: string;
    outcome?: string;
}


export function CaseStudiesGrid(props: SectionProps) {
    const content = props.content || props;
    const { isEditing, onUpdate } = props;

    let items = content.items || content.studies || props.items || [];

    // No fallback content - if empty, show nothing
    const title = content.title || content.headline || props.title || 'Our Work';

    return (
        <section className="py-20 bg-slate-50 dark:bg-slate-950">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4 font-heading">
                        <EditableText value={title} onChange={(val) => onUpdate?.('title', val)} isEditing={isEditing} />
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {items.map((item: CaseStudyItem, i: number) => {
                        const study = item;
                        const label = study.label || study.client || 'Case Study';
                        const title = study.title || study.itemTitle || 'Untitled';
                        const subtitle = study.subtitle || study.itemSubtitle || study.problem || 'Details';
                        const ctaText = study.ctaText || 'View Case Study';
                        const ctaUrl = study.ctaUrl || '#';
                        const image = study.image || study.thumbnailImage || study.itemImage || '/placeholders/case-study-placeholder.png';
                        // @ts-ignore
                        const imgSrc = typeof image === 'string' ? image : (image?.src || '');

                        return (
                            <Link key={i} href={ctaUrl} className="group bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col border border-slate-200 dark:border-slate-800">
                                <div className="relative h-64 overflow-hidden">
                                    <Image
                                        src={imgSrc}
                                        alt={title}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
                                </div>
                                <div className="p-6 flex flex-col flex-1">
                                    <div className="flex items-center gap-2 mb-3 text-xs font-bold tracking-widest text-blue-600 dark:text-blue-400 uppercase">
                                        <EditableText
                                            value={label}
                                            onChange={(val) => {
                                                const newItems = [...items];
                                                newItems[i] = { ...newItems[i], label: val };
                                                onUpdate?.('items', newItems);
                                            }}
                                            isEditing={isEditing}
                                            tag="span"
                                        />
                                        {(study.sector || isEditing) && (
                                            <>
                                                <span className="text-slate-300 dark:text-slate-700">•</span>
                                                <EditableText
                                                    value={study.sector || 'Sector'}
                                                    onChange={(val) => {
                                                        const newItems = [...items];
                                                        newItems[i] = { ...newItems[i], sector: val };
                                                        onUpdate?.('items', newItems);
                                                    }}
                                                    isEditing={isEditing}
                                                    tag="span"
                                                />
                                            </>
                                        )}
                                    </div>
                                    <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">
                                        <EditableText
                                            value={title}
                                            onChange={(val) => {
                                                const newItems = [...items];
                                                newItems[i] = { ...newItems[i], title: val };
                                                onUpdate?.('items', newItems);
                                            }}
                                            isEditing={isEditing}
                                            tag="span"
                                        />
                                    </h3>
                                    <div className="text-sm text-slate-600 dark:text-slate-400 mb-6 flex-1">
                                        <EditableText
                                            value={subtitle}
                                            onChange={(val) => {
                                                const newItems = [...items];
                                                newItems[i] = { ...newItems[i], subtitle: val };
                                                onUpdate?.('items', newItems);
                                            }}
                                            isEditing={isEditing}
                                            tag="p"
                                        />
                                    </div>
                                    <div className="text-blue-600 dark:text-blue-400 text-sm font-bold flex items-center gap-2 group-hover:gap-3 transition-all mt-auto">
                                        <EditableText
                                            value={ctaText}
                                            onChange={(val) => {
                                                const newItems = [...items];
                                                newItems[i] = { ...newItems[i], ctaText: val };
                                                onUpdate?.('items', newItems);
                                            }}
                                            isEditing={isEditing}
                                            tag="span"
                                        />
                                        <ArrowRight size={16} />
                                    </div>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
