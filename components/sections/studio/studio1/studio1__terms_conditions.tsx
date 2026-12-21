import React, { useState } from 'react';
import { ROUTES } from '@/lib/routes';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { Printer, ChevronUp, ChevronDown, Scale, AlertCircle, Mail, Phone, MapPin } from 'lucide-react';

const TermsConditionsSection: React.FC<SectionProps> = ({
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
        { label: "Acceptance of terms", id: "terms-acceptance" },
        { label: "Services & scope", id: "terms-services" },
        { label: "Client responsibilities", id: "terms-responsibilities" },
        { label: "Approvals & delivery", id: "terms-approvals" },
        { label: "Payments & activation", id: "terms-payments" },
        { label: "Refunds & cancellation", id: "terms-refunds" },
        { label: "IP & ownership", id: "terms-ip" },
        { label: "Disclaimers", id: "terms-disclaimers" },
        { label: "Agent usage", id: "terms-agent" },
        { label: "Limitation of liability", id: "terms-liability" },
        { label: "Governing law", id: "terms-law" },
        { label: "Contact", id: "terms-contact" },
    ];

    const defaultTitle = "Terms & Conditions";
    const defaultSubtitle = "Rules for using this site and engaging ShivAstra System services.";
    const defaultBadge = "LEGAL • TERMS";

    return (
        <section id="terms" className="py-24 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 relative z-10">
            {/* 01 Hero */}
            <div className="max-w-4xl mx-auto px-4 mb-16">
                <div className="flex items-center justify-between mb-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-bold uppercase tracking-widest border border-slate-200 dark:border-slate-700">
                        <EditableText value={badgeText || defaultBadge} onChange={v => onUpdate?.('badgeText', v)} isEditing={isEditing} />
                    </div>
                    <button onClick={() => window.print()} className="hidden md:flex items-center gap-2 text-slate-500 hover:text-blue-600 text-sm font-medium transition-colors">
                        <Printer size={16} /> Print Terms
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
                        <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl flex items-start gap-3">
                            <Scale size={20} className="text-slate-600 dark:text-slate-400 mt-0.5 shrink-0" />
                            <div>
                                <p className="font-bold text-slate-900 dark:text-white text-sm">No publishing without approval.</p>
                                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">We require client sign-off before content goes live.</p>
                            </div>
                        </div>
                        <div className="p-4 bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 rounded-xl flex items-start gap-3">
                            <AlertCircle size={20} className="text-blue-600 mt-0.5 shrink-0" />
                            <div>
                                <p className="font-bold text-blue-900 dark:text-blue-200 text-sm">Custom Scoped.</p>
                                <p className="text-xs text-blue-700 dark:text-blue-300 mt-1">Lead-to-Meet scope is custom; pricing isn’t listed publicly.</p>
                            </div>
                        </div>
                    </div>

                    {/* Content Blocks */}
                    <div className="prose prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300">

                        <p>
                            These Terms & Conditions (“Terms”) govern your use of the ShivAstra System website and any engagement with our services. By accessing this website, contacting us, using our Agent, or purchasing a plan/service, you agree to these Terms.
                        </p>

                        <div id="terms-acceptance" className="scroll-mt-28">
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

                        <div id="terms-services" className="scroll-mt-28">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">2) Services & scope</h3>
                            <p className="mb-4 text-sm">We provide service-based delivery, which may include (as applicable):</p>
                            <ul className="list-disc pl-5 space-y-1 mb-6 text-sm">
                                <li>Twin Content Engine (content pipeline delivery)</li>
                                <li>Lead-to-Meet Engine (meeting-ready lead handover)</li>
                                <li>Consulting (audit, strategy, SOPs, training)</li>
                                <li>Development (minimal/custom as agreed)</li>
                            </ul>
                            <p className="text-sm">Scope is defined by the plan you choose and/or a written scope confirmation (message/email/brief). If there is a separate proposal, scope document, or statement of work, that document will guide the deliverables for that engagement.</p>
                        </div>

                        <hr className="border-slate-100 dark:border-slate-800 my-8" />

                        <div id="terms-responsibilities" className="scroll-mt-28">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">3) Client responsibilities</h3>
                            <p className="mb-4 text-sm">To deliver effectively, you agree to:</p>
                            <ul className="list-disc pl-5 space-y-1 mb-4 text-sm">
                                <li>Provide accurate information and timely responses</li>
                                <li>Share required assets (brand references, access, context) when needed</li>
                                <li>Give approvals on time where approvals are required</li>
                                <li>Use deliverables responsibly and within platform policies</li>
                            </ul>
                            <p className="text-sm">Delays in approvals or missing inputs may impact timelines.</p>
                        </div>

                        <hr className="border-slate-100 dark:border-slate-800 my-8" />

                        <div id="terms-approvals" className="scroll-mt-28">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">4) Approvals, publishing & delivery</h3>
                            <ul className="list-disc pl-5 space-y-2 text-sm">
                                <li><strong>Approval-gated publishing:</strong> If publishing is included, we require approvals before content goes live.</li>
                                <li><strong>Daily approvals:</strong> Publishing can be routed through daily approvals (as defined in the plan/workflow).</li>
                                <li><strong>Improvement meetings:</strong> We may schedule bi-weekly/monthly improvement reviews to refine the system.</li>
                            </ul>
                            <p className="mt-4 text-sm font-medium">We do not publish content without approval where approval is part of the workflow.</p>
                        </div>

                        <hr className="border-slate-100 dark:border-slate-800 my-8" />

                        <div id="terms-payments" className="scroll-mt-28">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">5) Payments & activation</h3>
                            <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-2 text-base">A) Plans and payments</h4>
                            <p className="mb-4 text-sm">Twin Content Engine pricing may be displayed on the Pricing page. Lead-to-Meet Engine pricing is custom scoped.</p>

                            <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-2 text-base">B) Payment method & proof</h4>
                            <p className="mb-4 text-sm">For certain purchases, payment may be completed through a QR/UPI method shown on the Payment page. You may be asked to share a payment screenshot or transaction reference for verification.</p>

                            <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-2 text-base">C) Service activation</h4>
                            <p className="mb-4 text-sm">Service activation typically begins after payment proof is received and verified, and required onboarding inputs are shared.</p>
                        </div>

                        <hr className="border-slate-100 dark:border-slate-800 my-8" />

                        <div id="terms-refunds" className="scroll-mt-28">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">6) Refunds & cancellation</h3>
                            <p className="mb-4 text-sm">Refund terms are shown on the Payment page (including any short refund policy). In general:</p>
                            <ul className="list-disc pl-5 space-y-1 mb-4 text-sm">
                                <li>Payments may be non-refundable once work has started or delivery has been initiated</li>
                                <li>Billing issues or duplicate payments should be reported promptly via WhatsApp/email</li>
                            </ul>
                            <p className="text-sm">If you need to pause or cancel an ongoing monthly plan, contact us and we will confirm the next possible effective date based on current delivery status.</p>
                        </div>

                        <hr className="border-slate-100 dark:border-slate-800 my-8" />

                        <div id="terms-ip" className="scroll-mt-28">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">7) Intellectual property (IP) & ownership</h3>
                            <p className="mb-4 text-sm">Unless agreed otherwise in writing:</p>
                            <ul className="list-disc pl-5 space-y-1 mb-4 text-sm">
                                <li>The client owns final deliverables provided as part of the service</li>
                                <li>The client is responsible for ensuring they have rights to any assets they provide (logos, music, footage, etc.)</li>
                                <li>Our internal methods, templates, and system structures remain our know-how (unless transferred explicitly as part of a documented handover)</li>
                            </ul>
                            <p className="text-sm">For identity/AI twin workflows, ownership and restrictions follow the Consent Policy.</p>
                        </div>

                        <hr className="border-slate-100 dark:border-slate-800 my-8" />

                        <div id="terms-disclaimers" className="scroll-mt-28">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">8) Results disclaimer (platform performance)</h3>
                            <p className="mb-4 text-sm">We focus on disciplined execution and structured systems. However:</p>
                            <ul className="list-disc pl-5 space-y-1 mb-4 text-sm">
                                <li>We do not guarantee platform results (reach, views, virality, conversions), as these depend on multiple external factors including platform algorithms and market conditions</li>
                                <li>Lead outcomes depend on niche, offer clarity, scope, and volume; expectations are set during setup and refined through review</li>
                            </ul>
                        </div>

                        <hr className="border-slate-100 dark:border-slate-800 my-8" />

                        <div id="terms-agent" className="scroll-mt-28">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">9) Agent (text/voice) usage</h3>
                            <p className="mb-4 text-sm">The ShivAstra Agent is provided for guidance and support.</p>
                            <ul className="list-disc pl-5 space-y-1 mb-4 text-sm">
                                <li>Site Guide mode is intended to explain our services and policies based on website information</li>
                                <li>General Assistant mode may generate outputs that can be incomplete or incorrect</li>
                            </ul>
                            <p className="text-sm">Do not treat Agent responses as legal/financial/medical advice. For confirmations, contact us directly.</p>
                        </div>

                        <hr className="border-slate-100 dark:border-slate-800 my-8" />

                        <div className="space-y-8">
                            <div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">10) Prohibited use</h3>
                                <p className="text-sm">You agree not to misuse the website, attempt unauthorized access, disrupt services, request deceptive impersonation, request prohibited identity cloning, or use our deliverables for unlawful purposes.</p>
                            </div>

                            <div id="terms-liability" className="scroll-mt-28">
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">11) Limitation of liability</h3>
                                <p className="text-sm">To the maximum extent permitted by law, we are not liable for indirect, incidental, or consequential losses. Our total liability for a paid service (if any) is limited to the amount paid for that specific service period, unless required otherwise by law.</p>
                            </div>

                            <div id="terms-law" className="scroll-mt-28">
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">12) Changes & Governing Law</h3>
                                <p className="text-sm">We may update these Terms from time to time. These Terms are governed by the laws of India. Any disputes will be subject to the appropriate jurisdiction as applicable.</p>
                            </div>
                        </div>
                    </div>

                    {/* 05 Contact Card End */}
                    <div id="terms-contact" className="scroll-mt-28 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 mt-12">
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

export default TermsConditionsSection;
