import { getBlogs } from '@/app/actions/blog-actions'
import { getPageBySlug } from '@/app/actions/page-actions'
import { getSeoSettings, getBusinessSettings } from '@/app/actions/seo-actions'
import { SectionRenderer } from '@/components/sections/section-renderer'
import { BlogListingTemplate } from '@/components/templates/blog-listing-template' // Fallback
import { Metadata } from 'next'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { getSiteUrl } from '@/lib/site-config'

// Force dynamic to ensure fresh content
export const dynamic = 'force-dynamic'

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ page?: string }> }): Promise<Metadata> {
    const { page } = await searchParams
    const currentPage = Number(page) || 1
    const { totalPages } = await getBlogs(currentPage, 9)
    const seo = await getSeoSettings()

    // Attempt to get Page Builder Metadata
    const builderPage = await getPageBySlug('blog')

    const url = `${getSiteUrl()}/blog`

    const alternates: any = {
        canonical: currentPage === 1 ? url : `${url}?page=${currentPage}`,
    }

    if (currentPage > 1) {
        alternates.prev = currentPage === 2 ? url : `${url}?page=${currentPage - 1}`
    }
    if (currentPage < totalPages) {
        alternates.next = `${url}?page=${currentPage + 1}`
    }

    return {
        title: builderPage?.metaTitle || 'Blog', // Use Builder Title if available
        description: builderPage?.metaDescription || seo?.defaultMetaDescription || 'Insights, strategies, and success stories for MSME growth.',
        alternates,
        keywords: builderPage?.keywords,
        openGraph: {
            title: builderPage?.ogTitle || 'Insights & Updates | ShivAstra',
            description: builderPage?.ogDescription || 'Latest thoughts on systems, growth, and automation for your business.',
            type: 'website',
            url: '/blog',
            images: builderPage?.ogImage ? [builderPage.ogImage] : undefined
        }
    }
}

export default async function BlogListingPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
    const { page } = await searchParams
    const currentPage = Number(page) || 1
    const { blogs, totalPages } = await getBlogs(currentPage, 9)
    const business = await getBusinessSettings()

    // 1. Fetch Page Builder Source
    const builderPage = await getPageBySlug('blog')

    // 2. Map Sections & Inject Data
    // we strictly look for 'blog_grid' OR 'lib_blog_grid' to inject the posts
    const sections = builderPage?.sections?.map((section: any) => {
        if (section.type === 'blog_grid' || section.type === 'lib_blog_grid') {
            return {
                ...section,
                content: {
                    ...section.content,
                    props: {
                        ...(section.content?.props || {}),
                        posts: blogs.map(b => ({
                            title: b.title,
                            excerpt: b.excerpt,
                            date: b.publishedAt ? new Date(b.publishedAt).toLocaleDateString() : 'Recent',
                            author: b.author?.name || 'ShivAstra Team',
                            image: b.featuredImage,
                            category: b.topic?.name || 'Article',
                            slug: b.slug
                        })),
                        displayLimit: 100 // Show all we fetched
                    }
                }
            }
        }
        return section
    }) || []

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: 'ShivAstra Blog',
        description: 'Insights, strategies, and success stories for MSME growth.',
        url: `${getSiteUrl()}/blog`,
        publisher: {
            '@type': 'Organization',
            name: business?.businessName || 'ShivAstra',
            logo: business?.logoUrl ? {
                '@type': 'ImageObject',
                url: business.logoUrl
            } : undefined
        }
    }

    const breadcrumbLd = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: getSiteUrl()
            },
            {
                '@type': 'ListItem',
                position: 2,
                name: 'Blog',
                item: `${getSiteUrl()}/blog`
            }
        ]
    }

    return (
        <main className="min-h-screen bg-background transition-colors duration-300">
            {/* Structured Data */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
            />

            {sections.length > 0 ? (
                <div className="w-full">
                    <SectionRenderer sections={sections} />
                </div>
            ) : (
                // Fallback Layout if Page Builder "blog" page is missing/empty
                <BlogListingTemplate
                    blogs={blogs}
                    currentPage={currentPage}
                    totalPages={totalPages}
                />
            )}

            {/* Pagination - Appended after Builder Content */}
            {totalPages > 1 && (
                <div className="pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-wrap justify-center mt-6 gap-2">
                        {/* Previous */}
                        {currentPage > 1 ? (
                            <Link
                                href={currentPage === 2 ? '/blog' : `/blog?page=${currentPage - 1}`}
                                className="w-10 h-10 flex items-center justify-center rounded-lg bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-[var(--matte-blue)] hover:text-[var(--matte-blue)] transition-colors"
                                aria-label="Previous Page"
                            >
                                <ChevronLeft size={18} />
                            </Link>
                        ) : (
                            <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-slate-50 dark:bg-slate-900/50 text-slate-300 dark:text-slate-700 border border-slate-100 dark:border-slate-800 cursor-not-allowed">
                                <ChevronLeft size={18} />
                            </div>
                        )}

                        {/* Page Numbers */}
                        {Array.from({ length: totalPages }).map((_, i) => (
                            <Link
                                key={i}
                                href={i === 0 ? '/blog' : `/blog?page=${i + 1}`}
                                className={`w-10 h-10 flex items-center justify-center rounded-lg font-medium transition-colors ${currentPage === i + 1
                                    ? 'bg-[var(--matte-blue)] text-white'
                                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-[var(--matte-blue)]'
                                    }`}
                            >
                                {i + 1}
                            </Link>
                        ))}

                        {/* Next */}
                        {currentPage < totalPages ? (
                            <Link
                                href={`/blog?page=${currentPage + 1}`}
                                className="w-10 h-10 flex items-center justify-center rounded-lg bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-[var(--matte-blue)] hover:text-[var(--matte-blue)] transition-colors"
                                aria-label="Next Page"
                            >
                                <ChevronRight size={18} />
                            </Link>
                        ) : (
                            <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-slate-50 dark:bg-slate-900/50 text-slate-300 dark:text-slate-700 border border-slate-100 dark:border-slate-800 cursor-not-allowed">
                                <ChevronRight size={18} />
                            </div>
                        )}
                    </div>
                </div>
            )}
        </main>
    )
}
