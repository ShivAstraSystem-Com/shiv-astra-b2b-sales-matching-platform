"use client";

import React from "react";
import {
    PricingHeroSection,
    SetupFeeStrip,
    PricingTableSection
} from "@/components/sections/restored/pricing-sections";
import {
    FeaturesGridSection,
    FaqSection,
    FinalCtaSection,
    CoreEnginesSection
} from "@/components/sections/restored/home-sections";

// Data from temp_templates/0/components/HomePageContent.tsx (PRICING PACK)
const PRICING_DATA = [
    // 1) Pricing Hero
    {
        id: "pricing_1_01_pricing_hero", sectionType: "pricing_hero",
        badgeText: "TRANSPARENT PRICING • TWIN CONTENT ENGINE",
        title: "Choose your content tier.",
        subtitle: "Clear deliverables. Approval-gated workflow. Brand-safe output—without manual chaos.",
        ctaPrimaryLabel: "Contact",
        ctaSecondaryLabel: "WhatsApp"
    },
    // 2) Setup Fee (One-time)
    {
        id: "pricing_1_02_setup_fee_strip", sectionType: "setup_fee",
        title: "One-time setup (₹5,000 – ₹20,000)",
        items: [
            { itemTitle: "Content pipeline setup (workflow + approvals)" },
            { itemTitle: "Brand alignment (tone, topics)" },
            { itemTitle: "Posting-ready system structure" }
        ]
    },
    // 3) Pricing Table (Main)
    {
        id: "pricing_1_03_pricing_table_main", sectionType: "pricing_table",
        footerNote: "Choose a plan → you’ll get the payment QR page. After payment, share screenshot on WhatsApp/email to activate.",
        items: [
            {
                itemTitle: "Starter", itemValue: "₹12k/mo", itemLink: "Choose Starter",
                itemItems: [
                    "**Monthly Output**", "12 Shorts/mo", "1 Long video/mo",
                    "**Content System**", "Basic Topic Direction", "Scripting Included", "Editing Included", "Captions Included", "Daily Approvals",
                    "**Thumbnails**", "1 per long", "—",
                    "**Publishing**", "Basic Posting", "Basic Platform Format",
                    "**Optimization**", "—", "—",
                    "**Support**", "Standard Priority"
                ]
            },
            {
                itemTitle: "Growth", itemValue: "₹20k/mo", itemLink: "Choose Growth",
                itemItems: [
                    "**Monthly Output**", "20 Shorts/mo", "2 Long videos/mo",
                    "**Content System**", "Better Topic Direction", "Scripting Included", "Editing Included", "Captions Included", "Daily Approvals",
                    "**Thumbnails**", "1 per long", "Bonus thumbnails/mo",
                    "**Publishing**", "Better Posting", "Better Platform Format",
                    "**Optimization**", "—", "Limited Cross-platform",
                    "**Support**", "Faster Priority"
                ]
            },
            {
                itemTitle: "Scale", itemValue: "Talk to us", itemLink: "Talk to us",
                itemItems: [
                    "**Monthly Output**", "30 Shorts/mo", "4 Long videos/mo",
                    "**Content System**", "Priority Topic Direction", "Scripting Included", "Editing Included", "Captions Included", "Daily Approvals",
                    "**Thumbnails**", "2 options per long", "Included (as needed)",
                    "**Publishing**", "Priority Posting", "Priority Platform Format",
                    "**Optimization**", "YouTube SEO Included", "Included Cross-platform",
                    "**Support**", "Priority"
                ]
            }
        ]
    },
    // 4) Add-ons (Grid)
    {
        id: "pricing_1_04_add_ons_grid", sectionType: "features_grid",
        title: "Add-ons & Extras",
        items: [
            { itemTitle: "Posting-only", itemSubtitle: "If you just need us to manage the upload." },
            { itemTitle: "Social Media Handling", itemSubtitle: "Limited engagement and comment management." },
            { itemTitle: "Extra Shorts / Long", itemSubtitle: "Scale up your volume anytime." },
            { itemTitle: "Thumbnail-only Pack", itemSubtitle: "High CTR designs for your existing videos." },
            { itemTitle: "Script-only Pack", itemSubtitle: "Hooks and structures for you to record." },
            { itemTitle: "Repurpose Pack", itemSubtitle: "Turn 1 long video into multiple shorts + text." }
        ]
    },
    // 5) Pricing FAQ
    {
        id: "pricing_1_05_pricing_faq", sectionType: "faq",
        title: "Pricing FAQ",
        items: [
            { itemTitle: "Do you publish without approval?", itemSubtitle: "No. Daily approvals are required before publishing." },
            { itemTitle: "Who owns the final content?", itemSubtitle: "Client owns the final assets. We don’t use your assets for other clients." },
            { itemTitle: "How does activation happen after payment?", itemSubtitle: "After payment, share the screenshot via WhatsApp/email. We confirm and activate delivery." },
            { itemTitle: "Is Lead-to-Meet included in these plans?", itemSubtitle: "No. Lead-to-Meet is a separate engine with custom scope." }
        ]
    },
    // 6) Lead-to-Meet Engine (Small) - Reusing Text Teaser or Core Engines variant?
    // User asked for preview to be EXACT backup. Backup uses `text_teaser` for ID `pricing_1_06_lead_to_meet_small`.
    // Wait, I need text_teaser but `home-sections` has `TextTeaserSection`? Let me check.
    // In `home-sections.tsx` I saw `TextTeaserSection`. I'll use that.
    {
        id: "pricing_1_06_lead_to_meet_small", sectionType: "text_teaser",
        title: "Need meetings instead of more content?",
        subtitle: "Lead-to-Meet Engine is scoped custom to your niche and volume.",
        ctaPrimaryLabel: "Contact",
        ctaSecondaryLabel: "WhatsApp"
    },
    // 7) Final CTA
    {
        id: "pricing_1_07_final_cta", sectionType: "final_cta",
        title: "Tell us your goal. We’ll recommend the right engine.",
        subtitle: "Stop guessing. Start executing with a system.",
        ctaPrimaryLabel: "Contact",
        ctaSecondaryLabel: "WhatsApp"
    }
];

// Import TextTeaserSection if it exists in home-sections, I suspect it does.
import { TextTeaserSection } from "@/components/sections/restored/home-sections";

export default function PaymentOptionsPreviewPage() {
    const [isContactOpen, setIsContactOpen] = React.useState(false);

    const getComponent = (section: any) => {
        const commonProps = {
            ...section,
            onContactClick: () => setIsContactOpen(true)
        };

        switch (section.sectionType) {
            case 'pricing_hero': return <PricingHeroSection {...commonProps} />;
            case 'setup_fee': return <SetupFeeStrip {...commonProps} />;
            case 'pricing_table': return <PricingTableSection {...commonProps} />;
            case 'features_grid': return <FeaturesGridSection {...commonProps} />;
            case 'faq': return <FaqSection {...commonProps} />;
            case 'text_teaser': return <TextTeaserSection {...commonProps} />;
            case 'final_cta': return <FinalCtaSection {...commonProps} />;
            default: return null;
        }
    };

    return (
        <div className="bg-white dark:bg-slate-950 min-h-screen">
            <div className="bg-amber-100 p-2 text-center text-amber-800 font-bold border-b border-amber-200 fixed top-20 left-0 right-0 z-50">
                PREVIEW MODE: PAYMENT OPTIONS
            </div>
            {PRICING_DATA.map(section => (
                <React.Fragment key={section.id}>
                    {getComponent(section)}
                </React.Fragment>
            ))}
        </div>
    );
}
