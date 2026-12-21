import React from 'react';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { Map, LayoutGrid, ArrowRight, CreditCard, Scale, Briefcase, HelpCircle } from 'lucide-react';
import Link from 'next/link';

interface PageData {
    slug: string;
    title: string;
}

interface SitemapSectionProps extends SectionProps {
    pages?: PageData[];
}

const SitemapSection: React.FC<SitemapSectionProps> = ({
    title, subtitle, badgeText, pages = [], isEditing, onUpdate
}) => {
    const defaultTitle = "Sitemap";
    const defaultSubtitle = "Quick links to all pages on ShivAstra System.";
    const defaultBadge = "SITE / NAVIGATION";

    // Categorize pages
    const categorizePages = () => {
        const core: PageData[] = [];
        const services: PageData[] = [];
        const payment: PageData[] = [];
        const legal: PageData[] = [];

        pages.forEach(page => {
            const slug = page.slug.toLowerCase();

            // Legal pages
            if (slug.includes('privacy') || slug.includes('terms') || slug.includes('consent') ||
                slug.includes('cookie') || slug.includes('dmca') || slug.includes('copyright') ||
                slug.includes('sitemap')) {
                legal.push(page);
            }
            // Payment pages
            else if (slug.includes('payment') || slug.includes('refund') || slug.includes('pricing')) {
                payment.push(page);
            }
            // Service pages
            else if (slug.includes('service') || slug.includes('content-system') || slug.includes('lead-to-meet')) {
                services.push(page);
            }
            // Core pages (home, about, faq, contact, etc.)
            else {
                core.push(page);
            }
        });

        return { core, services, payment, legal };
    };

    const { core, services, payment, legal } = categorizePages();

    const renderPageList = (pageList: PageData[], color: string) => (
        <ul className="space-y-3">
            {pageList.map((page) => (
                <li key={page.slug}>
                    <Link
                        href={`/${page.slug === '' ? '' : page.slug}`}
                        className={`flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-${color}-600 dark:hover:text-${color}-400 transition-colors group`}
                    >
                        <ArrowRight size={14} className={`text-slate-300 group-hover:text-${color}-500 transition-colors`} />
                        {page.title}
                    </Link>
                </li>
            ))}
        </ul>
    );

    return (
        <section id="sitemap" className="py-24 bg-slate-50 dark:bg-slate-950/50 border-t border-slate-200 dark:border-slate-800 relative z-10">
            <div className="max-w-4xl mx-auto px-4">
                {/* 01 Hero */}
                <div className="mb-12">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold uppercase tracking-widest border border-slate-300 dark:border-slate-700 mb-6">
                        <Map size={14} className="text-slate-500" />
                        <EditableText value={badgeText || defaultBadge} onChange={v => onUpdate?.('badgeText', v)} isEditing={isEditing} />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
                        <EditableText value={title || defaultTitle} onChange={v => onUpdate?.('title', v)} isEditing={isEditing} />
                    </h1>
                    <div className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                        <EditableText value={subtitle || defaultSubtitle} onChange={v => onUpdate?.('subtitle', v)} isEditing={isEditing} tag="p" />
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">

                    {/* 02 Core Pages */}
                    {core.length > 0 && (
                        <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 hover:shadow-lg transition-all duration-300">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
                                    <LayoutGrid size={20} />
                                </div>
                                <h2 className="text-lg font-bold text-slate-900 dark:text-white">Core Pages</h2>
                            </div>
                            {renderPageList(core, 'blue')}
                        </div>
                    )}

                    {/* 03 Services */}
                    {services.length > 0 && (
                        <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 hover:shadow-lg transition-all duration-300">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 rounded-full bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center text-purple-600 dark:text-purple-400">
                                    <Briefcase size={20} />
                                </div>
                                <h2 className="text-lg font-bold text-slate-900 dark:text-white">Services</h2>
                            </div>
                            {renderPageList(services, 'purple')}
                        </div>
                    )}

                    {/* 04 Pricing & Payment */}
                    {payment.length > 0 && (
                        <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 hover:shadow-lg transition-all duration-300">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 rounded-full bg-green-50 dark:bg-green-900/20 flex items-center justify-center text-green-600 dark:text-green-400">
                                    <CreditCard size={20} />
                                </div>
                                <h2 className="text-lg font-bold text-slate-900 dark:text-white">Payments</h2>
                            </div>
                            {renderPageList(payment, 'green')}
                        </div>
                    )}

                    {/* 05 Legal */}
                    {legal.length > 0 && (
                        <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 hover:shadow-lg transition-all duration-300">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 rounded-full bg-amber-50 dark:bg-amber-900/20 flex items-center justify-center text-amber-600 dark:text-amber-400">
                                    <Scale size={20} />
                                </div>
                                <h2 className="text-lg font-bold text-slate-900 dark:text-white">Legal</h2>
                            </div>
                            {renderPageList(legal, 'amber')}
                        </div>
                    )}
                </div>

                {/* 06 Help Note */}
                <div className="bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-800/30 rounded-xl p-6 flex items-start gap-4">
                    <HelpCircle className="text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" size={24} />
                    <div>
                        <h3 className="font-bold text-blue-900 dark:text-blue-200 mb-1 text-sm">Need help?</h3>
                        <p className="text-sm text-blue-800 dark:text-blue-300/80">If you&apos;re not sure which page to use, message us on WhatsApp or use the Contact page.</p>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default SitemapSection;
