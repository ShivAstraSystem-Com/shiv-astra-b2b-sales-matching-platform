"use client";

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SmartLink } from '@/components/SmartLink';
import { ThemeToggle } from './ThemeToggle';
import { HeaderStyleInjector } from './HeaderStyleInjector';
import { FontLoader } from './FontLoader';
import { ROUTES } from '@/lib/routes';
import { getWhatsAppLink, WHATSAPP_MESSAGES } from '@/lib/whatsapp';

export function HeaderClient({ settings, menuData }: { settings: any, menuData: any[] }) {
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    // Determine alignment classes
    let navClass = "flex-1 flex justify-end";
    if (settings.menuAlignment === 'left') navClass = "flex-1 flex justify-start";
    if (settings.menuAlignment === 'center') navClass = "flex-1 flex justify-center";

    return (
        <header
            className="sticky top-0 z-50 w-full border-b backdrop-blur supports-[backdrop-filter]:bg-opacity-90 transition-colors duration-300"
            style={{
                backgroundColor: 'var(--header-bg)',
                borderColor: 'rgba(255,255,255,0.1)'
            }}
        >
            <HeaderStyleInjector
                headerBgType={settings.headerBgType}
                headerBgLight={settings.headerBgLight || '#ffffff'}
                headerBgDark={settings.headerBgDark || '#0f172a'}
                headerBgGradientStartLight={settings.headerBgGradientStartLight}
                headerBgGradientEndLight={settings.headerBgGradientEndLight}
                headerBgGradientStartDark={settings.headerBgGradientStartDark}
                headerBgGradientEndDark={settings.headerBgGradientEndDark}
                headerBgGradientVariant={settings.headerBgGradientVariant}
            />
            <FontLoader
                fontUrl={settings.customFontUrl}
                fontFamily={settings.customFontFamily}
            />

            <div className="container flex h-16 items-center px-4 md:px-6 gap-6 justify-between">

                {/* Logo & Company Name */}
                <SmartLink href={ROUTES.HOME} className="flex items-center gap-2 flex-shrink-0">
                    <div className="relative h-8 w-auto min-w-[32px]">
                        {settings.logoLight && (
                            <img src={settings.logoLight} alt="Logo" className="h-8 w-auto dark:hidden" />
                        )}
                        {settings.logoDark && (
                            <img src={settings.logoDark} alt="Logo" className="h-8 w-auto hidden dark:block" />
                        )}
                    </div>

                    <div className="font-bold text-lg leading-none hidden lg:flex gap-1 select-none" style={{ fontFamily: 'var(--brand-font)' }}>
                        <span className="dark:hidden" style={{ color: settings.companyColor1Light }}>{settings.companyNamePart1}</span>
                        <span className="hidden dark:inline" style={{ color: settings.companyColor1Dark }}>{settings.companyNamePart1}</span>

                        <span className="dark:hidden" style={{ color: settings.companyColor2Light }}>{settings.companyNamePart2}</span>
                        <span className="hidden dark:inline" style={{ color: settings.companyColor2Dark }}>{settings.companyNamePart2}</span>

                        <span className="dark:hidden" style={{ color: settings.companyColor3Light }}>{settings.companyNamePart3}</span>
                        <span className="hidden dark:inline" style={{ color: settings.companyColor3Dark }}>{settings.companyNamePart3}</span>
                    </div>
                </SmartLink>

                {/* Desktop Navigation */}
                <nav className={`${navClass} hidden md:flex min-w-0`}>
                    <ul className="flex gap-1 items-center justify-center whitespace-nowrap">
                        {menuData.map((item: any) => {
                            const label = item.label || item.title
                            const href = item.value || (item.slug === 'home' ? ROUTES.HOME : `/${item.slug}`)
                            const hasChildren = item.children && item.children.length > 0

                            return (
                                <li key={item.id} className="relative group px-1">
                                    <SmartLink
                                        href={href}
                                        className="px-4 py-2 text-sm font-medium transition-all duration-300 rounded-full hover:bg-accent/50 hover:text-accent-foreground flex items-center gap-1.5 opacity-80 hover:opacity-100 group-hover:bg-accent/50 cursor-pointer"
                                    >
                                        {label}
                                        {hasChildren && (
                                            <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:rotate-180 opacity-60"><path d="m6 9 6 6 6-6" /></svg>
                                        )}
                                    </SmartLink>

                                    {/* Glassmorphism Dropdown - THEME FIXED */}
                                    {hasChildren && (
                                        <div className="absolute left-1/2 -translate-x-1/2 top-full pt-4 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50">
                                            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl shadow-black/10 p-2 overflow-hidden">
                                                <div className="relative flex flex-col gap-1">
                                                    {item.children.map((child: any) => (
                                                        <SmartLink
                                                            key={child.id}
                                                            href={child.value || '#'}
                                                            className="block px-4 py-2.5 text-sm font-medium text-foreground/80 hover:text-primary hover:bg-black/5 dark:hover:bg-white/10 rounded-xl transition-colors duration-200"
                                                        >
                                                            {child.label}
                                                        </SmartLink>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </li>
                            )
                        })}
                    </ul>
                </nav>

                {/* Actions & Mobile Toggle */}
                <div className="flex-shrink-0 flex items-center gap-4">
                    {/* CTA Button */}
                    {settings.ctaText && (
                        <SmartLink
                            href={
                                settings.ctaLinkType === 'tel' ? `tel:${settings.ctaLinkValue}` :
                                    settings.ctaLinkType === 'mailto' ? `mailto:${settings.ctaLinkValue}` :
                                        settings.ctaLinkType === 'whatsapp' ? getWhatsAppLink(WHATSAPP_MESSAGES.GENERAL) :
                                            settings.ctaLinkValue || '#'
                            }
                            className="hidden sm:inline-flex bg-[var(--matte-gold)] text-black hover:bg-[var(--matte-gold-hover)] hover:shadow-[var(--matte-gold)]/20 h-10 px-6 py-2 items-center justify-center whitespace-nowrap rounded-lg text-sm font-bold shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                        >
                            {settings.ctaText}
                        </SmartLink>
                    )}

                    <ThemeToggle />

                    {/* Mobile Hamburger */}
                    <button
                        className="md:hidden p-2 text-foreground/80 hover:text-foreground transition-colors"
                        onClick={() => setIsMobileOpen(!isMobileOpen)}
                        aria-label="Toggle menu"
                    >
                        {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isMobileOpen && (
                <div className="md:hidden absolute top-16 left-0 right-0 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl border-t border-b border-white/10 shadow-2xl p-6 flex flex-col gap-4 animate-in slide-in-from-top-4 duration-200 h-[calc(100vh-4rem)] overflow-y-auto">
                    {menuData.map((item: any) => {
                        const href = item.value || (item.slug === 'home' ? ROUTES.HOME : `/${item.slug}`)
                        const hasChildren = item.children && item.children.length > 0
                        return (
                            <div key={item.id} className="flex flex-col gap-2">
                                <SmartLink
                                    href={href}
                                    onClick={() => setIsMobileOpen(false)}
                                    className="text-lg font-semibold text-foreground/90 hover:text-primary transition-colors py-2"
                                >
                                    {item.label}
                                </SmartLink>
                                {hasChildren && (
                                    <div className="pl-4 flex flex-col gap-2 border-l border-white/10 ml-2">
                                        {item.children.map((child: any) => (
                                            <SmartLink
                                                key={child.id}
                                                href={child.value || '#'}
                                                onClick={() => setIsMobileOpen(false)}
                                                className="text-base text-muted-foreground hover:text-primary transition-colors py-1"
                                            >
                                                {child.label}
                                            </SmartLink>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )
                    })}
                    {settings.ctaText && (
                        <div className="mt-4 pt-4 border-t border-white/10">
                            <SmartLink
                                href={
                                    settings.ctaLinkType === 'tel' ? `tel:${settings.ctaLinkValue}` :
                                        settings.ctaLinkType === 'mailto' ? `mailto:${settings.ctaLinkValue}` :
                                            settings.ctaLinkType === 'whatsapp' ? getWhatsAppLink(WHATSAPP_MESSAGES.GENERAL) :
                                                settings.ctaLinkValue || '#'
                                }
                                onClick={() => setIsMobileOpen(false)}
                                className="w-full bg-[var(--matte-gold)] text-black hover:bg-[var(--matte-gold-hover)] h-12 flex items-center justify-center rounded-xl font-bold text-lg shadow-lg"
                            >
                                {settings.ctaText}
                            </SmartLink>
                        </div>
                    )}
                </div>
            )}
        </header>
    );
}
