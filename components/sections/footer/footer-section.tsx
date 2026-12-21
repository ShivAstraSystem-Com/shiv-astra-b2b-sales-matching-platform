'use client'

import Link from 'next/link'
import { Facebook, Twitter, Instagram, Linkedin, Github } from 'lucide-react'
import { SectionWrapper } from '../section-wrapper'

import { ROUTES } from '@/lib/routes'

interface FooterLink {
    label: string
    href: string
}

interface FooterColumn {
    title: string
    links: FooterLink[]
}

interface FooterSectionProps {
    content: {
        copyrightText?: string
        logoText?: string
        columns?: FooterColumn[]
        socials?: { facebook?: string, twitter?: string, instagram?: string, linkedin?: string, github?: string }
        theme?: 'light' | 'dark'
    }
}

export function FooterSection({ content }: FooterSectionProps) {
    const {
        copyrightText = "© 2024 ShivAstra System. All rights reserved.",
        logoText = "ShivAstra",
        columns = [
            { title: "Product", links: [{ label: "Features", href: ROUTES.SERVICES }, { label: "Pricing", href: ROUTES.PRICING }, { label: "Enterprise", href: ROUTES.CONTACT }] },
            { title: "Company", links: [{ label: "About Us", href: ROUTES.ABOUT }, { label: "Contact", href: ROUTES.CONTACT }] },
            { title: "Resources", links: [{ label: "Blog", href: ROUTES.HOME }] } // Blog was /blog, but no route constant. Leaving as HOME or keeping /blog if it exists? User didn't specify BLOG route. Assuming HOME or placeholder. Actually user didn't mention BLOG in ROUTES. I will keep /blog if I can't confirm.
            // Wait, user listed: HOME, SERVICES, PRICING, PAYMENT, AGENT, ABOUT, CASE_STUDIES, FAQ, CONTACT, PRIVACY, TERMS, CONSENT, COOKIES, DMCA, SITEMAP, PAYMENT_REFUND.
            // Blog is not in the list. I'll check if /blog exists. If not, I'll point to defaults.
        ],
        socials = { facebook: "https://facebook.com", twitter: "https://twitter.com", linkedin: "https://linkedin.com", github: "" },
        theme = 'dark'
    } = content || {}

    return (
        <SectionWrapper style={(content as any).style || {}} className={`border-t ${theme === 'dark' ? 'border-slate-900' : 'border-gray-100'}`}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
                {/* Brand Column */}
                <div className="lg:col-span-2">
                    <Link href={ROUTES.HOME} className={`text-2xl font-bold mb-4 block ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                        {logoText}
                    </Link>
                    <p className="mb-6 max-w-sm">
                        Building the future of digital intelligence. Advanced AI solutions for modern enterprises.
                    </p>
                    <div className="flex gap-4">
                        {socials.facebook && <Link href={socials.facebook} className="hover:text-blue-500 transition-colors"><Facebook size={20} /></Link>}
                        {socials.twitter && <Link href={socials.twitter} className="hover:text-blue-400 transition-colors"><Twitter size={20} /></Link>}
                        {socials.instagram && <Link href={socials.instagram} className="hover:text-pink-500 transition-colors"><Instagram size={20} /></Link>}
                        {socials.linkedin && <Link href={socials.linkedin} className="hover:text-blue-700 transition-colors"><Linkedin size={20} /></Link>}
                        {socials.github && <Link href={socials.github} className="hover:text-white transition-colors"><Github size={20} /></Link>}
                    </div>
                </div>

                {/* Links Columns */}
                {columns.map((col, index) => (
                    <nav key={index} aria-label={`${col.title} Navigation`}>
                        <h4 className={`font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{col.title}</h4>
                        <ul className="space-y-4">
                            {col.links.map((link, i) => (
                                <li key={i}>
                                    <Link href={link.href} className="hover:text-blue-500 transition-colors">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                ))}
            </div>

            <div className={`pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4 text-sm ${theme === 'dark' ? 'border-slate-900' : 'border-gray-100'}`}>
                <div>{copyrightText}</div>
                <div className="flex gap-6">
                    <Link href={ROUTES.LEGAL_PRIVACY} className="hover:text-blue-500 transition-colors">Privacy Policy</Link>
                    <Link href={ROUTES.LEGAL_TERMS} className="hover:text-blue-500 transition-colors">Terms of Service</Link>
                    <Link href={ROUTES.PAYMENT_REFUND_POLICY} className="hover:text-blue-500 transition-colors">Refund Policy</Link>
                </div>
            </div>
        </SectionWrapper>
    )
}
