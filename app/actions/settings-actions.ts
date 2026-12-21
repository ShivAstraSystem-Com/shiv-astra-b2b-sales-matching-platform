'use server'
import { requireAdmin } from '@/lib/admin-auth';

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

// --- Global Settings Actions ---

// --- Integration Settings Actions ---

// --- Integration Settings Actions ---

export async function getIntegrationSettings() {
    try {
        const isBuild = process.env.NEXT_PHASE === 'phase-production-build' || process.env.npm_lifecycle_event === 'build';
        if (isBuild) throw new Error('Skipping DB call during build');

        const settings = await prisma.integrationSettings.findUnique({
            where: { id: 'integrations' }
        })

        if (!settings) throw new Error('No settings found')

        return {
            ...settings,
            turnstileSecretKey: settings.turnstileSecretKey ? '********' : '',
            n8nSecretToken: settings.n8nSecretToken ? '********' : '',
        }
    } catch (error) {
        console.warn('Failed to fetch Integration settings (using defaults):', error)
        return {
            id: 'integrations',
            smtpHost: '',
            smtpPort: 587,
            smtpUser: '',
            smtpPassword: '',
            smtpSecure: true,
            fromName: '',
            fromEmail: '',

            waDefaultNumber: '+91 0000000000',
            waMessageTemplate: '',
            waOpenInNewTab: true,
            waUrlFormat: 'wa.me',

            n8nEnabled: false,
            n8nBaseWebhookUrl: '',
            n8nSecretToken: '',
            n8nRecipients: '',
            n8nMode: 'PRODUCTION',
            n8nTestWebhookUrl: '',
            n8nWebhookLeadUrl: '',
            n8nWebhookFormUrl: '',
            n8nWebhookPaymentUrl: '',
            n8nWebhookAlertUrl: '',
            n8nWebhookReportUrl: '',
            n8nWebhookAnalyticsUrl: '',

            sendLeadsToN8n: false,
            sendPaymentsToN8n: false,
            sendSystemAlertsToN8n: false,
            weeklyAnalyticsReportEnabled: false,
            turnstileEnabled: false,
            turnstileSiteKey: '',
            turnstileSecretKey: '',
        }
    }
}

// --- Generic Safe Mode Helper ---
// Returns existing value if new value is empty/null/masked.
// Database is the SOURCE OF TRUTH.
function resolveUpdateValue(newValue: any, existingValue: any, isSecret = false) {
    const val = typeof newValue === 'string' ? newValue.trim() : newValue

    // 1. Secret Masking: If masked, keep existing
    if (isSecret && val === '********') {
        return existingValue
    }

    // 2. Secret Safety: If secret is empty, keep existing (strict safe mode)
    if (isSecret && (val === '' || val === undefined || val === null)) {
        return existingValue
    }

    // 3. Standard Fields: If undefined/null, keep existing (missing from form)
    // BUT if it's an empty string "", we ALLOW it (User intentionally cleared it)
    if (val === undefined || val === null) {
        return existingValue
    }

    return val
}

