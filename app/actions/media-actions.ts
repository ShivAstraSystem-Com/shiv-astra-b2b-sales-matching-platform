'use server'
import { requireAdmin } from '@/lib/admin-auth';

import { prisma } from '@/lib/prisma'
import { readdir, stat, unlink } from 'fs/promises'
import path from 'path'
import { revalidatePath } from 'next/cache'

const UPLOADS_DIR = path.join(process.cwd(), 'public', 'uploads')
const AUDIO_UPLOADS_DIR = path.join(process.cwd(), 'public', 'uploads', 'audio')

// Helper to determine type from extension
function getType(filename: string): string {
    const ext = filename.split('.').pop()?.toLowerCase() || ''
    if (['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg', 'ico', 'bmp'].includes(ext)) return 'image'
    if (['mp4', 'webm', 'mov', 'avi', 'mkv'].includes(ext)) return 'video'
    if (['mp3', 'wav', 'ogg', 'm4a', 'aac'].includes(ext)) return 'audio'
    if (['pdf', 'doc', 'docx', 'xls', 'xlsx', 'txt'].includes(ext)) return 'document'
    return 'other'
}

function getMimeType(filename: string): string {
    const ext = filename.split('.').pop()?.toLowerCase() || ''
    const map: Record<string, string> = {
        'jpg': 'image/jpeg', 'jpeg': 'image/jpeg', 'png': 'image/png', 'gif': 'image/gif', 'webp': 'image/webp', 'svg': 'image/svg+xml', 'ico': 'image/x-icon',
        'mp4': 'video/mp4', 'webm': 'video/webm', 'mov': 'video/quicktime',
        'mp3': 'audio/mpeg', 'wav': 'audio/wav', 'ogg': 'audio/ogg', 'm4a': 'audio/mp4',
        'pdf': 'application/pdf', 'doc': 'application/msword', 'docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'txt': 'text/plain'
    }
    return map[ext] || 'application/octet-stream'
}

export async function syncMediaAssets() {
    await requireAdmin();
    let addedCount = 0
    let removedCount = 0

    const dirs = [
        { path: UPLOADS_DIR, prefix: '/uploads' },
        { path: AUDIO_UPLOADS_DIR, prefix: '/uploads/audio' },
        { path: path.join(process.cwd(), 'public'), prefix: '' }
    ]

    const filesOnDisk = new Set<string>()

    for (const dir of dirs) {
        try {
            // Check if directory exists
            try {
                await stat(dir.path)
            } catch (e) {
                continue // Directory doesn't exist, skip
            }

            const files = await readdir(dir.path)
            for (const file of files) {
                if (file.startsWith('.')) continue; // skip .gitkeep etc

                const filePath = path.join(dir.path, file)
                const stats = await stat(filePath)

                if (stats.isDirectory()) continue;

                const url = dir.prefix ? `${dir.prefix}/${file}` : `/${file}`
                filesOnDisk.add(url)

                // Check DB
                const existing = await prisma.mediaAsset.findUnique({ where: { url } })
                if (!existing) {
                    await prisma.mediaAsset.create({
                        data: {
                            url,
                            filename: file,
                            type: getType(file),
                            mimeType: getMimeType(file),
                            size: stats.size,
                            meta: {},
                        }
                    })
                    addedCount++
                }
            }
        } catch (e) {
            console.error(`Error scanning ${dir.path}:`, e)
        }
    }

    // REMOVE logic: Find records in DB that are NO LONGER on disk
    const allAssets = await prisma.mediaAsset.findMany({ select: { id: true, url: true } })
    for (const asset of allAssets) {
        if (!filesOnDisk.has(asset.url)) {
            // Check if it's literally not there (some might be external URLs if manually added, but sync scan is local)
            // If it starts with /uploads or is in root but not found, remove
            if (asset.url.startsWith('/uploads') || !asset.url.includes('://')) {
                await prisma.mediaAsset.delete({ where: { id: asset.id } })
                removedCount++
            }
        }
    }

    revalidatePath('/admin/media')
    return { success: true, added: addedCount, removed: removedCount }
}

