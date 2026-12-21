'use server'
import { requireAdmin } from '@/lib/admin-auth';

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

// ... imports
export async function getHeaderSettings() {
    try {
        const isBuild = process.env.NEXT_PHASE === 'phase-production-build' || process.env.npm_lifecycle_event === 'build';
        if (isBuild) throw new Error('Skipping DB call during build');

        const [settings, dynamicPages] = await Promise.all([
            prisma.headerSettings.findUnique({ where: { id: 'header' } }),
            prisma.page.findMany({
                where: {
                    status: 'published',
                    showInHeader: true
                },
                select: {
                    id: true,
                    title: true,
                    slug: true,
                    menuOrder: true
                },
                orderBy: {
                    menuOrder: 'asc'
                }
            })
        ])

        if (!settings) {
            return {
                // ... defaults
                dynamicPages: dynamicPages || []
            }
        }

        return { ...settings, dynamicPages }
    } catch (e) {
        return { dynamicPages: [] }
    }
}

export async function updateHeaderSettings(prevState: any, formData: FormData) {
    await requireAdmin();
    const logoLight = formData.get('logoLight') as string
    const logoDark = formData.get('logoDark') as string

    const companyNamePart1 = formData.get('companyNamePart1') as string
    const companyColor1Light = formData.get('companyColor1Light') as string
    const companyColor1Dark = formData.get('companyColor1Dark') as string

    const companyNamePart2 = formData.get('companyNamePart2') as string
    const companyColor2Light = formData.get('companyColor2Light') as string
    const companyColor2Dark = formData.get('companyColor2Dark') as string

    const companyNamePart3 = formData.get('companyNamePart3') as string
    const companyColor3Light = formData.get('companyColor3Light') as string
    const companyColor3Dark = formData.get('companyColor3Dark') as string

    // Header Background
    const headerBgLight = formData.get('headerBgLight') as string
    const headerBgDark = formData.get('headerBgDark') as string

    const headerBgType = formData.get('headerBgType') as string || 'solid'
    const headerBgGradientStartLight = formData.get('headerBgGradientStartLight') as string
    const headerBgGradientEndLight = formData.get('headerBgGradientEndLight') as string
    const headerBgGradientStartDark = formData.get('headerBgGradientStartDark') as string
    const headerBgGradientEndDark = formData.get('headerBgGradientEndDark') as string
    const headerBgGradientVariant = formData.get('headerBgGradientVariant') as string || 'variant1'

    // Custom Fonts
    const customFontFamily = formData.get('customFontFamily') as string
    const customFontUrl = formData.get('customFontUrl') as string

    const menuAlignment = formData.get('menuAlignment') as string
    const ctaText = formData.get('ctaText') as string
    const ctaLinkType = formData.get('ctaLinkType') as string
    const ctaLinkValue = formData.get('ctaLinkValue') as string

    const menuStructure = JSON.parse(formData.get('menuStructure') as string || '[]')

    try {
        await prisma.headerSettings.upsert({
            where: { id: 'header' },
            update: {
                logoLight,
                logoDark,
                companyNamePart1,
                companyColor1Light,
                companyColor1Dark,
                companyNamePart2,
                companyColor2Light,
                companyColor2Dark,
                companyNamePart3,
                companyColor3Light,
                companyColor3Dark,
                headerBgLight,
                headerBgDark,
                headerBgType, headerBgGradientStartLight, headerBgGradientEndLight,
                headerBgGradientStartDark, headerBgGradientEndDark, headerBgGradientVariant,
                customFontFamily,
                customFontUrl,
                menuAlignment,
                ctaText,
                ctaLinkType,
                ctaLinkValue,
                menuStructure
            },
            create: {
                id: 'header',
                logoLight,
                logoDark,
                companyNamePart1,
                companyColor1Light,
                companyColor1Dark,
                companyNamePart2,
                companyColor2Light,
                companyColor2Dark,
                companyNamePart3,
                companyColor3Light,
                companyColor3Dark,
                headerBgLight,
                headerBgDark,
                headerBgType, headerBgGradientStartLight, headerBgGradientEndLight,
                headerBgGradientStartDark, headerBgGradientEndDark, headerBgGradientVariant,
                customFontFamily,
                customFontUrl,
                menuAlignment,
                ctaText,
                ctaLinkType,
                ctaLinkValue,
                menuStructure
            },
        })

        revalidatePath('/admin/settings')
        revalidatePath('/', 'layout') // Revalidate entire site or layout
        return { success: true }
    } catch (error) {
        console.error('Update Header Settings Error:', error)
        return { success: false, error: 'Failed to update header settings' }
    }
}
