"use client";

import React from "react";
import { FinalCtaSection, FaqSection } from "@/components/sections/restored/home-sections";

// Data from temp_templates/0/components/HomePageContent.tsx
const CONTACT_DATA = {
    cta: {
        id: "home_2_11_final_cta",
        sectionType: "final_cta",
        title: "Ready for calm execution and consistent output?",
        subtitle: "Tell us what you need. We’ll recommend the right engine.",
        ctaPrimaryLabel: "Contact",
        ctaSecondaryLabel: "WhatsApp"
    },
    faq: {
        id: "home_2_10_faq_preview",
        sectionType: "faq",
        title: "Frequently Asked Questions",
        items: [
            { itemTitle: "How long does setup take?", itemSubtitle: "Typically 2-3 weeks for full engine deployment." },
            { itemTitle: "Do I own the content?", itemSubtitle: "Yes, 100% IP ownership stays with you." },
            { itemTitle: "Is KYC mandatory?", itemSubtitle: "Yes, for any AI voice/avatar replication services." },
            { itemTitle: "Can I cancel anytime?", itemSubtitle: "We have standard 30-day notice periods for active engines." },
            { itemTitle: "Do you handle ads?", itemSubtitle: "We focus on organic content systems and outreach, but can integrate with ad teams." },
            { itemTitle: "What platforms do you support?", itemSubtitle: "LinkedIn, Email, Instagram, YouTube, and X." }
        ]
    }
};

export default function ContactPreviewPage() {
    const [isContactOpen, setIsContactOpen] = React.useState(false);

    return (
        <div className="pt-20">
            <div className="bg-amber-100 p-2 text-center text-amber-800 font-bold border-b border-amber-200">
                PREVIEW MODE: CONTACT
            </div>
            <FinalCtaSection
                {...CONTACT_DATA.cta}
                onContactClick={() => setIsContactOpen(true)}
            />
            <FaqSection
                {...CONTACT_DATA.faq}
            />
        </div>
    );
}