export async function updateN8nSettings(prevState: any, formData: FormData) {
    await requireAdmin({ masterOnly: true });
    console.log('[IntegrationUpdate] Received N8N Update Request (Safe Mode)')

    try {
        // 1. Fetch Existing (Source of Truth)
        const existing = await prisma.integrationSettings.findUnique({ where: { id: 'integrations' } }) || {} as any

        // 2. Resolve Values (Safe Mode)
        const data = {
            // Toggles: Explicit state from checkbox (unchecked is false, so we trust formData presence/value)
            // But if generic persistence is needed for partial forms, we might need care. 
            // Standard HTML forms send nothing for unchecked. Assuming full form submission here.
            n8nEnabled: formData.get('n8nEnabled') === 'on',

            // Text Fields: Apply Safe Mode
            n8nBaseWebhookUrl: resolveUpdateValue(formData.get('n8nBaseWebhookUrl'), existing.n8nBaseWebhookUrl),
            n8nRecipients: resolveUpdateValue(formData.get('n8nRecipients'), existing.n8nRecipients),
            n8nMode: resolveUpdateValue(formData.get('n8nMode'), existing.n8nMode),

            // Test & Module URLs
            n8nTestWebhookUrl: resolveUpdateValue(formData.get('n8nTestWebhookUrl'), existing.n8nTestWebhookUrl),
            n8nWebhookLeadUrl: resolveUpdateValue(formData.get('n8nWebhookLeadUrl'), existing.n8nWebhookLeadUrl),
            n8nWebhookFormUrl: resolveUpdateValue(formData.get('n8nWebhookFormUrl'), existing.n8nWebhookFormUrl),
            n8nWebhookPaymentUrl: resolveUpdateValue(formData.get('n8nWebhookPaymentUrl'), existing.n8nWebhookPaymentUrl),
            n8nWebhookAlertUrl: resolveUpdateValue(formData.get('n8nWebhookAlertUrl'), existing.n8nWebhookAlertUrl),
            n8nWebhookReportUrl: resolveUpdateValue(formData.get('n8nWebhookReportUrl'), existing.n8nWebhookReportUrl),
            n8nWebhookAnalyticsUrl: resolveUpdateValue(formData.get('n8nWebhookAnalyticsUrl'), existing.n8nWebhookAnalyticsUrl),

            // Toggles
            sendLeadsToN8n: formData.get('sendLeadsToN8n') === 'on',
            sendPaymentsToN8n: formData.get('sendPaymentsToN8n') === 'on',
            sendSystemAlertsToN8n: formData.get('sendSystemAlertsToN8n') === 'on',
            weeklyAnalyticsReportEnabled: formData.get('weeklyAnalyticsReportEnabled') === 'on',

            // Secret
            n8nSecretToken: resolveUpdateValue(formData.get('n8nSecretToken'), existing.n8nSecretToken, true)
        }

        await prisma.integrationSettings.upsert({
            where: { id: 'integrations' },
            create: { id: 'integrations', ...data },
            update: data
        })

        revalidatePath('/admin/settings')
        return { success: true }
    } catch (error) {
        console.error('Update N8N Settings Error:', error)
        return {
            success: false,
            error: `Failed to update n8n settings: ${error instanceof Error ? error.message : String(error)}`
        }
    }
}

// updateMessagingSettings REMOVED

export async function updateTurnstileSettings(prevState: any, formData: FormData) {
    await requireAdmin({ masterOnly: true });
    console.log('[IntegrationUpdate] Received Turnstile Update Request (Safe Mode)')

    try {
        const existing = await prisma.integrationSettings.findUnique({ where: { id: 'integrations' } }) || {} as any

        const data = {
            turnstileEnabled: formData.get('turnstileEnabled') === 'on',
            turnstileSiteKey: resolveUpdateValue(formData.get('turnstileSiteKey'), existing.turnstileSiteKey),
            turnstileSecretKey: resolveUpdateValue(formData.get('turnstileSecretKey'), existing.turnstileSecretKey, true),
        }

        await prisma.integrationSettings.upsert({
            where: { id: 'integrations' },
            create: { id: 'integrations', ...data },
            update: data
        })

        revalidatePath('/admin/settings')
        revalidatePath('/admin/integrations')
        revalidatePath('/forms/sales')
        return { success: true }
    } catch (error) {
        console.error('Update Turnstile Settings Error:', error)
        return {
            success: false,
            error: `Failed to update turnstile settings: ${error instanceof Error ? error.message : String(error)}`
        }
    }
}

export async function getGlobalSettings() {
    try {
        const isBuild = process.env.NEXT_PHASE === 'phase-production-build' || process.env.npm_lifecycle_event === 'build';
        if (isBuild) throw new Error('Skipping DB call during build');

        const settings = await prisma.globalSettings.findUnique({
            where: { id: 'global' },
        })
        if (!settings) throw new Error('No settings found')

        return {
            ...settings,
            googlePlacesApiKey: settings.googlePlacesApiKey ? '********' : ''
        }
    } catch (error) {
        console.warn('Failed to fetch Global settings (using defaults):', error)
        return {
            siteName: '',
            siteIconUrl: '',
            contactEmail: '',
            contactPhone: '',
            address: '',
            logoUrl: '',
            socialLinks: [],
            brandFontFamily: 'inter',
            googlePlacesApiKey: '',
            googlePlaceId: '',
        }
    }
}

