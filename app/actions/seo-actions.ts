'use server'
import { requireAdmin } from '@/lib/admin-auth';

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

// --- SEO Settings ---

export async function getSeoSettings() {
    try {
        const isBuild = process.env.NEXT_PHASE === 'phase-production-build' || process.env.npm_lifecycle_event === 'build';
        if (isBuild) throw new Error('Skipping DB call during build');

        const settings = await prisma.seoSettings.upsert({
            where: { id: 'seo' },
            update: {},
            create: {
                id: 'seo',
                sitemapEnabled: true,
                siteTitleTemplate: '%s | ShivAstra',
            },
        })
        return settings
    } catch (error) {
        console.warn('Failed to fetch SEO settings (using defaults):', error)
        return {
            sitemapEnabled: true,
            siteTitleTemplate: '%s | ShivAstra',
            defaultMetaTitle: 'ShivAstra System',
            defaultMetaDescription: 'Empowering businesses with AI and Digital Twins.',
            googleSiteVerification: '',
            bingSiteVerification: '',
            robotsTxt: '',
            ogImage: '',
        }
    }
}

export async function updateSeoSettings(data: {
    googleSiteVerification?: string
    bingSiteVerification?: string
    defaultMetaTitle?: string
    defaultMetaDescription?: string
    siteTitleTemplate?: string
    robotsTxt?: string
    sitemapEnabled?: boolean
}) {
    await requireAdmin({ masterOnly: true });
    await prisma.seoSettings.update({
        where: { id: 'seo' },
        data,
    })
    revalidatePath('/')
    revalidatePath('/admin/seo')
}

// --- Business Settings (Part of GlobalSettings) ---

export async function getBusinessSettings() {
    try {
        const isBuild = process.env.NEXT_PHASE === 'phase-production-build' || process.env.npm_lifecycle_event === 'build';
        if (isBuild) throw new Error('Skipping DB call during build');

        const settings = await prisma.globalSettings.upsert({
            where: { id: 'global' },
            update: {},
            create: { id: 'global' },
            select: {
                businessName: true,
                contactEmail: true,
                contactPhone: true,
                address: true,
                geoLat: true,
                geoLng: true,
                mapEmbedUrl: true,
                openingHours: true,
                priceRange: true,
                businessType: true,
                socialLinks: true,
                logoUrl: true,
            }
        })
        return settings
    } catch (error) {
        console.warn('Failed to fetch Business settings (using defaults):', error)
        return null
    }
}

export async function updateBusinessSettings(data: {
    businessName?: string
    contactEmail?: string
    contactPhone?: string
    address?: string
    geoLat?: number
    geoLng?: number
    mapEmbedUrl?: string
    openingHours?: any
    priceRange?: string
    businessType?: string
    socialLinks?: any // Keep existing social links support
}) {
    await requireAdmin({ masterOnly: true });
    await prisma.globalSettings.update({
        where: { id: 'global' },
        data,
    })
    revalidatePath('/')
    revalidatePath('/admin/business')
}
