'use server'
import { requireAdmin } from '@/lib/admin-auth';

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { writeFile, unlink, mkdir } from 'fs/promises'
import { readdir } from 'fs/promises'
import path from 'path'

// --- Types ---
export interface GlobalSoundSettings {
    enabled: boolean
    iconPosition: string
}

export interface PageSoundSettings {
    id?: string
    pagePath: string
    pageName: string
    isEnabled: boolean
    audioUrl: string
    volume: number
    isLoop: boolean
}

// --- Fetch Actions ---

export async function getSoundSettings() {
    try {
        const isBuild = process.env.NEXT_PHASE === 'phase-production-build' || process.env.npm_lifecycle_event === 'build';
        if (isBuild) throw new Error('Skipping DB call during build');

        // 1. Fetch Global Settings
        let globalSettings = await prisma.globalSoundSettings.findUnique({
            where: { id: 'global_sound' }
        })

        if (!globalSettings) {
            globalSettings = await prisma.globalSoundSettings.create({
                data: {
                    id: 'global_sound',
                    enabled: true, // Default to true
                    iconPosition: 'bottom-right'
                }
            })
        }

        // 2. Sync Logic (Auto-Sync)

        // Fetch available audio for defaults
        const availableFiles = await getAvailableAudioFiles()
        const defaultAudio = availableFiles.length > 0 ? availableFiles[0] : null

        // Fetch all DB Pages
        const dbPages = await prisma.page.findMany()
        const dynamicPaths = dbPages.map(p => ({
            path: p.slug.startsWith('/') ? p.slug : `/${p.slug}`,
            name: p.title
        }))

        const allKnownPaths = [...dynamicPaths] // Only DB pages
        const allKnownPathStrings = allKnownPaths.map(p => p.path)

        // A. Add missing
        for (const p of allKnownPaths) {
            const exists = await prisma.pageSound.findUnique({ where: { pagePath: p.path } })
            if (!exists) {
                await prisma.pageSound.create({
                    data: {
                        pagePath: p.path,
                        pageName: p.name,
                        isEnabled: true,
                        volume: 50,
                        isLoop: true,
                        audioUrl: defaultAudio
                    }
                })
            }
        }

        // B. Remove orphans (sounds for pages that no longer exist)
        const currentSounds = await prisma.pageSound.findMany()
        for (const sound of currentSounds) {
            if (!allKnownPathStrings.includes(sound.pagePath)) {
                // It's an orphan
                await prisma.pageSound.delete({ where: { id: sound.id } })
            }
        }

        // 3. Re-Fetch All Page Sounds (Clean List)
        const pageSounds = await prisma.pageSound.findMany({
            orderBy: { pagePath: 'asc' }
        })

        return {
            global: globalSettings,
            pages: pageSounds
        }
    } catch (error) {
        console.warn('Failed to fetch/sync Sound settings (using defaults):', error)
        return {
            global: { enabled: false, iconPosition: 'bottom-right' },
            pages: []
        }
    }
}

export async function getAvailableAudioFiles() {
    try {
        const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'audio')
        const files = await readdir(uploadDir)
        // Filter for audio extensions if needed, or just return all files
        return files.filter(f => f.match(/\.(mp3|wav|ogg|m4a)$/i)).map(f => `/uploads/audio/${f}`)
    } catch (e) {
        console.error("Error listing audio files:", e)
        return []
    }
}

// --- Update Actions ---

export async function updateGlobalSoundSettings(formData: FormData) {
    await requireAdmin();
    const enabled = formData.get('enabled') === 'on'
    const iconPosition = formData.get('iconPosition') as string || 'bottom-right'

    await prisma.globalSoundSettings.upsert({
        where: { id: 'global_sound' },
        update: { enabled, iconPosition },
        create: { id: 'global_sound', enabled, iconPosition }
    })

    revalidatePath('/admin/sounds')
    revalidatePath('/', 'layout') // Revalidate global layout
}

export async function updatePageSound(pageId: string, formData: FormData) {
    await requireAdmin();
    const isEnabled = formData.get('isEnabled') === 'on'
    const volume = parseInt(formData.get('volume') as string || '50')
    const isLoop = formData.get('isLoop') === 'on'

    // Audio Source Logic
    const sourceType = formData.get('sourceType') as string // 'upload' | 'select' | 'url'
    const audioFile = formData.get('audioFile') as File | null
    const selectedAudio = formData.get('selectedAudio') as string
    const directUrl = formData.get('directUrl') as string
    const existingAudioUrl = formData.get('existingAudioUrl') as string

    let finalAudioUrl = existingAudioUrl

    if (sourceType === 'upload' && audioFile && audioFile.size > 0) {
        console.log("Receiving audio file:", audioFile.name, "Size:", audioFile.size);
        if (audioFile.size > 10 * 1024 * 1024) { // Increased limit to 10MB
            console.warn("Large file upload");
        }

        const buffer = Buffer.from(await audioFile.arrayBuffer())
        const filename = `${Date.now()}-${audioFile.name.replace(/[^a-zA-Z0-9.-]/g, '')}`
        const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'audio')

        try { await mkdir(uploadDir, { recursive: true }) } catch (e) { }
        await writeFile(path.join(uploadDir, filename), buffer)
        finalAudioUrl = `/uploads/audio/${filename}`

        // Register to Media Library
        try {
            await prisma.mediaAsset.upsert({
                where: { url: finalAudioUrl },
                update: {},
                create: {
                    url: finalAudioUrl,
                    filename: filename,
                    type: 'audio',
                    mimeType: audioFile.type || 'audio/mpeg',
                    size: buffer.length,
                    meta: {},
                }
            })
        } catch (e) { console.error("Media Asset Register Error", e) }

    } else if (sourceType === 'select' && selectedAudio) {
        finalAudioUrl = selectedAudio
    } else if (sourceType === 'url' && directUrl) {
        finalAudioUrl = directUrl
    }

    await prisma.pageSound.update({
        where: { id: pageId },
        data: {
            isEnabled,
            volume,
            isLoop,
            audioUrl: finalAudioUrl
        }
    })

    revalidatePath('/admin/sounds')
    revalidatePath('/', 'layout')
}

// Action to create a new page sound (called when new page is added or manually)
export async function createPageSound(pagePath: string, pageName: string) {
    await requireAdmin();
    // Check if exists
    const existing = await prisma.pageSound.findUnique({ where: { pagePath } })
    if (existing) return existing

    const availableFiles = await getAvailableAudioFiles()
    const defaultAudio = availableFiles.length > 0 ? availableFiles[0] : null

    const newSound = await prisma.pageSound.create({
        data: {
            pagePath,
            pageName,
            isEnabled: true,
            volume: 50,
            audioUrl: defaultAudio,
            isLoop: true,
        }
    })

    revalidatePath('/admin/sounds')
    return newSound
}

export async function deletePageSoundAudio(pageId: string) {
    await requireAdmin();
    const pageSound = await prisma.pageSound.findUnique({ where: { id: pageId } })
    if (pageSound?.audioUrl && pageSound.audioUrl.startsWith('/uploads/audio/')) {
        try {
            const oldPath = path.join(process.cwd(), 'public', pageSound.audioUrl)
            await unlink(oldPath)
        } catch (e) {
            console.error("Failed to delete file:", e)
        }
    }

    await prisma.pageSound.update({
        where: { id: pageId },
        data: { audioUrl: null }
    })
    revalidatePath('/admin/sounds')
}