export async function updateGlobalSettings(prevState: any, formData: FormData) {
    await requireAdmin({ masterOnly: true });
    console.log('[GlobalSettings] Received Update Request (Safe Mode)')

    // 1. Fetch Existing
    const existing = await prisma.globalSettings.findUnique({ where: { id: 'global' } }) || {} as any

    // 2. Resolve Values
    const siteName = resolveUpdateValue(formData.get('siteName'), existing.siteName)
    const siteIconUrl = resolveUpdateValue(formData.get('siteIconUrl'), existing.siteIconUrl)
    const contactEmail = resolveUpdateValue(formData.get('contactEmail'), existing.contactEmail)
    const contactPhone = resolveUpdateValue(formData.get('contactPhone'), existing.contactPhone)
    const address = resolveUpdateValue(formData.get('address'), existing.address)
    const logoUrl = resolveUpdateValue(formData.get('logoUrl'), existing.logoUrl)
    const googlePlaceId = resolveUpdateValue(formData.get('googlePlaceId'), existing.googlePlaceId)
    const brandFontFamily = resolveUpdateValue(formData.get('brandFontFamily'), existing.brandFontFamily)

    const googlePlacesApiKey = resolveUpdateValue(formData.get('googlePlacesApiKey'), existing.googlePlacesApiKey, true) // Secret

    const socialLinks: any[] = [] // @TODO: If social links are passed, handle them. Assuming not removed for now or handled by resolve logic if passed as JSON string? 
    // Current GlobalSettingsForm sends individual hidden inputs, so the top level logic holds.
    // If we wanted to actuly update Social Links we'd need parsing. For now, preserving strictly.

    try {
        console.log("Updating Global Settings:", { siteName, brandFontFamily })
        const data = {
            siteName, siteIconUrl, contactEmail, contactPhone, address, logoUrl, socialLinks: existing.socialLinks, // Preserve existing social links for now as form doesn't send them
            brandFontFamily,
            googlePlacesApiKey, googlePlaceId
        }

        await prisma.globalSettings.upsert({
            where: { id: 'global' },
            update: data,
            create: { id: 'global', ...data },
        })

        revalidatePath('/admin/settings')
        revalidatePath('/', 'layout') // Revalidate layout for font change
        return { success: true }
    } catch (error) {
        console.error('Update Global Settings Error:', error)
        return { success: false, error: 'Failed to update global settings: ' + (error instanceof Error ? error.message : String(error)) }
    }
}

// --- Auth Settings Actions ---

export async function getAuthSettings() {
    try {
        const isBuild = process.env.NEXT_PHASE === 'phase-production-build' || process.env.npm_lifecycle_event === 'build';
        if (isBuild) throw new Error('Skipping DB call during build');

        const settings = await prisma.authSettings.findUnique({
            where: { id: 'auth' },
        })
        if (!settings) throw new Error('No settings found')
        return settings
    } catch (error) {
        console.warn('Failed to fetch Auth settings (using defaults):', error)
        return {
            supabaseUrl: '',
            supabaseAnonKey: '',
            magicLinkEnabled: false,
            magicLinkRedirectUrl: '',
            loginHeading: 'Login to ShivAstra System',
            loginSubheading: 'Enter your email to get a secure login link',
            loginButtonText: 'Send magic link',
            sessionDurationDays: 30,
            allowedDomains: '',
        }
    }
}

