'use client'

import React from 'react'

export function ThemeInjector({ settings }: { settings: any }) {
    if (!settings) return null

    // Helper to generate CSS variables string
    const generateVars = (mode: 'light' | 'dark') => {
        const prefix = mode === 'light' ? 'light' : 'dark'
        return `
            --background: ${settings[`${prefix}Background`]};
            --foreground: ${settings[`${prefix}Text`]};
            --primary: ${settings[`${prefix}Primary`]};
            --secondary: ${settings[`${prefix}Secondary`]};
            --accent: ${settings[`${prefix}Accent`]};
        `
    }

    return (
        <style jsx global>{`
            :root {
                ${generateVars('light')}
            }

            .dark {
                ${generateVars('dark')}
            }
        `}</style>
    )
}
