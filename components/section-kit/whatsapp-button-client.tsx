'use client'

import React, { useEffect, useState } from 'react'
import { getWhatsAppMessage } from '@/app/actions/whatsapp-actions'
import { MessageCircle } from 'lucide-react'

interface WhatsAppButtonProps {
    pageSlug: string
    sectionId: string
    buttonId: string
    label: string
    defaultMessage: string
    className?: string
    icon?: boolean
    children?: React.ReactNode
    number?: string // Override number if specific
}

export function WhatsAppButtonClient({
    pageSlug,
    sectionId,
    buttonId,
    label,
    defaultMessage,
    className,
    icon = true,
    children,
    number = "910000000000"
}: WhatsAppButtonProps) {
    const [message, setMessage] = useState(defaultMessage)
    const key = `${pageSlug}.${sectionId}.${buttonId}`

    useEffect(() => {
        // Register and fetch override
        console.log('[WhatsAppButtonClient] Mounting:', { key, pageSlug, sectionId, label });
        getWhatsAppMessage(key, pageSlug, sectionId, label, defaultMessage)
            .then(override => {
                console.log('[WhatsAppButtonClient] Resolved message:', override);
                if (override) setMessage(override)
            })
            .catch(err => console.error('[WhatsAppButtonClient] Error:', err));
    }, [key, pageSlug, sectionId, label, defaultMessage])

    const href = `https://wa.me/${number}?text=${encodeURIComponent(message)}`

    return (
        <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className={className || "flex items-center justify-center gap-2 px-8 py-4 bg-[var(--matte-green)] hover:bg-[var(--matte-green-hover)] text-white rounded-xl font-bold shadow-sm transition-all text-sm"}
        >
            {icon && <MessageCircle size={20} />}
            {children || "WhatsApp"}
        </a>
    )
}