export async function updateAuthSettings(prevState: any, formData: FormData) {
    await requireAdmin({ masterOnly: true });
    console.log('[AuthSettings] Received Update Request (Safe Mode)')
    const existing = await prisma.authSettings.findUnique({ where: { id: 'auth' } }) || {} as any

    const supabaseUrl = resolveUpdateValue(formData.get('supabaseUrl'), existing.supabaseUrl)
    const supabaseAnonKey = resolveUpdateValue(formData.get('supabaseAnonKey'), existing.supabaseAnonKey, true) // Treat as secret just in case

    // Checkbox logic: If "magicLinkEnabled" is missing from formData, it means FALSE (unchecked). 
    // BUT in a generic update, if the form didn't include the field at all (e.g. partial update), we shouldn't disable it.
    // For now, assuming AuthSettingsForm always sends checkboxes. Safe Mode applies mostly to text fields.
    const magicLinkEnabled = formData.get('magicLinkEnabled') === 'on'

    const magicLinkRedirectUrl = resolveUpdateValue(formData.get('magicLinkRedirectUrl'), existing.magicLinkRedirectUrl)
    const loginHeading = resolveUpdateValue(formData.get('loginHeading'), existing.loginHeading)
    const loginSubheading = resolveUpdateValue(formData.get('loginSubheading'), existing.loginSubheading)
    const loginButtonText = resolveUpdateValue(formData.get('loginButtonText'), existing.loginButtonText)
    const allowedDomains = resolveUpdateValue(formData.get('allowedDomains'), existing.allowedDomains)

    const sessionDurationDaysHash = formData.get('sessionDurationDays')
    let sessionDurationDays = 30
    if (sessionDurationDaysHash) {
        sessionDurationDays = parseInt(sessionDurationDaysHash as string)
    } else if (existing.sessionDurationDays) {
        sessionDurationDays = existing.sessionDurationDays
    }

    try {
        console.log("Updating Auth Settings:", { supabaseUrl, magicLinkEnabled })
        const data = {
            supabaseUrl,
            supabaseAnonKey,
            magicLinkEnabled,
            magicLinkRedirectUrl,
            loginHeading,
            loginSubheading,
            loginButtonText,
            sessionDurationDays,
            allowedDomains,
        }

        await prisma.authSettings.upsert({
            where: { id: 'auth' },
            update: data,
            create: { id: 'auth', ...data },
        })
        revalidatePath('/admin/settings')
        return { success: true }
    } catch (error) {
        console.error('Update Auth Settings Error:', error)
        return { success: false, error: 'Failed to update auth settings' }
    }
}

// --- Footer Settings Actions ---

export async function getFooterSettings() {
    try {
        const isBuild = process.env.NEXT_PHASE === 'phase-production-build' || process.env.npm_lifecycle_event === 'build';
        if (isBuild) throw new Error('Skipping DB call during build');

        const settings = await prisma.footerSettings.findUnique({
            where: { id: 'footer' },
        })
        if (!settings) throw new Error('No settings found')
        return settings
    } catch (error) {
        console.warn('Failed to fetch Footer settings (using defaults):', error)
        return {
            logoUrl: '',

            companyNamePart1: 'Shiv',
            companyColor1Light: '#ffffff',
            companyColor1Dark: '#ffffff',

            companyNamePart2: 'Astra',
            companyColor2Light: '#ffffff',
            companyColor2Dark: '#ffffff',

            companyNamePart3: 'System',
            companyColor3Light: '#ffffff',
            companyColor3Dark: '#ffffff',

            bigText: 'ShivAstra',
            bigTextFont: 'inter',
            description: '',
            descriptionAlign: 'left',
            contactEmail: '',
            contactPhone: '',
            contactAddress: '',
            addressMapUrl: '',

            copyrightText: '',
            copyrightAlign: 'center',

            socialLinks: [],
            bottomSocialLinks: [],
            socialBottomPosition: 'right',

            footerBgType: 'solid',
            footerBgGradientStartLight: '#ffffff',
            footerBgGradientEndLight: '#ffffff',
            footerBgGradientStartDark: '#0f172a',
            footerBgGradientEndDark: '#0f172a',
            footerBgGradientVariant: 'variant1',

            columnConfig: { col1: 40, col2: 20, col3: 20, col4: 20 },
            column2Heading: 'Explore',
            column3Heading: 'Community',
            column2Pages: [],
            column3Pages: [],
            column4Heading: 'Resources',
            column4Pages: [],

            newsletterHeading: 'Join Our Community',
            communityUrl: '',
            bottomText: 'SHIVASTRA',
        }
    }
}

