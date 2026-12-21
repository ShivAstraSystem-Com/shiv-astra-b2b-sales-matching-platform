
'use client';

import React, { useState } from 'react';
import { ServicesHeroSection, DeepEngineSection, MinimalStripSection } from '@/components/sections/restored/services-sections';
import { QuickDiagnosisSection, ProcessSection, TrustEngineeringSection, FinalCtaSection } from '@/components/sections/restored/home-sections'; // Reused
import { ContactModal } from '@/components/sections/restored/contact-modal';

const SERVICES_DATA = [
    {
        id: "services_1_01_services_hero", sectionType: "services_hero",
        badgeText: "TWO CORE ENGINES • SYSTEM-FIRST • TRUST-FIRST",
        title: "Pick the engine you need.",
        subtitle: "Some teams need consistent content output. Some already have content—but need meetings. We build structured systems that deliver clear outcomes.",
        ctaPrimaryLabel: "Contact",
        ctaSecondaryLabel: "WhatsApp",
        footerNote: "No hype. Clear scope. Approvals included."
    },
    {
        id: "services_1_02_problem_split_bridge", sectionType: "diagnosis",
        title: "What’s your real problem today?",
        leftTitle: "Content is inconsistent (you start, stop, restart)",
        rightTitle: "Content & Ads — but no meetings (follow-up breaks)",
        ctaPrimaryLabel: "Go to Twin Content Engine",
        ctaSecondaryLabel: "Go to Lead-to-Meet Engine"
    },
    {
        id: "services_1_03_engine_1_twin_content_deep", sectionType: "deep_engine",
        title: "Twin Content Engine",
        subtitle: "Script → Record → Edit → Publish — built as a repeatable pipeline.",
        items: [
            {
                itemTitle: "Who it’s for", itemIcon: "users",
                itemItems: ["Founders, personal brands, educators, coaches, creators", "Small teams who want consistent output without chaos"]
            },
            {
                itemTitle: "What’s included (system outcomes)",
                itemItems: ["Content planning + topic direction (structured)", "Scripting (hooks + structure)", "Recording guidance (simple)", "Editing workflow (shorts + long)", "Captions + posting-ready assets", "Daily approvals before publishing (brand-safe)"]
            },
            {
                itemTitle: "Thumbnails (tier-based)",
                itemItems: ["Starter: Long video thumbnail (1)", "Growth: 1 thumbnail per long + bonus thumbnails/month", "Scale: 2 thumbnail options per long (A/B)"]
            },
            {
                itemTitle: "Optional add-ons (paid)",
                itemItems: ["Posting-only", "Social media handling (limited)", "Extra shorts/extra long", "Script-only pack", "Thumbnail-only pack", "Repurpose pack"]
            }
        ]
    },
    {
        id: "services_1_04_engine_2_lead_to_meet_deep", sectionType: "deep_engine",
        title: "Lead-to-Meet Engine",
        subtitle: "Hot leads. Booked meetings. Clear handover to close.",
        items: [
            {
                itemTitle: "The result you get",
                itemItems: ["A booked meeting with an interested prospect", "Lead is already warmed up and aligned for a closing conversation"]
            },
            {
                itemTitle: "What we do (behind the scenes)",
                itemItems: ["Niche-based prospecting aligned to your ICP", "Structured outreach + follow-up until interest is clear", "Qualification + basic problem understanding", "Service details shared responsibly", "Objections handled at a basic level", "Handover only when the meeting is ready"]
            },
            {
                itemTitle: "What you receive (handover pack)",
                itemItems: ["Prospect details", "Context summary (needs + intent)", "Conversation notes", "Meeting link / time confirmation", "Suggested next step for closing"]
            },
            {
                itemTitle: "What we don’t do",
                itemItems: ["We don’t force fake interest", "We don’t send misleading claims", "We keep communication respectful with opt-out clarity"]
            }
        ]
    },
    {
        id: "services_1_05_how_we_work_shared", sectionType: "process",
        title: "How We Work",
        items: [
            { itemValue: 1, itemTitle: "Setup & Scope", itemSubtitle: "Define goals, scope, and success definition" },
            { itemValue: 2, itemTitle: "Build & Run", itemSubtitle: "Structured execution starts" },
            { itemValue: 3, itemTitle: "Daily Approvals", itemSubtitle: "Brand-safe publishing gate" },
            { itemValue: 4, itemTitle: "Reviews & Improvements", itemSubtitle: "Bi-weekly/monthly improvement meetings + evidence-first review" }
        ]
    },
    {
        id: "services_1_06_trust_consent_compact", sectionType: "trust",
        title: "Trust-first by design",
        subtitle: "Built for long-term safety and brand protection.",
        items: [
            { itemTitle: "Disclosure where needed" }, { itemTitle: "Scope defined (platform + duration)" },
            { itemTitle: "Revocation supported" }, { itemTitle: "Data retention: 30 days" },
            { itemTitle: "Ownership/IP stays with client" }, { itemTitle: "Identity safeguards" },
            { itemTitle: "Daily approvals" }, { itemTitle: "KYC level: Standard" }
        ]
    },
    {
        id: "services_1_07_development_minimal_strip", sectionType: "minimal_strip",
        title: "Development (minimal)",
        subtitle: "Need a custom build? We also do structured product delivery: SaaS, white-label, mobile apps, websites, dashboards.",
        ctaPrimaryLabel: "Contact"
    },
    {
        id: "services_1_08_final_cta", sectionType: "final_cta",
        title: "Tell us your goal. We’ll recommend the right engine.",
        subtitle: "Stop guessing. Start executing with a system.",
        ctaPrimaryLabel: "Contact",
        ctaSecondaryLabel: "WhatsApp"
    }
];

export default function ServicesPage() {
    const [isContactOpen, setIsContactOpen] = useState(false);

    return (
        <main className="min-h-screen bg-slate-50 dark:bg-slate-950">
            {/* Render Sections */}
            {SERVICES_DATA.map((section) => {
                const commonProps = {
                    ...section,
                    onContactClick: () => setIsContactOpen(true)
                };

                switch (section.sectionType) {
                    case 'services_hero': return <ServicesHeroSection key={section.id} {...commonProps} />;
                    case 'diagnosis': return <QuickDiagnosisSection key={section.id} {...commonProps} />;
                    case 'deep_engine': return <DeepEngineSection key={section.id} {...commonProps} />;
                    case 'process': return <ProcessSection key={section.id} {...commonProps} />;
                    case 'trust': return <TrustEngineeringSection key={section.id} {...commonProps} />;
                    case 'minimal_strip': return <MinimalStripSection key={section.id} {...commonProps} />;
                    case 'final_cta': return <FinalCtaSection key={section.id} {...commonProps} />;
                    default: return null;
                }
            })}

            <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
        </main>
    );
}
