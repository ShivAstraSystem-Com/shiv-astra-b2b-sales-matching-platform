import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

/**
 * Phase 7B: Blog Performance Signals
 * Server-side view tracking endpoint
 * No cookies, no user-level tracking
 */
export async function POST(request: NextRequest) {
    try {
        const { blogId } = await request.json()

        if (!blogId) {
            return NextResponse.json({ error: 'Blog ID required' }, { status: 400 })
        }

        // Increment view count
        await prisma.blogPost.update({
            where: { id: blogId },
            data: {
                viewCount: {
                    increment: 1
                }
            }
        })

        return NextResponse.json({ success: true })
    } catch (error) {
        console.error('View tracking error:', error)
        return NextResponse.json({ error: 'Failed to track view' }, { status: 500 })
    }
}
