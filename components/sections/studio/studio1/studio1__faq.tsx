import React, { useState } from 'react';
import { ROUTES } from '@/lib/routes';
import { SectionProps } from '@/components/section-kit/types';
import { EditableText } from '@/components/section-kit/editable-text';
import { StandardDotGrid } from '@/components/sections/studio/shared/workflow-overlay';
import { Volume2, Users, Clock, ShieldCheck, IndianRupee, CreditCard, Bot, Search, HelpCircle, ChevronDown, MessageCircle, Phone } from 'lucide-react';

const FAQSection: React.FC<SectionProps> = ({
    title, subtitle, badgeText, onContactClick, isEditing, onUpdate
}) => {
    const [openGroup, setOpenGroup] = useState<string>('Twin Content System');
    const [searchQuery, setSearchQuery] = useState('');

    const defaultTitle = "Answers, clearly.";
    const defaultSubtitle = "Services, process, approvals, consent, payment, and Agent.";
    const defaultBadge = "FAQ • QUICK CLARITY";

    // Updated FAQ Data Structure - 12 Categories
    const faqData = [
        {
            group: "About ShivAstra",
            icon: <HelpCircle size={20} />,
            questions: [
                { q: "What does ShivAstra do?", a: "ShivAstra builds two core systems for B2B businesses: Content System (for consistent content output) and Lead-to-Meet System (for qualified meeting generation). We focus on structured execution, trust-first practices, and daily approvals." },
                { q: "Are you an agency or a tool?", a: "We're a systems provider. We build repeatable pipelines for content delivery and lead qualification—not just creative services or software tools." },
                { q: "Who is ShivAstra best suited for?", a: "Founders, personal brands, small B2B teams, and consultants who need predictable content output or structured lead generation without the chaos of manual execution." }
            ]
        },
        {
            group: "Content System — General",
            icon: <Volume2 size={20} />,
            questions: [
                { q: "What is the Content System?", a: "A structured content delivery pipeline: topic planning → scripting → recording guidance → editing (shorts + long) → captions → posting-ready assets. All gated by daily approvals before publishing." },
                { q: "Does the Content System generate leads or sales?", a: "No. The Content System is for consistent content output. If you need meetings and leads, that's the Lead-to-Meet System." },
                { q: "Who should use the Content System?", a: "Creators, founders, educators, and coaches who want structured content delivery without inconsistency or coordination chaos." }
            ]
        },
        {
            group: "AI, Real & Hybrid Content",
            icon: <Bot size={20} />,
            questions: [
                { q: "What content modes do you offer?", a: "Three modes: AI (digital twin with KYC + consent), Real (you record, we edit), and Hybrid (mix of both based on scenario)." },
                { q: "What is the hybrid content model?", a: "You record some videos yourself, and we use AI for others (e.g., repurposing, quick updates). Requires consent for AI usage." },
                { q: "Is AI content safe for personal branding?", a: "Yes, if done with KYC, signed consent, scope definition, and daily approval gates. We built safeguards specifically for this." },
                { q: "Can I switch between AI, real, and hybrid later?", a: "Yes, but AI mode requires KYC + consent setup first. Switching is possible during monthly reviews." }
            ]
        },
        {
            group: "Lead-to-Meet System",
            icon: <Users size={20} />,
            questions: [
                { q: "What result do I get in Lead-to-Meet System?", a: "A hot lead + booked meeting. We hand over only when the prospect is ready for a closing conversation." },
                { q: "What do you do in the backend?", a: "We do niche-based prospecting, structured outreach, follow-up, basic problem understanding, and qualification—then hand over with context when the meeting is ready." },
                { q: "Do you guarantee a fixed number of meetings?", a: "Outcomes depend on niche, offer clarity, and volume. We scope expectations during setup and improve based on evidence-first review." },
                { q: "Will this feel spammy to prospects?", a: "No. We keep communication respectful and structured, with clear opt-out." },
                { q: "What do I receive at handover?", a: "Prospect details, intent summary, key context, conversation notes, and confirmed meeting details." }
            ]
        },
        {
            group: "Process & Approvals",
            icon: <Clock size={20} />,
            questions: [
                { q: "How does your process start?", a: "We do a scope + setup step where goals, deliverables, and success definitions are finalized." },
                { q: "What are “daily approvals”?", a: "Nothing goes live without your approval. It keeps output brand-safe and controlled." },
                { q: "Do you also do improvement meetings?", a: "Yes. We do bi-weekly or monthly improvement meetings to refine the system using evidence." },
                { q: "Do you provide SOPs and handover docs?", a: "Yes. We provide SOP + handover guidance + logs where needed." }
            ]
        },
        {
            group: "Consent & Safety",
            icon: <ShieldCheck size={20} />,
            questions: [
                { q: "What is your consent-first AI policy?", a: "If AI voice/avatar is involved, we require KYC + signed written consent before any such work begins." },
                { q: "How do you define scope?", a: "Consent scope is defined clearly by platform + duration + formats." },
                { q: "Can a client withdraw consent later?", a: "Yes. Consent can be revoked. We stop usage and follow the agreed handling process." },
                { q: "What’s your data retention policy?", a: "We retain sensitive raw assets for 30 days, then remove them as per policy." },
                { q: "Who owns the final assets?", a: "Client owns final assets. We don’t use your assets to train or support other clients." },
                { q: "Are celebrities or politicians allowed?", a: "No. We don’t do celebrity/politician cloning." }
            ]
        },
        {
            group: "Pricing & Add-ons",
            icon: <IndianRupee size={20} />,
            questions: [
                { q: "Do you show pricing publicly?", a: "Twin Content System pricing is transparent. Lead-to-Meet is custom scoped." },
                { q: "Is there a setup fee?", a: "Yes. One-time setup: ₹5k–₹20k, depending on complexity." },
                { q: "What add-ons are available?", a: "Posting-only, limited social handling, extra shorts/long, repurpose packs, script-only, thumbnail-only." }
            ]
        },
        {
            group: "Payment & Activation",
            icon: <CreditCard size={20} />,
            questions: [
                { q: "How do I pay?", a: "After selecting a plan, you’ll see a payment QR/Barcode page. Scan and complete payment." },
                { q: "How does service activation happen?", a: "After payment, share the payment screenshot on WhatsApp/email. We confirm and activate delivery." },
                { q: "Where can I send the screenshot?", a: "WhatsApp is fastest. Email is also supported." },
                { q: "Do you have a refund policy?", a: "Yes. A short refund policy is shown on the payment page." }
            ]
        },
        {
            group: "Agent (Text + Voice)",
            icon: <Bot size={20} />,
            questions: [
                { q: "What is ShivAstra Agent?", a: "A text + voice assistant that helps with services, FAQs, and policies—and can also answer general questions." },
                { q: "What’s the difference between Site Guide and General Assistant mode?", a: "Site Guide answers using your website content (most accurate). General Assistant is broader and may be less accurate for business-specific details." },
                { q: "Which languages are supported?", a: "User can choose Hindi, Hinglish, or English." }
            ]
        }
    ];

    // Logic: Flatten for search, or just highlight groups?
    // Approach: If searching, expand all groups that match.
    const filteredData = faqData.map(group => {
        const matchingQs = group.questions.filter(q =>
            q.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
            q.a.toLowerCase().includes(searchQuery.toLowerCase())
        );
        return {
            ...group,
            questions: searchQuery ? matchingQs : group.questions,
            hasMatch: matchingQs.length > 0
        };
    }).filter(group => searchQuery ? group.hasMatch : true);

    return (
        <section className="py-24 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 relative z-10">
            <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
                <StandardDotGrid />
            </div>

            <div className="max-w-4xl mx-auto px-4 relative z-10">

                {/* 01 Hero */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 text-xs font-bold uppercase tracking-widest border border-slate-200 dark:border-slate-800 mb-6">
                        <EditableText value={badgeText || defaultBadge} onChange={v => onUpdate?.('badgeText', v)} isEditing={isEditing} />
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
                        <EditableText value={title || defaultTitle} onChange={v => onUpdate?.('title', v)} isEditing={isEditing} />
                    </h2>
                    <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-xl mx-auto">
                        <EditableText value={subtitle || defaultSubtitle} onChange={v => onUpdate?.('subtitle', v)} isEditing={isEditing} />
                    </p>

                    {/* 02 Search */}
                    <div className="max-w-md mx-auto relative mb-6">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search FAQs..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                        />
                    </div>

                    {/* 02b Chips (Only show if not searching) */}
                    {!searchQuery && (
                        <div className="flex flex-wrap justify-center gap-2">
                            {faqData.slice(0, 4).map((g, idx) => (
                                <button key={idx} onClick={() => setOpenGroup(g.group)} className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${openGroup === g.group ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-500 hover:border-blue-400'}`}>
                                    {g.group}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* 03 Accordion Groups */}
                <div className="space-y-4">
                    {filteredData.map((group, groupIdx) => {
                        const isOpen = searchQuery ? true : openGroup === group.group;

                        return (
                            <div key={groupIdx} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm transition-all hover:shadow-md">
                                {/* Group Header */}
                                <button
                                    onClick={() => setOpenGroup(isOpen && !searchQuery ? '' : group.group)}
                                    className="w-full flex items-center justify-between p-6 text-left"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={`p-2 rounded-lg ${isOpen ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                                            {group.icon || <HelpCircle size={20} />}
                                        </div>
                                        <h3 className={`font-bold text-lg ${isOpen ? 'text-blue-600 dark:text-blue-400' : 'text-slate-900 dark:text-white'}`}>
                                            {group.group}
                                        </h3>
                                    </div>
                                    <div className={`text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                                        <ChevronDown size={20} />
                                    </div>
                                </button>

                                {/* Questions List */}
                                <div className={`transition-[max-height] duration-500 ease-in-out overflow-hidden ${isOpen ? 'max-h-[1000px]' : 'max-h-0'}`}>
                                    <div className="px-6 pb-6 pt-0 space-y-4 border-t border-slate-100 dark:border-slate-800/50">
                                        {group.questions.map((item, qIdx) => (
                                            <div key={qIdx} className="pt-4 first:pt-4">
                                                <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm mb-2 flex items-start gap-2">
                                                    <span className="text-blue-500 mt-0.5">•</span> {item.q}
                                                </h4>
                                                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed pl-4 border-l-2 border-slate-100 dark:border-slate-800 ml-1">
                                                    {item.a}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        );
                    })}

                    {filteredData.length === 0 && (
                        <div className="text-center py-12 text-slate-500">
                            No answers found matching &quot;{searchQuery}&quot;. Try a different term.
                        </div>
                    )}
                </div>

                {/* 04 CTA Strip Mid */}
                <div className="mt-16 text-center border-t border-slate-200 dark:border-slate-800 pt-12">
                    <h4 className="font-bold text-xl text-slate-900 dark:text-white mb-6">Still not sure?</h4>
                    <div className="flex justify-center gap-4">
                        <a href={ROUTES.WHATSAPP} className="flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold transition-all hover:-translate-y-0.5">
                            <MessageCircle size={18} /> WhatsApp
                        </a>
                        <button onClick={onContactClick} className="flex items-center gap-2 px-6 py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-white font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                            <Phone size={18} /> Contact Support
                        </button>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default FAQSection;
