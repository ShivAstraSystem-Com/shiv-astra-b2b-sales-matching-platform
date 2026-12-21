'use client'

interface FontLoaderProps {
    fonts: (string | undefined)[]
}

export function FontLoader({ fonts }: FontLoaderProps) {
    // Filter out undefined, empty, or 'Inter' (default) fonts
    const uniqueFonts = Array.from(new Set(fonts.filter(f => f && f !== 'Inter')));

    if (uniqueFonts.length === 0) return null;

    return (
        <style dangerouslySetInnerHTML={{
            __html: uniqueFonts.map(font =>
                `@import url('https://fonts.googleapis.com/css2?family=${font?.replace(/ /g, '+')}:wght@300;400;500;600;700&display=swap');`
            ).join('\n')
        }} />
    );
}
