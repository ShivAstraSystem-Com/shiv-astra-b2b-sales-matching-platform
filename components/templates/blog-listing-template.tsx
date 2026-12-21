
import { BlogGrid } from '@/components/sections/blog/blog-grid'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Link from 'next/link'

interface BlogListingTemplateProps {
    blogs: any[]
    currentPage: number
    totalPages: number
    heroTitle?: string
    heroDescription?: string
}

export function BlogListingTemplate({
    blogs,
    currentPage,
    totalPages,
    heroTitle = "Insights & Updates",
    heroDescription = "Latest thoughts on systems, growth, and automation for your business."
}: BlogListingTemplateProps) {

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
            {/* Blog Hero */}
            <div className="bg-[var(--matte-blue)] text-white py-20 mb-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">{heroTitle}</h1>
                    <p className="text-lg opacity-90 max-w-2xl mx-auto">
                        {heroDescription}
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
                {/* Blog Grid Section */}
                {/* We reuse the BlogGrid component but pass manual posts to ensure consistent rendering */}
                <BlogGrid
                    posts={blogs.map(b => ({
                        title: b.title,
                        excerpt: b.excerpt,
                        date: b.publishedAt ? new Date(b.publishedAt).toLocaleDateString() : 'Recent',
                        author: b.author?.name || 'ShivAstra Team',
                        image: b.featuredImage,
                        category: b.topic?.name || 'Article',
                        slug: b.slug
                    }))}
                    headline=""
                    subheadline=""
                    displayLimit={100} // Show all passed
                    showCategories={true}
                />

                {/* Empty State */}
                {blogs.length === 0 && (
                    <div className="text-center py-20 text-slate-500 dark:text-slate-400">
                        <h3 className="text-xl font-semibold mb-2">No posts found</h3>
                        <p>Check back later for new content.</p>
                    </div>
                )}

                {/* Pagination - Integrated into Template */}
                {totalPages > 1 && (
                    <div className="flex flex-wrap justify-center mt-12 gap-2">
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
                )}
            </div>
        </div>
    )
}
