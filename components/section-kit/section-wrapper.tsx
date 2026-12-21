'use client'


interface SectionWrapperProps {
    children: React.ReactNode
    style?: any
    fluid?: boolean
    className?: string
}

export function SectionWrapper({ children, style = {}, className, fluid = false }: SectionWrapperProps) {
    // defaults
    const paddingY = style.paddingY !== undefined ? style.paddingY : 16 // * 0.25rem = 4rem default

    // Light Mode Colors
    const bgColorLight = style.backgroundColor || 'transparent'
    const txtColorLight = style.textColor || 'inherit'

    // Dark Mode Colors (Fallback to Light or Intelligent Default)
    const bgColorDark = style.backgroundColorDark || (bgColorLight === '#ffffff' ? '#0f172a' : bgColorLight)
    const txtColorDark = style.textColorDark || (txtColorLight === '#000000' || txtColorLight === '#111827' ? '#ffffff' : txtColorLight)

    const fontFamily = style.fontFamily || 'inter'
    const textAlign = style.textAlign || 'left'
    const bgStyle = style.backgroundStyle || 'solid'

    // Background Logic (Handled via CSS Vars now for Solid)
    let backgroundClass = 'dynamic-section'
    let backgroundStyleObj: React.CSSProperties & Record<string, any> = {
        '--dynamic-bg': bgColorLight,
        '--dynamic-text': txtColorLight,
    }

    // Inject Dark Mode Variables via style tag specific to this section
    // We use a workaround to apply dark mode vars when .dark class is present on body
    // Since we can't easily do clean CSS vars for "if parent is dark" in inline styles without native nesting support or global class strategy.
    // Enhanced Strategy: use CSS variables mapped to light/dark classes in globals? No, these are dynamic per section.
    // Solution: We will pass both light and dark variables, and use a valid CSS strategy:
    // We can set --bg-light and --bg-dark, and then in CSS use light-dark() function (new) or traditional media query/class selector.
    // BETTER: We just inline the logic into the style tag using a unique strategy or simply rely on the fact that 
    // we want to support this fully. 
    // Actually, simplest way for inline dynamic dark mode:
    // .dynamic-section { background-color: var(--bg-light); color: var(--text-light); }
    // .dark .dynamic-section { background-color: var(--bg-dark); color: var(--text-dark); }

    // So we just need to set --bg-light, --bg-dark, --text-light, --text-dark on the element.

    backgroundStyleObj = {
        '--dynamic-bg-light': bgColorLight,
        '--dynamic-bg-dark': bgColorDark,
        '--dynamic-text-light': txtColorLight,
        '--dynamic-text-dark': txtColorDark,
    } as any

    if (bgStyle === 'gradient-blue') {
        backgroundStyleObj.background = `linear-gradient(135deg, ${bgColorLight} 0%, #3b82f6 100%)`
        // Dark mode gradient? Complex. Let's stick to solid for dual tone base for now, or just let gradient override.
    } else if (bgStyle === 'gradient-gold') {
        backgroundStyleObj.background = `linear-gradient(135deg, ${bgColorLight} 0%, #d97706 100%)`
    } else if (bgStyle === 'gradient-cyber') {
        backgroundStyleObj.background = `linear-gradient(135deg, #0f172a 0%, #7c3aed 50%, #06b6d4 100%)`
    } else if (bgStyle === 'glass') {
        backgroundClass += ' backdrop-blur-lg bg-opacity-80 dark:bg-opacity-80'
    }

    // Animation Class
    const animClass = style.animation === 'fade' ? 'animate-in fade-in duration-700' :
        style.animation === 'slide-up' ? 'animate-in fade-in slide-in-from-bottom-8 duration-700' :
            style.animation === 'slide-left' ? 'animate-in fade-in slide-in-from-right-8 duration-700' :
                style.animation === 'zoom-in' ? 'animate-in fade-in zoom-in-95 duration-700' : ''

    // Delay Style
    const animStyle = style.animationDelay ? { animationDelay: `${style.animationDelay}ms` } : {}

    const containerClasses = [
        "relative overflow-hidden transition-colors duration-300",
        fontFamily === 'playfair' ? 'font-serif' : fontFamily === 'roboto' ? 'font-mono' : 'font-sans',
        animClass,
        backgroundClass,
        className
    ].filter(Boolean).join(" ")

    const innerClasses = [
        fluid ? "w-full h-full" : "container mx-auto px-4 relative z-10",
        style.card3D ? "perspective-1000" : ""
    ].filter(Boolean).join(" ")

    return (
        <section
            className={containerClasses}
            style={{
                ...backgroundStyleObj,
                paddingTop: `${paddingY * 4}px`,
                paddingBottom: `${paddingY * 4}px`,
                textAlign: textAlign,
                ...animStyle
            }}
        >
            {/* Golden Sparkles Effect */}
            {style.goldenSparkle && (
                <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
                    <div className="absolute top-0 left-1/4 w-2 h-2 bg-amber-300 rounded-full animate-ping [animation-duration:3s]" />
                    <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 bg-amber-200 rounded-full animate-ping [animation-duration:4s]" />
                    <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-yellow-400/30 rounded-full blur-sm animate-pulse" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(251,191,36,0.05)_100%)]" />
                </div>
            )}

            {/* Neon Glow Effect */}
            {style.neonGlow && (
                <div className="absolute inset-0 pointer-events-none z-0">
                    <div className="absolute -top-20 -left-20 w-96 h-96 bg-purple-500/20 rounded-full blur-[100px]" />
                    <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-[100px]" />
                </div>
            )}

            {/* Content Container */}
            <div className={innerClasses}>
                {style.card3D ? (
                    <div className="transform transition-transform duration-500 hover:rotate-x-2 hover:rotate-y-2 preserve-3d">
                        {children}
                    </div>
                ) : (
                    children
                )}
            </div>

            {/* Floating Shapes */}
            {style.floatingShapes && (
                <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-30">
                    <div className="absolute top-10 left-10 w-20 h-20 border-4 border-white/10 rounded-full animate-[spin_10s_linear_infinite]" />
                    <div className="absolute bottom-20 right-20 w-32 h-32 border-4 border-white/5 rotate-45 animate-[bounce_5s_infinite]" />
                </div>
            )}
        </section>
    )
}
