import { SmartLink } from '@/components/SmartLink'
import { getFooterSettings } from '@/app/actions'
import { getPages } from '@/app/actions/page-actions'
import { Facebook, Instagram, Linkedin, Github, Youtube, Mail, Phone, MapPin, ArrowRight, Link as LinkIcon } from 'lucide-react'
import { FooterStyleInjector } from './FooterStyleInjector'
import { getWhatsAppLink, WHATSAPP_MESSAGES } from '@/lib/whatsapp'

// Helper to map icon string to Lucide component
const getIcon = (name: string) => {
    const iconProps = { size: 20, strokeWidth: 1.5 }
    const key = name.toLowerCase().replace(/[^a-z0-9]/g, '')

    switch (key) {
        // Major Platforms
        case 'facebook': return <Facebook {...iconProps} />
        case 'twitter':
        case 'x': return (
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l11.733 16h8.05L12.05 4h-8.05zm3.05 2h2.5l7 9.5h-2.5l-7-9.5z" /></svg>
        )
        case 'instagram': return <Instagram {...iconProps} />
        case 'linkedin': return <Linkedin {...iconProps} />
        case 'youtube': return <Youtube {...iconProps} />
        case 'github': return <Github {...iconProps} />
        case 'whatsapp': return (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21l1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z" /></svg>
        )
        case 'discord': return (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="12" r="1" /><circle cx="15" cy="12" r="1" /><path d="M7.5 7.5c3.5-1 5.5-1 9 0" /><path d="M7 16.5c3.5 1 5.5 1 9 0" /><path d="M2 12h.01" /></svg>
        )
        case 'pinterest': return (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
        )
        case 'telegram': return (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></svg>
        )
        case 'threads': return (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12a7 7 0 1 0-7 7A7 7 0 0 0 19 12z" /><path d="M12 12a3 3 0 1 0 3 3" /></svg>
        )

        // Tech & Community
        case 'producthunt': return (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M10 8h4a2 2 0 0 1 0 4h-4v-4z" /><path d="M10 12v4" /></svg>
        )
        case 'reddit': return (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M17 13c0 1.6-2.2 3.1-5 3.1s-5-1.5-5-3.1" /><path d="M17 9a2 2 0 1 0-2 2h-6a2 2 0 1 0-2-2" /></svg>
        )
        case 'indiehackers': return (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16v16H4z" /><path d="M9 9v6" /><path d="M15 9v6" /><path d="M9 12h6" /></svg>
        )
        case 'devto': return (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 7.5V17a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7.5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z" /><path d="M6 15V9" /><path d="M18 9v6" /><path d="M10 15V9l4 4" /></svg>
        )
        case 'medium': return (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="6.5" cy="12" r="4.5" /><circle cx="15.5" cy="12" r="2.5" /><circle cx="20.5" cy="12" r="1" /></svg>
        )
        case 'hackernews': return (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="4" /><path d="M8 8l4 6 4-6" /><path d="M12 14v4" /></svg>
        )

        // Google Ecosystem
        case 'googlebusiness': return (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18" /><path d="M5 21V7l8-4 8 4v14" /><path d="M10 11v4" /><path d="M14 11v4" /></svg>
        )
        case 'googledevelopers': return (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>
        )
        case 'googlecloud': return (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17.5 19c-1.5 0-3-1-3.5-2.5 0-2 1.5-3.5 3.5-3.5h.5s-.5-3 2-3c1.5 0 2.5 1 2.5 3s-1 3.5-3.5 3.5" /><path d="M5 19c1.5 0 3-1 3.5-2.5 0-2-1.5-3.5-3.5-3.5H4.5s.5-3-2-3c-1.5 0-2.5 1-2.5 3s1 3.5 3.5 3.5" /><path d="M12 12c-2 0-3.5-1.5-3.5-3.5S10 5 12 5s3.5 1.5 3.5 3.5-1.5 3.5-3.5 3.5z" /></svg>
        )
        case 'gemini': return (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3c7.2 0 9 1.8 9 9s-1.8 9-9 9-9-1.8-9-9 1.8-9 9-9" /></svg>
        )

        // Community & Startup
        case 'skool': return (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 14a4 4 0 1 1 4-4 4 4 0 0 1-4 4z" /></svg>
        )
        case 'circle': return (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" /></svg>
        )
        case 'mightynetworks': return (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16v16H4z" /><path d="M8 8l8 8" /><path d="M16 8l-8 8" /></svg>
        )
        case 'slack': return (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="13" y="2" width="3" height="8" rx="1.5" /><path d="M19 10a3 3 0 1 1-3-3" /><rect x="5" y="19" width="8" height="3" rx="1.5" /><path d="M10 22a3 3 0 1 1 3-3" /><path d="M5 14a3 3 0 1 1 3 3" /><rect x="2" y="11" width="8" height="3" rx="1.5" /><path d="M14 5a3 3 0 1 1-3-3" /><rect x="11" y="2" width="3" height="8" rx="1.5" /></svg>
        )
        case 'nasscom': return (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 22V7l8-5 8 5v15" /><path d="M12 2v20" /></svg>
        )
        case 'tie': return (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M8 12h8" /><path d="M12 8v8" /></svg>
        )
        case 'wefoundercircle': return (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><circle cx="12" cy="10" r="3" /></svg>
        )

        default: return <LinkIcon size={20} />
    }
}