export async function getMediaAssets({ page = 1, limit = 50, search = '', type = 'all' }) {
    const skip = (page - 1) * limit
    const where: any = {}

    if (search) {
        where.OR = [
            { filename: { contains: search, mode: 'insensitive' } },
            { url: { contains: search, mode: 'insensitive' } }
        ]
    }

    if (type && type !== 'all') {
        where.type = type
    }

    const [data, total] = await Promise.all([
        prisma.mediaAsset.findMany({
            where,
            orderBy: { createdAt: 'desc' },
            take: limit,
            skip
        }),
        prisma.mediaAsset.count({ where })
    ])

    return { data, total, page, limit }
}

export async function deleteMediaAsset(id: string) {
    await requireAdmin();
    const asset = await prisma.mediaAsset.findUnique({ where: { id } })
    if (!asset) return { success: false, error: 'Asset not found' }

    // Check Usage (Optimized string search)
    const usage: { type: string, name: string, link: string }[] = []
    const assetUrl = asset.url

    // 1. Pages/Sections content - Page model in this schema doesn't have 'content', only 'sections' 
    const pages: any[] = await prisma.$queryRaw`
        SELECT "id", "title" FROM "Page" 
        WHERE "id" IN (
            SELECT "pageId" FROM "Section" 
            WHERE "content"::text LIKE ${`%${assetUrl}%`}
        )
    `

    for (const p of pages) {
        usage.push({ type: 'Page', name: p.title, link: `/admin/pages/${p.id}/builder` })
    }

    // 2. Settings
    const [globalParams, header, footer] = await Promise.all([
        prisma.globalSettings.findFirst(),
        prisma.headerSettings.findFirst(),
        prisma.footerSettings.findFirst()
    ])

    if (globalParams && JSON.stringify(globalParams).includes(assetUrl)) usage.push({ type: 'Settings', name: 'Global Settings', link: '/admin/settings' });
    if (header && JSON.stringify(header).includes(assetUrl)) usage.push({ type: 'Layout', name: 'Header', link: '/admin/layout' });
    if (footer && JSON.stringify(footer).includes(assetUrl)) usage.push({ type: 'Layout', name: 'Footer', link: '/admin/layout' });

    // 3. Sounds
    const matchingSounds = await prisma.pageSound.findMany({
        where: { audioUrl: assetUrl }
    })
    for (const s of matchingSounds) {
        usage.push({ type: 'Page Sound', name: s.pageName || s.pagePath, link: '/admin/sounds' })
    }

    if (usage.length > 0) {
        return { success: false, error: 'Asset is in use', usage }
    }

    // Delete file
    try {
        const relativePath = asset.url.startsWith('/') ? asset.url.slice(1) : asset.url
        const filePath = path.join(process.cwd(), 'public', relativePath.replace(/\//g, path.sep))

        // Safety: ensure inside public folder (simple check)
        if (!filePath.includes(path.join(process.cwd(), 'public'))) {
            return { success: false, error: 'Invalid file path security' }
        }

        try {
            await unlink(filePath)
        } catch (e) {
            console.warn("File not found on disk, deleting DB record anyway", e)
        }

        await prisma.mediaAsset.delete({ where: { id } })
        revalidatePath('/admin/media')
        return { success: true }
    } catch (e) {
        console.error("Delete failed:", e)
        return { success: false, error: 'Delete failed' }
    }
}

export async function updateMediaDetails(id: string, data: { title?: string, altText?: string }) {
    await requireAdmin();
    try {
        await prisma.mediaAsset.update({
            where: { id },
            data: {
                title: data.title,
                altText: data.altText
            }
        })
        revalidatePath('/admin/media')
        return { success: true }
    } catch (error) {
        console.error("Update failed:", error)
        return { success: false, error: 'Failed to update details' }
    }
}
