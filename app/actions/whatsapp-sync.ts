'use server'
import { requireAdmin } from '@/lib/admin-auth';

import { prisma } from '@/lib/prisma'
import { v4 as uuidv4 } from 'uuid'
import fs from 'fs'
import path from 'path'

// Types for Section Content
type WhatsAppButtonFound = {
    key: string         // derived from path
    jsonPath: string    // precise path in json
    pageSlug: string
    sectionId: string
    label: string
    phone: string
    message: string     // parsed from URL
    originalUrl: string
}

function logDebug(message: string) {
    try {
        const logPath = path.join(process.cwd(), 'debug-sync.log')
        fs.appendFileSync(logPath, `${new Date().toISOString()} - ${message}\n`)
    } catch (e) {
        // ignore
    }
}

/**
 * Normalizes phone number to 910000000000 format (remove +, spaces, dashes)
 */
function normalizePhone(phone: string): string {
    return phone.replace(/[^\d]/g, '')
}

/**
 * Extracts message from WhatsApp URL
 * Supports: wa.me, api.whatsapp.com, web.whatsapp.com
 * Params: text=... or message=...
 */
function extractDetailsFromUrl(url: string): { phone: string, message: string } {
    try {
        const urlObj = new URL(url.startsWith('http') ? url : `https://${url}`)

        // Extract phone from path
        let phone = ''
        if (urlObj.hostname === 'wa.me') {
            phone = urlObj.pathname.replace('/', '')
        } else if (urlObj.pathname.includes('/send')) {
            phone = urlObj.searchParams.get('phone') || ''
        }

        // Extract message
        const message = urlObj.searchParams.get('text') || urlObj.searchParams.get('message') || ''

        return {
            phone: normalizePhone(phone),
            message: message
        }
    } catch (e) {
        return { phone: '', message: '' }
    }
}

/**
 * Recursive finder for WhatsApp buttons
 */
function scanForWhatsAppButtons(
    content: any,
    path: string,
    pageSlug: string,
    sectionId: string
): WhatsAppButtonFound[] {
    let results: WhatsAppButtonFound[] = []

    if (!content || typeof content !== 'object') return results

    // 1. Array iteration
    if (Array.isArray(content)) {
        content.forEach((item, index) => {
            results = [...results, ...scanForWhatsAppButtons(item, `${path}[${index}]`, pageSlug, sectionId)]
        })
        return results
    }

    // SPECIAL: Check for type="whatsapp" (Contact Page style)
    if (content['type'] === 'whatsapp' && content['value']) {
        const phone = normalizePhone(content['value'])
        const message = content['prefillMessage'] || ''
        const precisePath = path // The object IS the item
        const stableKey = `${pageSlug}:${sectionId}:${precisePath}`

        results.push({
            key: stableKey,
            jsonPath: precisePath,
            pageSlug,
            sectionId,
            label: content['label'] || 'WhatsApp',
            phone,
            message,
            originalUrl: 'type:whatsapp'
        })
    }

    // 2. Object keys check
    Object.keys(content).forEach(key => {
        const value = content[key]

        // Check string values that look like WA links
        if (typeof value === 'string' && (
            value.includes('wa.me') ||
            value.includes('whatsapp.com') ||
            (key.toLowerCase().includes('link') && (value.includes('wa.me') || value.includes('whatsapp.com')))
        )) {
            // Found one!
            const details = extractDetailsFromUrl(value)

            // Try to find a label
            // Heuristic: swap "Link/Url" with "Label/Text" or look for "label" key in same object
            let label = 'WhatsApp Button'
            const labelKey = key.replace(/Link|Url/i, 'Label')
            if (content[labelKey]) label = content[labelKey]
            if (content['label']) label = content['label']
            if (content['text']) label = content['text']

            // If it's a known component structure, explicit checks could be added here
            // e.g. if key is ctaSecondaryLink, check ctaSecondaryLabel

            // Unique Key: pageSlug:sectionId:jsonPath
            // jsonPath needs to be stable. using "property key".
            const precisePath = `${path}.${key}`
            const stableKey = `${pageSlug}:${sectionId}:${precisePath}`

            results.push({
                key: stableKey,
                jsonPath: precisePath,
                pageSlug,
                sectionId,
                label,
                phone: details.phone,
                message: details.message,
                originalUrl: value
            })
        }

        // Recurse into object properties
        if (typeof value === 'object') {
            results = [...results, ...scanForWhatsAppButtons(value, `${path}.${key}`, pageSlug, sectionId)]
        }
    })

    return results
}