export async function updateFooterSettings(prevState: any, formData: FormData) {
    await requireAdmin({ masterOnly: true });
    const logoUrl = formData.get('logoUrl') as string

    const footerBgLight = formData.get('footerBgLight') as string
    const footerBgDark = formData.get('footerBgDark') as string

    const companyNamePart1 = formData.get('companyNamePart1') as string
    const companyColor1Light = formData.get('companyColor1Light') as string
    const companyColor1Dark = formData.get('companyColor1Dark') as string

    const companyNameFont = formData.get('companyNameFont') as string | null || 'inter'

    const companyNamePart2 = formData.get('companyNamePart2') as string
    const companyColor2Light = formData.get('companyColor2Light') as string
    const companyColor2Dark = formData.get('companyColor2Dark') as string

    const companyNamePart3 = formData.get('companyNamePart3') as string
    const companyColor3Light = formData.get('companyColor3Light') as string
    const companyColor3Dark = formData.get('companyColor3Dark') as string

    const bigText = formData.get('bigText') as string
    const bigTextFont = formData.get('bigTextFont') as string

    const description = formData.get('description') as string
    const descriptionAlign = formData.get('descriptionAlign') as string

    const contactEmail = formData.get('contactEmail') as string
    const contactPhone = formData.get('contactPhone') as string
    const contactAddress = formData.get('contactAddress') as string
    const addressMapUrl = formData.get('addressMapUrl') as string

    const copyrightText = formData.get('copyrightText') as string
    const copyrightAlign = formData.get('copyrightAlign') as string

    // New Fields Processing
    const socialLinks = JSON.parse(formData.get('socialLinks') as string || '[]')
    const bottomSocialLinks = JSON.parse(formData.get('bottomSocialLinks') as string || '[]')
    const socialBottomPosition = formData.get('socialBottomPosition') as string

    const footerBgType = formData.get('footerBgType') as string || 'solid'
    const footerBgGradientStartLight = formData.get('footerBgGradientStartLight') as string
    const footerBgGradientEndLight = formData.get('footerBgGradientEndLight') as string
    const footerBgGradientStartDark = formData.get('footerBgGradientStartDark') as string
    const footerBgGradientEndDark = formData.get('footerBgGradientEndDark') as string
    const footerBgGradientVariant = formData.get('footerBgGradientVariant') as string || 'variant1'

    const columnConfig = JSON.parse(formData.get('columnConfig') as string || '{"col1":40, "col2":30, "col3":30}')

    // Explicitly handle Dark Logo (Persistence Fix)
    const logoDark = formData.get('logoDark') as string
    if (logoDark !== null && logoDark !== undefined) {
        columnConfig.logoDark = logoDark
    }

    const column2Heading = formData.get('column2Heading') as string
    const column3Heading = formData.get('column3Heading') as string
    const column2Pages = JSON.parse(formData.get('column2Pages') as string || '[]')
    const column3Pages = JSON.parse(formData.get('column3Pages') as string || '[]')
    const column4Heading = formData.get('column4Heading') as string
    const column4Pages = JSON.parse(formData.get('column4Pages') as string || '[]')

    const newsletterHeading = formData.get('newsletterHeading') as string
    const communityUrl = formData.get('communityUrl') as string
    const bottomText = formData.get('bottomText') as string

    try {
        await prisma.footerSettings.upsert({
            where: { id: 'footer' },
            update: {
                logoUrl,
                companyNamePart1, companyColor1Light, companyColor1Dark,
                companyNamePart2, companyColor2Light, companyColor2Dark,
                companyNamePart3, companyColor3Light, companyColor3Dark,
                companyNameFont,
                bigText, bigTextFont,
                description, descriptionAlign,
                contactEmail, contactPhone, contactAddress, addressMapUrl,
                copyrightText, copyrightAlign,
                socialLinks, bottomSocialLinks, socialBottomPosition,
                footerBgType, footerBgGradientStartLight, footerBgGradientEndLight,
                footerBgGradientStartDark, footerBgGradientEndDark, footerBgGradientVariant,
                columnConfig, column2Heading, column3Heading, column2Pages, column3Pages,
                column4Heading, column4Pages,
                newsletterHeading, communityUrl, bottomText
            },
            create: {
                id: 'footer',
                logoUrl,
                companyNamePart1, companyColor1Light, companyColor1Dark,
                companyNamePart2, companyColor2Light, companyColor2Dark,
                companyNamePart3, companyColor3Light, companyColor3Dark,
                companyNameFont,
                bigText, bigTextFont,
                description, descriptionAlign,
                contactEmail, contactPhone, contactAddress, addressMapUrl,
                copyrightText, copyrightAlign,
                socialLinks, bottomSocialLinks, socialBottomPosition,
                footerBgType, footerBgGradientStartLight, footerBgGradientEndLight,
                footerBgGradientStartDark, footerBgGradientEndDark, footerBgGradientVariant,
                columnConfig, column2Heading, column3Heading, column2Pages, column3Pages,
                column4Heading, column4Pages,
                newsletterHeading, communityUrl, bottomText
            },
        })
        revalidatePath('/admin/settings')
        revalidatePath('/admin/layout')
        revalidatePath('/')
        return { success: true }
    } catch (error) {
        console.error('Update Footer Settings Error:', error)
        return { success: false, error: 'Failed to update footer settings: ' + String(error) }
    }
}

