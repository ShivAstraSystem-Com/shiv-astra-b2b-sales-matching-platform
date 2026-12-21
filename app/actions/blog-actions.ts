'use server'
import { requireAdmin } from '@/lib/admin-auth';

import { prisma } from '@/lib/prisma'

import { revalidatePath } from 'next/cache'

// --- AUTHORS ---

// --- AUTHORS ---

export async function getAuthors() {
    return await prisma.author.findMany({
        orderBy: { updatedAt: 'desc' }
    })
}

export async function getAuthor(id: string) {
    return await prisma.author.findUnique({
        where: { id }
    })
}

// Phase 6A: Author Profile Pages
export async function getAuthorBySlug(slug: string) {
    return await prisma.author.findUnique({
        where: { slug },
        include: {
            blogPosts: {
                where: {
                    status: 'published',
                    editorialStatus: { in: ['approved', 'published'] }
                },
                orderBy: { publishedAt: 'desc' },
                select: {
                    id: true,
                    title: true,
                    slug: true,
                    excerpt: true,
                    featuredImage: true,
                    publishedAt: true
                }
            }
        }
    })
}

export async function createAuthor(data: any) {
    await requireAdmin();
    const author = await prisma.author.create({
        data: {
            name: data.name,
            slug: data.slug || data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
            profileImage: data.profileImage,
            bio: data.bio,
            role: data.role,
            socialLinks: data.socialLinks || {},
            isActive: data.isActive !== undefined ? data.isActive : true
        }
    })
    revalidatePath('/admin/authors')
    return author
}

export async function updateAuthor(id: string, data: any) {
    await requireAdmin();
    const author = await prisma.author.update({
        where: { id },
        data: {
            name: data.name,
            slug: data.slug,
            profileImage: data.profileImage,
            bio: data.bio,
            role: data.role,
            socialLinks: data.socialLinks || {},
            isActive: data.isActive
        }
    })
    revalidatePath('/admin/authors')
    revalidatePath(`/admin/authors/${id}`)
    return author
}

export async function deleteAuthor(id: string) {
    await requireAdmin();
    await prisma.author.delete({
        where: { id }
    })
    revalidatePath('/admin/authors')
}

// --- BLOG POSTS ---

export async function getBlogs(page = 1, limit = 10, showAll = false) {
    const skip = (page - 1) * limit
    const where: any = showAll ? {} : {
        status: 'published',
        editorialStatus: { in: ['approved', 'published'] },
        publishedAt: { not: null },
        author: {
            isActive: true
        }
    }

    const [blogs, total] = await Promise.all([
        prisma.blogPost.findMany({
            where,
            skip,
            take: limit,
            orderBy: { publishedAt: 'desc' },
            include: { author: true, topic: true }
        }),
        prisma.blogPost.count({ where })
    ])
    return { blogs, total, totalPages: Math.ceil(total / limit) }
}

export async function getBlogBySlug(slug: string) {
    return await prisma.blogPost.findUnique({
        where: { slug },
        include: { author: true, topic: true }  // Phase 5A
    })
}

export async function getRelatedBlogs(currentSlug: string, limit = 3) {
    return await prisma.blogPost.findMany({
        where: {
            status: 'published',
            editorialStatus: { in: ['approved', 'published'] },
            slug: { not: currentSlug }
        },
        orderBy: { publishedAt: 'desc' },
        take: limit,
        include: { author: true }
    })
}

export async function getBlog(id: string) {
    return await prisma.blogPost.findUnique({
        where: { id },
        include: { author: true }
    })
}

export async function createBlog(data: any) {
    await requireAdmin();
    let slug = data.slug
    if (!slug) {
        slug = data.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
    }

    const blog = await prisma.blogPost.create({
        data: {
            title: data.title,
            slug,
            excerpt: data.excerpt,
            content: data.content,
            // Phase 4A: Guardrail
            status: (data.status === 'published' && !['approved', 'published'].includes(data.editorialStatus || 'draft')) ? 'draft' : (data.status || 'draft'),
            featuredImage: data.featuredImage,
            publishedAt: data.status === 'published' ? new Date() : null,
            seoTitle: data.seoTitle,
            seoDescription: data.seoDescription,
            seoKeywords: data.seoKeywords,
            authorId: data.authorId,
            // Phase 3
            internalNotes: data.internalNotes,
            lastReviewedAt: data.lastReviewedAt ? new Date(data.lastReviewedAt) : null,
            relatedBlogSlugs: data.relatedBlogSlugs || [],
            relatedServiceSlugs: data.relatedServiceSlugs || [],
            // Phase 4A
            editorialStatus: data.editorialStatus || 'draft',
            editorName: data.editorName,
            topicId: data.topicId || null,  // Phase 5A
            showCta: data.showCta !== undefined ? data.showCta : true, // Phase 6B
            primaryService: data.primaryService || 'none' // Phase 7C
        }
    })
    revalidatePath('/admin/blog')
    return blog
}

export async function updateBlog(id: string, data: any) {
    await requireAdmin();
    // Phase 4A: Guardrail - cannot move to 'published' unless 'approved'
    const finalStatus = (data.status === 'published' && !['approved', 'published'].includes(data.editorialStatus))
        ? 'draft'
        : data.status;

    const blog = await prisma.blogPost.update({
        where: { id },
        data: {
            title: data.title,
            slug: data.slug,
            excerpt: data.excerpt,
            content: data.content,
            status: finalStatus,
            featuredImage: data.featuredImage,
            updatedAt: new Date(),
            seoTitle: data.seoTitle,
            seoDescription: data.seoDescription,
            authorId: data.authorId,
            publishedAt: data.status === 'published' && !data.publishedAt ? new Date() : data.publishedAt,
            // Phase 3
            internalNotes: data.internalNotes,
            lastReviewedAt: data.lastReviewedAt ? new Date(data.lastReviewedAt) : null,
            relatedBlogSlugs: data.relatedBlogSlugs || [],
            relatedServiceSlugs: data.relatedServiceSlugs || [],
            seoKeywords: data.seoKeywords,
            // Phase 4A
            editorialStatus: data.editorialStatus,
            editorName: data.editorName,
            // Phase 5A
            topicId: data.topicId || null
        }
    })
    revalidatePath('/admin/blog')
    revalidatePath(`/admin/blog/${id}`)
    revalidatePath('/blog')
    revalidatePath(`/blog/${blog.slug}`)
    return blog
}

export async function deleteBlog(id: string) {
    await requireAdmin();
    await prisma.blogPost.delete({
        where: { id }
    })
    revalidatePath('/admin/blog')
}

// Phase 5B: Internal Linking Intelligence
export async function validateBlogSlugs(slugs: string[]) {
    const results = await Promise.all(
        slugs.map(async (slug) => {
            const blog = await prisma.blogPost.findUnique({
                where: { slug: slug.trim() },
                select: { id: true, title: true, slug: true, status: true }
            })
            return {
                slug: slug.trim(),
                exists: !!blog,
                title: blog?.title || null,
                status: blog?.status || null
            }
        })
    )
    return results
}
