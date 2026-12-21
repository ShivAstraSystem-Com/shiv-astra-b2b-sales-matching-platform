"use client";

import React, { useState } from 'react';
import { SectionRenderer } from '@/components/sections/section-renderer';
import { ContactModal } from '@/components/sections/restored/contact-modal';

interface PaymentClientPageProps {
    sections: React.ComponentProps<typeof SectionRenderer>['sections'];
    paymentSettings?: any;
    planContext?: { plan: string | null; service: string | null };
}

export default function PaymentClientPage({ sections, paymentSettings, planContext }: PaymentClientPageProps) {
    const [isContactOpen, setIsContactOpen] = useState(false);

    return (
        <div className="bg-white dark:bg-slate-950 min-h-screen pb-24">
            <SectionRenderer
                sections={sections}
                viewMode="desktop"
                componentProps={{
                    onContactClick: () => setIsContactOpen(true),
                    paymentSettings, // Pass global settings
                    planContext      // Pass context (plan/service)
                }}
            />
            <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
        </div>
    );
}