export async function getThemeSettings() {
    try {
        const isBuild = process.env.NEXT_PHASE === 'phase-production-build' || process.env.npm_lifecycle_event === 'build';
        if (isBuild) throw new Error('Skipping DB call during build');

        const settings = await prisma.themeSettings.findUnique({
            where: { id: 'theme' }
        })
        if (!settings) throw new Error('No settings found')
        return settings
    } catch (error) {
        console.warn('Failed to fetch Theme settings (using defaults):', error)
        return {
            id: 'theme',
            defaultTheme: 'light',
            lightPrimary: '#000000',
            lightSecondary: '#ffffff',
            lightBackground: '#ffffff',
            lightText: '#000000',
            lightAccent: '#3b82f6',
            darkPrimary: '#ffffff',
            darkSecondary: '#000000',
            darkBackground: '#0f172a',
            darkText: '#ffffff',
            darkAccent: '#60a5fa',
            defaultBodyFont: 'Inter',
            defaultHeadingFont: 'Inter',
            defaultBrandFont: 'Inter',
        }
    }
}

export async function updateThemeSettings(prevState: any, formData: FormData) {
    await requireAdmin({ masterOnly: true });
    console.log('[ThemeUpdate] Received Update Request')

    // Log raw data
    const rawData: Record<string, any> = {}
    formData.forEach((value, key) => { rawData[key] = value })
    console.log('[ThemeUpdate] Raw FormData:', rawData)

    const data = {
        defaultTheme: formData.get('defaultTheme') as string || 'light',
        lightPrimary: formData.get('lightPrimary') as string || '#000000',
        lightSecondary: formData.get('lightSecondary') as string || '#ffffff',
        lightBackground: formData.get('lightBackground') as string || '#ffffff',
        lightText: formData.get('lightText') as string || '#000000',
        lightAccent: formData.get('lightAccent') as string || '#3b82f6',
        darkPrimary: formData.get('darkPrimary') as string || '#ffffff',
        darkSecondary: formData.get('darkSecondary') as string || '#000000',
        darkBackground: formData.get('darkBackground') as string || '#0f172a',
        darkText: formData.get('darkText') as string || '#ffffff',
        darkAccent: formData.get('darkAccent') as string || '#60a5fa',
        defaultBodyFont: formData.get('defaultBodyFont') as string || 'Inter',
        defaultHeadingFont: formData.get('defaultHeadingFont') as string || 'Inter',
        defaultBrandFont: formData.get('defaultBrandFont') as string || 'Inter',
    }

    console.log('[ThemeUpdate] Parsed Data for Prisma:', data)

    try {
        const result = await prisma.themeSettings.upsert({
            where: { id: 'theme' },
            update: data,
            create: { id: 'theme', ...data }
        })
        console.log('[ThemeUpdate] Success:', result)
        revalidatePath('/')
        revalidatePath('/admin/settings')
        return { success: true }
    } catch (error) {
        console.error('[ThemeUpdate] CRITICAL ERROR:', error)
        // Check if it's a Prisma error
        if (error instanceof Error) {
            console.error('[ThemeUpdate] Error Message:', error.message)
            console.error('[ThemeUpdate] Error Stack:', error.stack)
        }
        return { success: false, error: 'Failed to update theme: ' + (error instanceof Error ? error.message : String(error)) + ' | Stack: ' + (error instanceof Error ? error.stack?.substring(0, 100) : '') }
    }
}
