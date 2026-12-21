import React, { useState } from 'react';
import { ROUTES } from '@/lib/routes';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { Printer, ChevronUp, ChevronDown, ShieldCheck, Lock, Mail, Phone, MapPin } from 'lucide-react';

const PrivacyPolicySection: React.FC<SectionProps> = ({
    title, subtitle, badgeText, isEditing, onUpdate
}) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Smooth scroll to ID
    const scrollToId = (id: string) => {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            setIsMobileMenuOpen(false);
        }
    };

    const navItems = [
        { label: "Who we are", id: "privacy-who" },
        { label: "What we collect", id: "privacy-collect" },
        { label: "Why we collect", id: "privacy-why" },
        { label: "How we share", id: "privacy-share" },
        { label: "Data retention", id: "privacy-retention" },
        { label: "Security", id: "privacy-security" },
        { label: "Your rights", id: "privacy-rights" },
        { label: "Contact", id: "privacy-contact" },
    ];

    const defaultTitle = "Privacy Policy";
    const defaultSubtitle = "How we collect, use, and handle your information when you use our website, AI Agent, and automation services.";
    const defaultBadge = "LEGAL • POLICY";

    return (
        <section id="privacy" className="py-24 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 relative z-10">
            {/* 01 Hero */}
            <div className="max-w-4xl mx-auto px-4 mb-16">
                <div className="flex items-center justify-between mb-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-bold uppercase tracking-widest border border-slate-200 dark:border-slate-700">
                        <EditableText value={badgeText || defaultBadge} onChange={v => onUpdate?.('badgeText', v)} isEditing={isEditing} />
                    </div>
                    <button onClick={() => window.print()} className="hidden md:flex items-center gap-2 text-slate-500 hover:text-blue-600 text-sm font-medium transition-colors">
                        <Printer size={16} /> Print Policy
                    </button>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
                    <EditableText value={title || defaultTitle} onChange={v => onUpdate?.('title', v)} isEditing={isEditing} />
                </h1>
                <p className="text-sm font-mono text-slate-500 dark:text-slate-500 mb-6">Last updated: 01 January 2026</p>
                <div className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed border-l-4 border-blue-500 pl-6">
                    <EditableText value={subtitle || defaultSubtitle} onChange={v => onUpdate?.('subtitle', v)} isEditing={isEditing} tag="p" />
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-12 gap-12 relative">

                {/* 02 Sidebar Navigation (Desktop Sticky / Mobile Accordion) */}
                <div className="lg:col-span-3">
                    <div className="lg:sticky lg:top-24">
                        {/* Mobile Toggle */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="lg:hidden w-full flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl mb-6 font-bold text-slate-700 dark:text-slate-200"
                        >
                            <span>On this page</span>
                            {isMobileMenuOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                        </button>

                        {/* Nav List */}
                        <div className={`${isMobileMenuOpen ? 'block' : 'hidden'} lg:block space-y-1`}>
                            <p className="hidden lg:block text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 px-3">On this page</p>
                            {navItems.map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => scrollToId(item.id)}
                                    className="block w-full text-left px-3 py-2 text-sm text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors border-l-2 border-transparent hover:border-blue-500"
                                >
                                    {item.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* 04 Policy Body */}
                <div className="lg:col-span-9 space-y-12">

                    {/* 03 Trust Callouts */}
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="p-4 bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 rounded-xl flex items-start gap-3">
                            <ShieldCheck size={20} className="text-blue-600 mt-0.5 shrink-0" />
                            <div>
                                <p className="font-bold text-blue-900 dark:text-blue-200 text-sm">We do not sell data.</p>
                                <p className="text-xs text-blue-700 dark:text-blue-300 mt-1">Your personal information is never sold to advertisers or third parties.</p>
                            </div>
                        </div>
                        <div className="p-4 bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/30 rounded-xl flex items-start gap-3">
                            <Lock size={20} className="text-amber-600 mt-0.5 shrink-0" />
                            <div>
                                <p className="font-bold text-amber-900 dark:text-amber-200 text-sm">Payment Verification Only.</p>
                                <p className="text-xs text-amber-700 dark:text-amber-300 mt-1">Payment screenshots are used strictly for manual verification and service activation.</p>
                            </div>
                        </div>
                    </div>

                    {/* Content Blocks */}
                    <div className="prose prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300">

                        <p>
                            ShivAstra System (“we”, “us”, “our”) respects your privacy. This Privacy Policy explains what information we collect, why we collect it, and how we handle it when you visit our website, contact us, use our Agent (text/voice), or engage our services.
                        </p>

                        <div id="privacy-who" className="scroll-mt-28">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">1) Who we are</h3>
                            <ul className="list-none pl-0 space-y-2 text-sm">
                                <li><strong>Brand:</strong> ShivAstra System</li>
                                <li><strong>Registered Address:</strong> 123 Business Park, Demo District, Demo City - 000000, India</li>
                                <li><strong>Service Delivery:</strong> Remote / Online (India + Global)</li>
                                <li><strong>Email:</strong> contact@example.test</li>
                                <li><strong>WhatsApp/Phone:</strong> +91 0000000000</li>
                            </ul>
                        </div>

                        <hr className="border-slate-100 dark:border-slate-800 my-8" />

                        <div id="privacy-collect" className="scroll-mt-28">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">2) Information we collect</h3>

                            <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-2 text-base">A) Information you provide</h4>
                            <p className="mb-4 text-sm">We may collect information you choose to share, such as:</p>
                            <ul className="list-disc pl-5 space-y-1 mb-6 text-sm">
                                <li>Name, email, phone/WhatsApp number</li>
                                <li>Inquiry details (messages, requirements, preferences)</li>
                                <li>Files/links you share (references, samples, briefs)</li>
                                <li>If you use our Agent: text you type and (if enabled) voice input you provide</li>
                            </ul>

                            <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-2 text-base">B) Payment verification information</h4>
                            <p className="mb-4 text-sm">If you make a payment via our payment flow, you may share:</p>
                            <ul className="list-disc pl-5 space-y-1 mb-6 text-sm">
                                <li>Payment screenshot and/or transaction reference (used only to verify payment and activate service)</li>
                            </ul>

                            <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-2 text-base">C) Information collected automatically</h4>
                            <p className="mb-4 text-sm">When you use our website, we may collect standard technical information such as:</p>
                            <ul className="list-disc pl-5 space-y-1 mb-6 text-sm">
                                <li>Device/browser type, IP address (approximate location), pages visited, basic usage logs</li>
                                <li>Cookies or similar technologies</li>
                            </ul>
                        </div>

                        <hr className="border-slate-100 dark:border-slate-800 my-8" />

                        <div id="privacy-why" className="scroll-mt-28">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">3) Why we collect and use this information</h3>
                            <ul className="list-disc pl-5 space-y-2 text-sm">
                                <li>Respond to inquiries and provide customer support</li>
                                <li>Deliver the services you request</li>
                                <li>Verify payment proof and activate your service</li>
                                <li>Improve our website content and Agent experience</li>
                                <li>Maintain security, prevent misuse, and comply with legal obligations</li>
                            </ul>
                        </div>

                        <hr className="border-slate-100 dark:border-slate-800 my-8" />

                        <div id="privacy-share" className="scroll-mt-28">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">4) How we share information</h3>
                            <p className="mb-4"><strong>We do not sell your personal information.</strong></p>
                            <p className="mb-4 text-sm">We may share limited information with trusted service providers only when necessary, such as:</p>
                            <ul className="list-disc pl-5 space-y-1 text-sm">
                                <li>Website hosting and security services</li>
                                <li>Email/communication tools used to reply to you</li>
                                <li>Analytics tools (only if enabled)</li>
                            </ul>
                            <p className="mt-4 text-sm">These providers are expected to protect your data and use it only to provide their services.</p>
                        </div>

                        <hr className="border-slate-100 dark:border-slate-800 my-8" />

                        <div id="privacy-retention" className="scroll-mt-28">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">5) Data retention</h3>
                            <p className="mb-4 text-sm">We keep personal information only as long as needed for:</p>
                            <ul className="list-disc pl-5 space-y-1 mb-4 text-sm">
                                <li>Responding to inquiries and providing services</li>
                                <li>Record-keeping and compliance where applicable</li>
                            </ul>
                            <p className="text-sm">Payment screenshots are retained for verification and basic records. If AI voice/avatar work is involved, sensitive/raw identity assets follow the retention rule stated in our Consent Policy.</p>
                        </div>

                        <hr className="border-slate-100 dark:border-slate-800 my-8" />

                        <div id="privacy-security" className="scroll-mt-28">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">6) Security</h3>
                            <p className="text-sm">We use reasonable administrative and technical safeguards to protect your information. However, no method of transmission or storage is 100% secure.</p>
                        </div>

                        <hr className="border-slate-100 dark:border-slate-800 my-8" />

                        <div id="privacy-rights" className="scroll-mt-28">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">7) Your choices and rights</h3>
                            <p className="text-sm mb-4">You may request access, correction, or deletion of your information (where applicable). You may also withdraw consent where processing is based on consent.</p>
                            <p className="text-sm">To make a request, email <strong>contact@example.test</strong> or message us on WhatsApp.</p>
                        </div>

                        <div className="mt-8">
                            <h4 className="font-bold text-slate-900 dark:text-white mb-2">Children’s privacy</h4>
                            <p className="text-sm">Our services are intended for adults and business users. We do not knowingly collect personal data from children.</p>
                        </div>
                    </div>

                    {/* 05 Contact Card End */}
                    <div id="privacy-contact" className="scroll-mt-28 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 mt-12">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Contact Us</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            <a href="mailto:contact@example.test" className="flex items-center gap-4 group">
                                <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/20 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <Mail size={18} />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Email</p>
                                    <p className="text-slate-900 dark:text-white font-medium">contact@example.test</p>
                                </div>
                            </a>
                            <a href={ROUTES.WHATSAPP} className="flex items-center gap-4 group">
                                <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/20 text-green-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <Phone size={18} />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">WhatsApp / Phone</p>
                                    <p className="text-slate-900 dark:text-white font-medium">+91 0000000000</p>
                                </div>
                            </a>
                        </div>
                        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800 flex items-start gap-4">
                            <MapPin size={20} className="text-slate-400 mt-1 shrink-0" />
                            <div>
                                <p className="text-sm text-slate-900 dark:text-white font-bold">Registered Address</p>
                                <p className="text-sm text-slate-500">123 Business Park, Demo District, Demo City - 000000, India</p>
                                <p className="text-xs text-slate-400 mt-1">Service Delivery: Remote / Online (India + Global)</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default PrivacyPolicySection;
