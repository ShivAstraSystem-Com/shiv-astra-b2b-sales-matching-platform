import React from 'react';
import { ROUTES } from '@/lib/routes';
import { SectionProps, SlotItem } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { ShieldCheck, BarChart3, Settings2, Cookie, Info } from 'lucide-react';

const CookiesPolicySection: React.FC<SectionProps> = ({
    title, subtitle, badgeText, footerNote, items, isEditing, onUpdate
}) => {
    // Default Content if not provided via props
    const defaultTitle = "Cookies Policy";
    const defaultSubtitle = "How cookies may be used to improve site experience and analytics.";
    const defaultBadge = "LEGAL / COOKIES";
    const defaultLastUpdated = "Last updated: 01 January 2026";

    const defaultItems: SlotItem[] = [
        { itemTitle: "Essential", itemSubtitle: "Required for site function. Cannot be disabled.", itemIcon: "ShieldCheck", itemAccent: "blue" },
        { itemTitle: "Analytics", itemSubtitle: "Helps us improve content. Optional.", itemIcon: "BarChart3", itemAccent: "purple" },
        { itemTitle: "Preference", itemSubtitle: "Remembers your settings. Optional.", itemIcon: "Settings2", itemAccent: "amber" },
    ];

    const displayItems = items && items.length > 0 ? items : defaultItems;

    return (
        <section id="cookies" className="py-24 bg-slate-50 dark:bg-slate-950/50 border-t border-slate-200 dark:border-slate-800 relative z-10">
            <div className="max-w-4xl mx-auto px-4">

                {/* 01 Hero */}
                <div className="mb-12">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold uppercase tracking-widest border border-slate-300 dark:border-slate-700 mb-6">
                        <EditableText
                            value={badgeText || defaultBadge}
                            onChange={v => onUpdate?.('badgeText', v)}
                            isEditing={isEditing}
                        />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
                        <EditableText
                            value={title || defaultTitle}
                            onChange={v => onUpdate?.('title', v)}
                            isEditing={isEditing}
                        />
                    </h1>
                    <p className="text-sm font-mono text-slate-500 mb-6">
                        <EditableText
                            value={footerNote || defaultLastUpdated}
                            onChange={v => onUpdate?.('footerNote', v)}
                            isEditing={isEditing}
                        />
                    </p>
                    <div className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                        <EditableText
                            value={subtitle || defaultSubtitle}
                            onChange={v => onUpdate?.('subtitle', v)}
                            isEditing={isEditing}
                            tag="p"
                        />
                    </div>
                </div>

                {/* 02 Cookie Categories Cards */}
                <div className="grid md:grid-cols-3 gap-6 mb-12">
                    {displayItems.map((item: SlotItem, idx: number) => (
                        <div key={idx} className={`bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col items-center text-center hover:border-${item.itemAccent || 'blue'}-400 transition-all`}>
                            <div className={`w-12 h-12 rounded-full bg-${item.itemAccent || 'blue'}-50 dark:bg-${item.itemAccent || 'blue'}-900/20 flex items-center justify-center text-${item.itemAccent || 'blue'}-600 dark:text-${item.itemAccent || 'blue'}-400 mb-4`}>
                                {item.itemIcon === 'ShieldCheck' && <ShieldCheck size={24} />}
                                {item.itemIcon === 'BarChart3' && <BarChart3 size={24} />}
                                {item.itemIcon === 'Settings2' && <Settings2 size={24} />}
                                {!['ShieldCheck', 'BarChart3', 'Settings2'].includes(item.itemIcon || '') && <ShieldCheck size={24} />}
                            </div>
                            <h3 className="font-bold text-slate-900 dark:text-white mb-2">{item.itemTitle}</h3>
                            <p className="text-xs text-slate-500">{item.itemSubtitle}</p>
                        </div>
                    ))}
                </div>

                {/* 05 Policy Body + 03 User Controls Box */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 md:p-12 space-y-10">

                    <div>
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">1) What are cookies?</h2>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                            Cookies are small text files stored on your device when you visit a website. They help websites function properly and can improve user experience.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">2) How we use cookies</h2>
                        <ul className="list-disc pl-5 space-y-2 text-slate-600 dark:text-slate-300">
                            <li>Keep the website working reliably</li>
                            <li>Improve performance and user experience</li>
                            <li>Understand basic site usage (analytics), if enabled</li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">3) Types of cookies we may use</h2>
                        <div className="space-y-6">
                            <div>
                                <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm mb-1 flex items-center gap-2">
                                    <ShieldCheck size={16} className="text-blue-500" /> A) Essential cookies (Required)
                                </h4>
                                <p className="text-slate-600 dark:text-slate-400 text-sm">These cookies are necessary for the website to function. They cannot usually be switched off in our systems.</p>
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm mb-1 flex items-center gap-2">
                                    <BarChart3 size={16} className="text-purple-500" /> B) Analytics cookies (Optional)
                                </h4>
                                <p className="text-slate-600 dark:text-slate-400 text-sm">If enabled, these cookies help us understand how visitors use the website (e.g., which pages are visited). This helps us improve content and structure.</p>
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm mb-1 flex items-center gap-2">
                                    <Settings2 size={16} className="text-amber-500" /> C) Preference cookies (Optional)
                                </h4>
                                <p className="text-slate-600 dark:text-slate-400 text-sm">These cookies remember settings like theme or language preferences (if implemented).</p>
                            </div>
                        </div>
                    </div>

                    {/* 03 User Controls Box */}
                    <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-xl border border-slate-200 dark:border-slate-700">
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-white dark:bg-slate-800 rounded-lg shadow-sm">
                                <Cookie size={24} className="text-slate-700 dark:text-slate-300" />
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">4) How to control cookies</h2>
                                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">You can manage cookies through your browser settings. You can:</p>
                                <ul className="grid md:grid-cols-2 gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-slate-400 rounded-full"></div> Delete existing cookies</li>
                                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-slate-400 rounded-full"></div> Block cookies</li>
                                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-slate-400 rounded-full"></div> Set browser alerts</li>
                                </ul>
                                <p className="text-xs text-slate-500 mt-4 italic">Note: Disabling essential cookies may affect how the website functions.</p>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">5) Updates to this policy</h2>
                        <p className="text-slate-600 dark:text-slate-300">We may update this Cookies Policy from time to time. The “Last updated” date will reflect the latest version.</p>
                    </div>

                </div>

                {/* 06 End Contact Card */}
                <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-6 p-6 border-t border-slate-200 dark:border-slate-800">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500">
                            <Info size={20} />
                        </div>
                        <div className="text-sm text-slate-500">
                            Have questions about our cookies?
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <a href="mailto:contact@example.test" className="text-sm font-bold text-slate-900 dark:text-white hover:text-blue-600 transition-colors">
                            contact@example.test
                        </a>
                        <span className="text-slate-300">|</span>
                        <a href={ROUTES.WHATSAPP} className="text-sm font-bold text-slate-900 dark:text-white hover:text-green-600 transition-colors">
                            +91 0000000000
                        </a>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default CookiesPolicySection;
