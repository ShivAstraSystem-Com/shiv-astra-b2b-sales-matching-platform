'use client';

import React from 'react';
import { ContactProvider as ContextProvider, useContact } from '@/app/context/contact-context';
import { ContactModal } from '@/components/sections/restored/contact-modal';

interface ContactProviderProps {
    children: React.ReactNode;
    settings?: any;
}

function ContactModalWrapper({ settings }: { settings: any }) {
    const { isContactOpen, closeContact } = useContact();
    return (
        <ContactModal
            isOpen={isContactOpen}
            onClose={closeContact}
            turnstileEnabled={settings?.turnstileEnabled}
            turnstileSiteKey={settings?.turnstileSiteKey}
        />
    );
}

export function ContactProvider({ children, settings }: ContactProviderProps) {
    return (
        <ContextProvider>
            {children}
            <ContactModalWrapper settings={settings} />
        </ContextProvider>
    );
}
