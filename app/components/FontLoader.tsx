'use client'

import { useEffect } from 'react'

export function FontLoader({ fontUrl, fontFamily }: { fontUrl?: string, fontFamily?: string }) {
    if (!fontUrl || !fontFamily) return null

    return (
        <>
            {/* Load Font Resource */}
            <link href={fontUrl} rel="stylesheet" />

            {/* Apply Global Overrides */}
            <style jsx global>{`
                :root {
                    --font-primary: ${fontFamily};
                }
                body, h1, h2, h3, h4, h5, h6, p, a, span, button, input, textarea, select {
                    font-family: var(--font-primary) !important;
                }
            `}</style>
        </>
    )
}
