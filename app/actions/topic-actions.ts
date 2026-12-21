'use server'
import { requireAdmin } from '@/lib/admin-auth';

import { prisma } from '@/lib/prisma'

import { revalidatePath } from 'next/cache'

// Get all topics
export async function getTopics() {
    const topics = await prisma.topic.findMany({
        orderBy: { createdAt: 'desc' },
        include: {
            _count: {
                select: { posts: true }
            }
        }
    })
    return topics
}

// Get single topic
export async function getTopic(id: string) {
    const topic = await prisma.topic.findUnique({
        where: { id },
        include: {
            posts: {
                select: {
                    id: true,
                    title: true,
                    slug: true,
                    status: true
                }
            }
        }
    })
    return topic
}

// Get topic by slug
export async function getTopicBySlug(slug: string) {
    const topic = await prisma.topic.findUnique({
        where: { slug },
        include: {
            posts: {
                where: {
                    status: 'published',
                    editorialStatus: 'approved'
                },
                orderBy: { publishedAt: 'desc' },
                include: {
                    author: true
                }
            }
        }
    })
    return topic
}

// Create topic
export async function createTopic(data: any) {
    await requireAdmin();
    const topic = await prisma.topic.create({
        data: {
            name: data.name,
            slug: data.slug,
            description: data.description,
            isPillar: data.isPillar || false
        }
    })
    revalidatePath('/admin/topics')
    return topic
}

// Update topic
export async function updateTopic(id: string, data: any) {
    await requireAdmin();
    const topic = await prisma.topic.update({
        where: { id },
        data: {
            name: data.name,
            slug: data.slug,
            description: data.description,
            isPillar: data.isPillar || false
        }
    })
    revalidatePath('/admin/topics')
    revalidatePath(`/admin/topics/${id}`)
    revalidatePath('/blog')
    return topic
}

// Delete topic (only if no posts assigned)
export async function deleteTopic(id: string) {
    await requireAdmin();
    // Check if topic has posts
    const topic = await prisma.topic.findUnique({
        where: { id },
        include: {
            _count: {
                select: { posts: true }
            }
        }
    })

    if (topic && topic._count.posts > 0) {
        throw new Error('Cannot delete topic with assigned posts')
    }

    await prisma.topic.delete({
        where: { id }
    })

    revalidatePath('/admin/topics')
}
