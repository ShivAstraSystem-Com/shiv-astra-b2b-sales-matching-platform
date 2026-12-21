'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { getIntegrationSettings } from '@/app/actions/integration-actions'

type WhatsAppSettings = {
    waDefaultNumber: string
    waMessageTemplate: string
    waOpenInNewTab: boolean
    waUrlFormat: string
    waGlobalEnabled: boolean
}

type WhatsAppContextType = {
    settings: WhatsAppSettings | null
    loading: boolean
}

const WhatsAppContext = createContext<WhatsAppContextType>({
    settings: null,
    loading: true
})

export const useWhatsApp = () => useContext(WhatsAppContext)

export function WhatsAppProvider({ children, initialSettings }: { children: React.ReactNode, initialSettings?: WhatsAppSettings }) {
    const [settings, setSettings] = useState<WhatsAppSettings | null>(initialSettings || null)
    const [loading, setLoading] = useState(!initialSettings)

    useEffect(() => {
        if (!settings) {
            getIntegrationSettings().then(res => {
                if (res.settings) {
                    setSettings({
                        waDefaultNumber: res.settings.waDefaultNumber || '',
                        waMessageTemplate: res.settings.waMessageTemplate || '',
                        waOpenInNewTab: res.settings.waOpenInNewTab ?? true,
                        waUrlFormat: res.settings.waUrlFormat || 'wa.me',
                        waGlobalEnabled: res.settings.waGlobalEnabled ?? true
                    })
                }
                setLoading(false)
            }).catch(() => setLoading(false))
        }
    }, [])

    return (
        <WhatsAppContext.Provider value={{ settings, loading }}>
            {children}
        </WhatsAppContext.Provider>
    )
}