export async function syncWhatsAppButtons() {
    await requireAdmin();
    try {
        logDebug('Starting Deep Sync...')
        // 1. Fetch Schema of Pages and Sections
        const pages = await prisma.page.findMany({
            select: {
                id: true,
                slug: true,
                sections: {
                    select: { id: true, content: true }
                }
            }
        })
        logDebug(`Fetched ${pages.length} pages.`)

        const foundButtons: WhatsAppButtonFound[] = []

        // 2. Scan content
        for (const page of pages) {
            logDebug(`Scanning page: ${page.slug} with ${page.sections.length} sections.`)
            for (const section of page.sections) {
                const buttons = scanForWhatsAppButtons(section.content, '', page.slug, section.id)
                if (buttons.length > 0) {
                    logDebug(`  Found ${buttons.length} buttons in section ${section.id}`)
                }
                foundButtons.push(...buttons)
            }
        }
        logDebug(`Total buttons found: ${foundButtons.length}`)

        // 3. Upsert into Registry
        let addedCount = 0
        let updatedCount = 0

        const allKeysInScan = new Set(foundButtons.map(b => b.key))

        for (const btn of foundButtons) {
            const existing = await prisma.whatsAppButtonRegistry.findUnique({
                where: { messageKey: btn.key }
            })

            if (!existing) {
                // Create new
                await prisma.whatsAppButtonRegistry.create({
                    data: {
                        messageKey: btn.key,
                        pageSlug: btn.pageSlug,
                        sectionId: btn.sectionId,
                        jsonPath: btn.jsonPath,
                        label: btn.label,
                        phone: btn.phone,
                        message: btn.message, // Import message from URL
                        defaultMessage: btn.message,
                        source: 'imported',
                        isActive: true
                    }
                })
                addedCount++
            } else {
                // Update existing
                // Logic: 
                // - Always update label, jsonPath, lastSeen
                // - Only update message if existing message is null OR (existing source is imported/auto AND it changed)
                // - USER RULE: "If DB has message and URL has message but different, keep DB as source of truth (do not overwrite)"

                const dataToUpdate: any = {
                    lastSeenAt: new Date(),
                    isActive: true,
                    label: btn.label,
                    phone: btn.phone
                }

                // If DB is empty, fill it sync
                if (!existing.message) {
                    dataToUpdate.message = btn.message
                }

                // If different, we don't overwrite if manual override exists (implied by having a message already). 
                // We trust the DB "message" field is the active configuration.
                // However, if we want to track "drift" or "mismatch", we could store `urlMessage` separately?
                // For now, simple: Just mark active.

                await prisma.whatsAppButtonRegistry.update({
                    where: { messageKey: btn.key },
                    data: dataToUpdate
                })
                updatedCount++
            }
        }

        // 4. Mark stale buttons as inactive
        const scannedKeys = Array.from(new Set(foundButtons.map(b => b.key)))

        await prisma.whatsAppButtonRegistry.updateMany({
            where: {
                messageKey: { notIn: scannedKeys },
                isActive: true
            },
            data: {
                isActive: false
            }
        })

        // DEBUG: check what we actually found
        console.log(`[DeepSync] Scanned ${pages.length} pages. Found ${foundButtons.length} buttons.`)
        if (pages.length > 0 && pages[0].sections.length > 0) {
            const sampleSection = pages[0].sections[0]
            console.log(`[DeepSync] Sample Content Type: ${typeof sampleSection.content}`)
            // console.log(`[DeepSync] Sample Content:`, JSON.stringify(sampleSection.content).substring(0, 100))
        }

        return {
            success: true,
            count: foundButtons.length,
            added: addedCount,
            updated: updatedCount,
            debug: {
                pagesScanned: pages.length,
                totalSections: pages.reduce((acc, p) => acc + p.sections.length, 0),
                buttonsFound: foundButtons.length,
                sampleContentType: pages.length > 0 && pages[0].sections.length > 0 ? typeof pages[0].sections[0].content : 'N/A'
            }
        }

    } catch (error) {
        console.error('Deep Sync Error:', error)
        logDebug(`ERROR: ${error}`)
        return { success: false, error: 'Deep Sync Failed' }
    }
}