export async function Footer() {
    const isBuild = process.env.NEXT_PHASE === 'phase-production-build' || process.env.npm_lifecycle_event === 'build';
    if (isBuild) return <footer className="py-12 w-full bg-slate-50 dark:bg-slate-900 border-t mt-auto"></footer>;

    const [settingsRaw, allPages] = await Promise.all([getFooterSettings(), getPages()])
    const settings: any = settingsRaw

    // Resolve Page Links (Preserving Order from stored ID array) or Custom Link Objects
    const resolveLinks = (items: any[]) => {

        return items.map((item: any) => {
            // Case 1: Item is a Page ID (String)
            if (typeof item === 'string') {
                const page = allPages.find(p => p.id === item)
                if (!page) return null
                return {
                    id: page.id,
                    label: page.title,
                    href: `/${page.slug}`,
                    isExternal: false
                }
            }

            // Case 2: Item is a Custom Object
            if (typeof item === 'object') {
                // Pass through subheading objects
                if (item.type === 'subheading') {
                    return item
                }

                return {
                    id: item.url || item.value, // Key fallback
                    label: item.label,
                    href: item.value || item.url || '#',
                    isExternal: true
                }
            }
            return null
        }).filter(Boolean)
    }

    const col2Links = resolveLinks(settings.column2Pages as any[])
    const col3Links = resolveLinks(settings.column3Pages as any[])
    const col4Links = resolveLinks(settings.column4Pages as any[])

    // Column Config
    const config = (settings.columnConfig as any) || { col1: 40, col2: 20, col3: 20, col4: 20 }

    // Font Mapper
    const getFontClass = (font: string) => {
        switch (font) {
            case 'cinzel': return 'font-cinzel';
            case 'playfair': return 'font-playfair';
            case 'orbitron': return 'font-orbitron';
            case 'great-vibes': return 'font-great-vibes';
            default: return ''; // Default Inter
        }
    }
    const brandFontClass = getFontClass(settings.companyNameFont || 'inter')

    // Helper to render company name parts (Dual Tone)
    const renderCompanyName = () => (
        <div className={`font-bold text-2xl flex gap-1 items-center ${brandFontClass}`} style={{ fontFamily: 'var(--brand-font)' }}>
            <span className="dark:hidden" style={{ color: settings.companyColor1Light }}>{settings.companyNamePart1}</span>
            <span className="hidden dark:inline" style={{ color: settings.companyColor1Dark }}>{settings.companyNamePart1}</span>

            <span className="dark:hidden" style={{ color: settings.companyColor2Light }}>{settings.companyNamePart2}</span>
            <span className="hidden dark:inline" style={{ color: settings.companyColor2Dark }}>{settings.companyNamePart2}</span>

            <span className="dark:hidden" style={{ color: settings.companyColor3Light }}>{settings.companyNamePart3}</span>
            <span className="hidden dark:inline" style={{ color: settings.companyColor3Dark }}>{settings.companyNamePart3}</span>
        </div>
    )

    const socialLinks = (settings.socialLinks as any[]) || []
    const bottomSocialLinks = (settings.bottomSocialLinks as any[]) || []

    return (
        <footer
            className="pt-20 pb-10 relative overflow-hidden transition-colors duration-300"
            style={{ backgroundColor: 'var(--footer-bg, hsl(var(--background)))' }}
        >
            <FooterStyleInjector
                footerBgType={settings.footerBgType}
                footerBgLight={settings.footerBgLight || '#ffffff'}
                footerBgDark={settings.footerBgDark || '#0f172a'}
                footerBgGradientStartLight={settings.footerBgGradientStartLight}
                footerBgGradientEndLight={settings.footerBgGradientEndLight}
                footerBgGradientStartDark={settings.footerBgGradientStartDark}
                footerBgGradientEndDark={settings.footerBgGradientEndDark}
                footerBgGradientVariant={settings.footerBgGradientVariant}
            />
            <div className="container px-4 md:px-6 mx-auto">
                <div className="flex flex-wrap" style={{ gap: '0' }}>

                    {/* COLUMN 1: BRANDING & CONTACT */}
                    <div style={{ flexBasis: `${config.col1}%` }} className="min-w-[300px] pr-12 mb-12 flex-grow">
                        <div className="flex items-center gap-4 mb-6">
                            {/* Dual Theme Logo Support */}
                            {settings.logoUrl && (
                                <img
                                    src={settings.logoUrl}
                                    alt="Logo"
                                    className={`h-12 w-auto object-contain ${config.logoDark ? 'dark:hidden' : ''}`}
                                />
                            )}
                            {config.logoDark && (
                                <img
                                    src={config.logoDark}
                                    alt="Logo"
                                    className="h-12 w-auto object-contain hidden dark:block"
                                />
                            )}
                            {renderCompanyName()}
                        </div>

                        {settings.description && (
                            <p className="text-muted-foreground mb-8 leading-relaxed max-w-sm">
                                {settings.description}
                            </p>
                        )}

                        <div className="space-y-4 mb-8">
                            {settings.contactEmail && (
                                <a href={`mailto:${settings.contactEmail}`} className="flex items-center gap-3 text-sm text-foreground hover:text-[var(--matte-gold)] transition-colors font-medium group">
                                    <div className="w-10 h-10 rounded-full border border-gray-200 dark:border-gray-800 flex items-center justify-center text-gray-500 dark:text-gray-400 group-hover:border-[var(--matte-gold)] group-hover:text-[var(--matte-gold)] transition-all bg-transparent"><Mail size={16} /></div>
                                    {settings.contactEmail}
                                </a>
                            )}
                            {settings.contactPhone && (
                                <a href={`tel:${settings.contactPhone}`} className="flex items-center gap-3 text-sm text-foreground hover:text-[var(--matte-gold)] transition-colors font-medium group">
                                    <div className="w-10 h-10 rounded-full border border-gray-200 dark:border-gray-800 flex items-center justify-center text-gray-500 dark:text-gray-400 group-hover:border-[var(--matte-gold)] group-hover:text-[var(--matte-gold)] transition-all bg-transparent"><Phone size={16} /></div>
                                    {settings.contactPhone}
                                </a>
                            )}
                            {settings.contactAddress && (
                                <a
                                    href={settings.addressMapUrl || '#'}
                                    target={settings.addressMapUrl ? "_blank" : "_self"}
                                    rel="noopener noreferrer"
                                    className="flex items-start gap-3 text-sm text-foreground hover:text-[var(--matte-gold)] transition-colors font-medium group"
                                >
                                    <div className="w-10 h-10 flex-shrink-0 rounded-full border border-gray-200 dark:border-gray-800 flex items-center justify-center text-gray-500 dark:text-gray-400 group-hover:border-[var(--matte-gold)] group-hover:text-[var(--matte-gold)] transition-all bg-transparent"><MapPin size={16} /></div>
                                    <span className="pt-2">{settings.contactAddress}</span>
                                </a>
                            )}
                        </div>

                        {/* Social Icons (Always Visible in Column 1) */}
                        {socialLinks.length > 0 && (
                            <div className="flex gap-3 mt-6">
                                <div className="flex gap-3 mt-6">
                                    {socialLinks.map((link: any, i: number) => (
                                        <a key={i} href={link.platform === 'whatsapp' ? getWhatsAppLink(WHATSAPP_MESSAGES.GENERAL) : link.url} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-gray-200 dark:border-gray-800 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:border-[var(--matte-gold)] hover:text-[var(--matte-gold)] transition-all duration-300">
                                            {getIcon(link.platform)}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* COLUMN 2: NAVIGATION */}
                    <div style={{ flexBasis: `${config.col2}%` }} className="min-w-[200px] mb-12 flex-grow">
                        <h4 className="font-bold text-lg mb-6">{settings.column2Heading || 'Explore'}</h4>
                        <nav aria-label={settings.column2Heading || 'Explore'}>
                            <ul className="space-y-4">
                                {col2Links.map((link: any, i: number) => (
                                    <li key={link.id || i}>
                                        {link.type === 'subheading' ? (
                                            <h5 className="font-bold text-foreground mt-6 mb-2 text-[15px] select-none">
                                                {link.label || link.value}
                                            </h5>
                                        ) : (
                                            <SmartLink
                                                href={link.href || '#'}
                                                target={link.isExternal ? '_blank' : undefined}
                                                className="text-muted-foreground hover:text-[var(--matte-gold)] transition-colors block text-[15px]"
                                            >
                                                {link.label}
                                            </SmartLink>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </div>

                    {/* COLUMN 4: RESOURCES */}
                    <div style={{ flexBasis: `${config.col4 || 20}%` }} className="min-w-[200px] mb-12 flex-grow">
                        <h4 className="font-bold text-lg mb-6">{settings.column4Heading || 'Resources'}</h4>
                        <nav aria-label={settings.column4Heading || 'Resources'}>
                            <ul className="space-y-4">
                                {col4Links.map((link: any, i: number) => (
                                    <li key={link.id || i}>
                                        {link.type === 'subheading' ? (
                                            <h5 className="font-bold text-foreground mt-6 mb-2 text-[15px] select-none">
                                                {link.label || link.value}
                                            </h5>
                                        ) : (
                                            <SmartLink
                                                href={link.href || '#'}
                                                target={link.isExternal ? '_blank' : undefined}
                                                className="text-muted-foreground hover:text-[var(--matte-gold)] transition-colors block text-[15px]"
                                            >
                                                {link.label}
                                            </SmartLink>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </div>

                    {/* COLUMN 3: COMMUNITY & LINKS */}
                    <div style={{ flexBasis: `${config.col3}%` }} className="min-w-[200px] mb-12 flex-grow">
                        <h4 className="font-bold text-lg mb-6">{settings.column3Heading || 'Community'}</h4>
                        <nav aria-label={settings.column3Heading || 'Community'}>
                            <ul className="space-y-4 mb-8">
                                {col3Links.map((link: any, i: number) => (
                                    <li key={link.id || i}>
                                        {link.type === 'subheading' ? (
                                            <h5 className="font-bold text-foreground mt-6 mb-2 text-[15px] select-none">
                                                {link.label || link.value}
                                            </h5>
                                        ) : (
                                            <SmartLink
                                                href={link.href || '#'}
                                                target={link.isExternal ? '_blank' : undefined}
                                                className="text-muted-foreground hover:text-[var(--matte-gold)] transition-colors block text-[15px]"
                                            >
                                                {link.label}
                                            </SmartLink>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </nav>

                        {/* Community Button Widget (Simplified) */}
                        <div className="">
                            <a
                                href={settings.communityUrl || '#'}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full bg-black hover:bg-[var(--matte-gold)] hover:text-black dark:bg-[var(--matte-gold)] dark:text-black text-white py-3 px-4 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-[var(--matte-gold)]/25"
                            >
                                Join Community <ArrowRight size={16} />
                            </a>
                        </div>

                        {/* Social Icons (Dynamic Position: Column 3) */}
                        {socialLinks.length > 0 && settings.socialBottomPosition === 'column3' && (
                            <div className="flex gap-3 mt-6 justify-start">
                                {socialLinks.map((link: any, i: number) => (
                                    <a key={i} href={link.url} target="_blank" rel="noopener noreferrer" title={`${link.platform} link`} className="w-10 h-10 rounded-full border border-gray-200 dark:border-gray-800 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:border-[var(--matte-gold)] hover:text-[var(--matte-gold)] transition-all duration-300">
                                        {getIcon(link.platform)}
                                    </a>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* BIG TEXT SECTION */}
                <div className="mt-8 border-t border-gray-100 dark:border-gray-800 pt-12 pb-12">
                    {settings.bottomText && (
                        <div className="w-full text-center overflow-hidden">
                            <h1 className="text-[16vw] leading-none font-black tracking-tighter text-foreground/5 select-none transition-colors duration-300">
                                {settings.bottomText || 'SHIVASTRA'}
                            </h1>
                        </div>
                    )}
                </div>


                {/* BOTTOM BAR */}
                <div className="border-t border-gray-100 dark:border-gray-800 pt-8 flex flex-col md:flex-row items-center gap-6 relative">

                    {/* Copyright Text */}
                    <div className={`text-sm text-muted-foreground font-medium md:flex-1 ${settings.copyrightAlign === 'center' ? 'text-center md:mx-auto' :
                        settings.copyrightAlign === 'right' ? 'text-right md:ml-auto md:mr-0' :
                            'text-left md:mr-auto'
                        } ${settings.copyrightAlign === 'center' && settings.socialBottomPosition === 'center' ? 'order-2' : ''}`}>
                        {settings.copyrightText || `© ${new Date().getFullYear()} ShivAstra System. All rights reserved.`}
                    </div>

                    {/* Bottom Social Icons */}
                    {settings.socialBottomPosition && settings.socialBottomPosition !== 'hidden' && bottomSocialLinks.length > 0 && (
                        <div className={`flex gap-4 ${settings.socialBottomPosition === 'center' ? 'md:mx-auto order-3' :
                            settings.socialBottomPosition === 'left' ? 'md:mr-auto order-1 md:order-first' :
                                'md:ml-auto order-3 md:order-last'
                            } ${settings.copyrightAlign === 'center' ? 'md:absolute md:right-0' : ''}`}>
                            {bottomSocialLinks.map((link: any, i: number) => (
                                <a key={i} href={link.platform === 'whatsapp' ? getWhatsAppLink(WHATSAPP_MESSAGES.GENERAL) : link.url} target="_blank" rel="noopener noreferrer" title={`${link.platform} link`} className="text-muted-foreground hover:text-primary transition-colors">
                                    {getIcon(link.platform)}
                                </a>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </footer>
    )
}
