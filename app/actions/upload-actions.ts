'use server';

import { S3Client, PutObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3';
import { writeFile, mkdir, unlink } from 'fs/promises';
import path from 'path';
import { existsSync } from 'fs';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/admin-auth';
import { isDemoMode } from '@/lib/demo-mode';

const STORAGE_PROVIDER = process.env.STORAGE_PROVIDER || 'local';
const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB

const ALLOWED_MIME_EXT: Record<string, string> = {
    'image/png': 'png',
    'image/jpeg': 'jpg',
    'image/webp': 'webp',
    'image/gif': 'gif',
    'image/svg+xml': 'svg',
    'application/pdf': 'pdf',
    'audio/mpeg': 'mp3',
    'audio/wav': 'wav',
    'audio/ogg': 'ogg',
};

const S3 = new S3Client({
    region: 'auto',
    endpoint: process.env.R2_ENDPOINT || '',
    credentials: {
        accessKeyId: process.env.R2_ACCESS_KEY_ID || '',
        secretAccessKey: process.env.R2_SECRET_ACCESS_KEY || '',
    },
});

type ActionResponse = { success: true; url: string } | { success: false; error: string };

function safeFilename(rawName: string | undefined, mimeType: string): string {
    const ext = ALLOWED_MIME_EXT[mimeType];
    if (!ext) {
        throw new Error(`Unsupported file type: ${mimeType}`);
    }
    const base = path
        .basename(rawName || 'upload')
        .replace(/\.[^/.]+$/, '')
        .replace(/[^a-zA-Z0-9_-]/g, '')
        .slice(0, 60) || 'asset';
    return `${Date.now()}-${Math.round(Math.random() * 1e9)}-${base}.${ext}`;
}

export async function saveBuffer(buffer: Buffer, mimeType: string, filename?: string): Promise<ActionResponse> {
    try {
        await requireAdmin();
    } catch (e: any) {
        return { success: false, error: e.message || 'Unauthorized' };
    }

    if (!ALLOWED_MIME_EXT[mimeType]) {
        return { success: false, error: `File type not allowed: ${mimeType}` };
    }
    if (buffer.length === 0 || buffer.length > MAX_UPLOAD_BYTES) {
        return { success: false, error: 'File size must be between 1 byte and 10 MB.' };
    }

    let finalFilename: string;
    try {
        finalFilename = safeFilename(filename, mimeType);
    } catch (e: any) {
        return { success: false, error: e.message };
    }

    try {
        if (!isDemoMode() && STORAGE_PROVIDER === 'r2' && process.env.R2_ENDPOINT) {
            await S3.send(
                new PutObjectCommand({
                    Bucket: process.env.R2_BUCKET_NAME || 'shivastra-assets',
                    Key: finalFilename,
                    Body: buffer,
                    ContentType: mimeType,
                })
            );
            const publicUrl = `${(process.env.R2_PUBLIC_BASE_URL || '').replace(/\/+$/, '')}/${finalFilename}`;
            await prisma.mediaAsset.upsert({
                where: { url: publicUrl },
                update: { size: buffer.length, updatedAt: new Date() },
                create: {
                    url: publicUrl,
                    filename: finalFilename,
                    type: mimeType.split('/')[0],
                    mimeType,
                    size: buffer.length,
                    meta: {},
                },
            });
            return { success: true, url: publicUrl };
        }

        const uploadsDir = path.resolve(process.cwd(), 'public', 'uploads');
        await mkdir(uploadsDir, { recursive: true });
        const filePath = path.resolve(uploadsDir, finalFilename);
        if (!filePath.startsWith(uploadsDir + path.sep)) {
            return { success: false, error: 'Invalid upload destination.' };
        }

        await writeFile(filePath, buffer);
        const publicUrl = `/uploads/${finalFilename}`;

        await prisma.mediaAsset.upsert({
            where: { url: publicUrl },
            update: { size: buffer.length, updatedAt: new Date() },
            create: {
                url: publicUrl,
                filename: finalFilename,
                type: mimeType.split('/')[0],
                mimeType,
                size: buffer.length,
                meta: {},
            },
        });

        return { success: true, url: publicUrl };
    } catch (error) {
        console.error('Save buffer error:', error);
        return { success: false, error: error instanceof Error ? error.message : 'Failed to save file' };
    }
}

export async function uploadFile(formData: FormData): Promise<ActionResponse> {
    try {
        await requireAdmin();
    } catch (e: any) {
        return { success: false, error: e.message || 'Unauthorized' };
    }

    const file = formData.get('file') as File | null;
    if (!file) {
        return { success: false, error: 'No file uploaded' };
    }

    if (file.size > MAX_UPLOAD_BYTES) {
        return { success: false, error: 'File exceeds maximum allowed size of 10 MB.' };
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    return saveBuffer(buffer, file.type, file.name);
}

export async function deleteFile(fileUrl: string): Promise<ActionResponse> {
    try {
        await requireAdmin();
    } catch (e: any) {
        return { success: false, error: e.message || 'Unauthorized' };
    }

    try {
        if (!fileUrl) return { success: false, error: 'No file URL provided' };

        const filename = path.basename(fileUrl.split('?')[0]);
        if (!filename || filename === '.' || filename === '..') {
            return { success: false, error: 'Invalid file URL' };
        }

        if (!isDemoMode() && STORAGE_PROVIDER === 'r2' && process.env.R2_ENDPOINT) {
            const baseUrl = process.env.R2_PUBLIC_BASE_URL;
            if (!baseUrl || !fileUrl.startsWith(baseUrl)) {
                return { success: false, error: 'External URL, skipped delete' };
            }
            await S3.send(
                new DeleteObjectCommand({
                    Bucket: process.env.R2_BUCKET_NAME || 'shivastra-assets',
                    Key: filename,
                })
            );
            return { success: true, url: '' };
        }

        if (!fileUrl.startsWith('/uploads/')) {
            return { success: false, error: 'Not a local upload, skipped delete' };
        }

        const uploadsDir = path.resolve(process.cwd(), 'public', 'uploads');
        const filePath = path.resolve(uploadsDir, filename);
        if (!filePath.startsWith(uploadsDir + path.sep)) {
            return { success: false, error: 'Invalid file path' };
        }

        if (existsSync(filePath)) {
            await unlink(filePath);
            return { success: true, url: '' };
        }
        return { success: false, error: 'File not found locally' };
    } catch (error) {
        console.error('Delete error:', error);
        return { success: false, error: 'Failed to delete file' };
    }
}
