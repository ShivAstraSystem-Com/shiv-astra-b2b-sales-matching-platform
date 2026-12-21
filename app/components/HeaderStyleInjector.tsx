'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'

interface HeaderStyleInjectorProps {
    headerBgType?: string
    headerBgLight: string
    headerBgDark: string
    headerBgGradientStartLight?: string
    headerBgGradientEndLight?: string
    headerBgGradientStartDark?: string
    headerBgGradientEndDark?: string
    headerBgGradientVariant?: string
}

const getGradient = (start: string, end: string, variant: string) => {
    switch (variant) {
        case 'variant1': return `linear-gradient(to right, ${start}, ${end})`;
        case 'variant2': return `linear-gradient(to bottom, ${start}, ${end})`;
        case 'variant3': return `linear-gradient(45deg, ${start}, ${end})`;
        case 'variant4': return `radial-gradient(circle at center, ${start}, ${end})`;
        case 'variant5': return `linear-gradient(-45deg, ${start}, ${end})`;
        default: return `linear-gradient(to right, ${start}, ${end})`;
    }
}

export function HeaderStyleInjector({
    headerBgType = 'solid',
    headerBgLight,
    headerBgDark,
    headerBgGradientStartLight = '#ffffff',
    headerBgGradientEndLight = '#ffffff',
    headerBgGradientStartDark = '#0f172a',
    headerBgGradientEndDark = '#0f172a',
    headerBgGradientVariant = 'variant1'
}: HeaderStyleInjectorProps) {

    // Determine the background value for Light Mode
    const lightBg = headerBgType === 'gradient'
        ? getGradient(headerBgGradientStartLight, headerBgGradientEndLight, headerBgGradientVariant)
        : headerBgLight

    // Determine the background value for Dark Mode
    const darkBg = headerBgType === 'gradient'
        ? getGradient(headerBgGradientStartDark, headerBgGradientEndDark, headerBgGradientVariant)
        : headerBgDark

    return (
        <style jsx global>{`
            :root { --header-bg: ${lightBg}; }
            .dark { --header-bg: ${darkBg}; }
        `}</style>
    )
}

function useThemeInterceptor() {
    return { message: "ok" }
}
