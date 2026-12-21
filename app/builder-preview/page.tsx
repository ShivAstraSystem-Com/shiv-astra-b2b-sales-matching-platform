'use client'

import { useEffect, useState } from 'react'
import { SectionRenderer } from '@/components/sections/section-renderer'

export default function BuilderPreviewPage() {
    const [sectionData, setSectionData] = useState<any>(null)
    const [theme, setTheme] = useState<'light' | 'dark'>('light')

    useEffect(() => {
        // Listen for messages from the parent builder
        const handleMessage = (event: MessageEvent) => {
            if (event.data.type === 'UPDATE_SECTION') {
                setSectionData(event.data.payload)
            }
            if (event.data.type === 'UPDATE_THEME') {
                setTheme(event.data.payload)
                // Toggle global class
                if (event.data.payload === 'dark') {
                    document.documentElement.classList.add('dark')
                } else {
                    document.documentElement.classList.remove('dark')
                }
            }
        }

        window.addEventListener('message', handleMessage)

        // Notify parent that we are ready
        window.parent.postMessage({ type: 'PREVIEW_READY' }, '*')

        return () => window.removeEventListener('message', handleMessage)
    }, [])


    // Force theme update on mount based on received state
    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark')
        } else {
            document.documentElement.classList.remove('dark')
        }
    }, [theme])

    if (!sectionData) {
        return <div className="flex items-center justify-center h-screen text-gray-400">Loading Preview...</div>
    }

    return (
        <div className={`min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300`}>
            {/* Pass isEditing flag to renderer to enable editable components */}
            <SectionRenderer
                sections={[{ ...sectionData, id: 'preview-section' }]}
                // @ts-ignore - We will modify SectionRenderer to accept this prop
                isEditing={true}
                onUpdate={(sectionId, content) => {
                    window.parent.postMessage({ type: 'UPDATE_CONTENT', payload: content }, '*')
                }}
            />
        </div>
    )
}
