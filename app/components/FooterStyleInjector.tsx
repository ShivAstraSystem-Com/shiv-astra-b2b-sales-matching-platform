'use client'

import { useTheme } from 'next-themes'
import { useEffect } from 'react'

interface FooterStyleInjectorProps {
    footerBgType?: string
    footerBgLight: string
    footerBgDark: string
    footerBgGradientStartLight?: string
    footerBgGradientEndLight?: string
    footerBgGradientStartDark?: string
    footerBgGradientEndDark?: string
    footerBgGradientVariant?: string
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

export function FooterStyleInjector({
    footerBgType = 'solid',
    footerBgLight,
    footerBgDark,
    footerBgGradientStartLight = '#ffffff',
    footerBgGradientEndLight = '#ffffff',
    footerBgGradientStartDark = '#0f172a',
    footerBgGradientEndDark = '#0f172a',
    footerBgGradientVariant = 'variant1'
}: FooterStyleInjectorProps) {

    // Determine the background value for Light Mode
    const lightBg = footerBgType === 'gradient'
        ? getGradient(footerBgGradientStartLight, footerBgGradientEndLight, footerBgGradientVariant)
        : footerBgLight

    // Determine the background value for Dark Mode
    const darkBg = footerBgType === 'gradient'
        ? getGradient(footerBgGradientStartDark, footerBgGradientEndDark, footerBgGradientVariant)
        : footerBgDark

    return (
        <style jsx global>{`
            :root { --footer-bg: ${lightBg}; }
            .dark { --footer-bg: ${darkBg}; }
        `}</style>
    )
}
