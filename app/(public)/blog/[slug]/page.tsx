import { getBlogBySlug } from '@/app/actions/blog-actions'
import { getBusinessSettings } from '@/app/actions/seo-actions'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Calendar, User, ArrowLeft, Linkedin, Twitter } from 'lucide-react'
import ShareLinks from '@/components/blog/ShareLinks'
import ReactMarkdown from 'react-markdown'
import { getSiteUrl } from '@/lib/site-config'

interface SocialLinks {
    linkedin?: string;
    twitter?: string;
}

// Force dynamic needed if we are not generating static params
export const dynamic = 'force-dynamic'

type Props = {
    params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params
    const blog = await getBlogBySlug(slug)

    if (!blog) {
        return {
            title: 'Post Not Found | ShivAstra',
        }
    }

    const title = `${blog.seoTitle || blog.title} | ShivAstra Blog`
    const description = blog.seoDescription || blog.excerpt
    const url = `${getSiteUrl()}/blog/${slug}`

    return {
        title,
        description,
        keywords: blog.seoKeywords,
        alternates: {
            canonical: url,
        },
        openGraph: {
            title,
            description: description || undefined,
            url,
            type: 'article',
            publishedTime: blog.publishedAt ? new Date(blog.publishedAt).toISOString() : undefined,
            modifiedTime: blog.updatedAt ? new Date(blog.updatedAt).toISOString() : undefined,
            authors: blog.author ? [blog.author.name] : undefined,
            images: blog.featuredImage ? [{ url: blog.featuredImage, alt: blog.title }] : undefined,
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description: description || undefined,
            images: blog.featuredImage ? [blog.featuredImage] : undefined,
        }
    }
}

export default async function BlogPostPage({ params }: Props) {
    const { slug } = await params
    const blog = await getBlogBySlug(slug)

    if (!blog || blog.status !== 'published' || !['approved', 'published'].includes(blog.editorialStatus)) {
        notFound()
    }

    const business = await getBusinessSettings()
    const siteUrl = getSiteUrl()
    const url = `${siteUrl}/blog/${slug}`

    const articleLd = {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: blog.title,
        description: blog.seoDescription || blog.excerpt,
        image: blog.featuredImage,
        datePublished: blog.publishedAt?.toISOString(),
        dateModified: blog.updatedAt?.toISOString(),
        author: blog.author ? {
            '@type': 'Person',
            name: blog.author.name,
            jobTitle: blog.author.role,
            url: `${getSiteUrl()}/authors/${blog.author.slug}`,  // Phase 6A: Link to author profile
            sameAs: blog.author.socialLinks ? [
                (blog.author.socialLinks as any).linkedin,
                (blog.author.socialLinks as any).twitter
            ].filter(Boolean) : []
        } : undefined,
        publisher: {
            '@type': 'Organization',
            name: business?.businessName || 'ShivAstra',
            logo: business?.logoUrl ? {
                '@type': 'ImageObject',
                url: business.logoUrl
            } : undefined
        },
        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': url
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
            },
            {
                '@type': 'ListItem',
                position: 3,
                name: blog.title,
                item: url
            }
        ]
    }

    // Only show updated date if it's at least 24 hours after publication
    const isUpdated = blog.publishedAt && blog.updatedAt &&
        (new Date(blog.updatedAt).getTime() - new Date(blog.publishedAt).getTime() > 24 * 60 * 60 * 1000)

    const currentUrl = `${getSiteUrl()}/blog/${slug}`;

    return (
        <main className="min-h-screen bg-background pt-24 pb-20">
            {/* Structured Data */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
            />

            {/* Header / Hero */}
            <article className="max-w-4xl mx-auto px-4 sm:px-6">
                <Link href="/blog" className="inline-flex items-center gap-2 text-muted-foreground hover:text-[var(--matte-blue)] mb-8 transition-colors">
                    <ArrowLeft size={16} /> Back to Blog
                </Link>

                <header className="mb-12">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6 font-medium">
                        {/* Phase 5A: Topic Badge */}
                        {blog.topic && (
                            <span className="bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 px-3 py-1 rounded-full text-xs uppercase tracking-wide font-semibold">
                                {blog.topic.name}
                            </span>
                        )}
                        <span className="bg-[var(--matte-blue)]/10 text-[var(--matte-blue)] px-3 py-1 rounded-full text-xs uppercase tracking-wide">
                            Article
                        </span>
                        {blog.publishedAt && (
                            <div className="flex items-center gap-2">
                                <Calendar size={16} />
                                <span>Published: {new Date(blog.publishedAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                                {isUpdated && (
                                    <span className="text-muted-foreground/60">
                                        (Updated: {new Date(blog.updatedAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })})
                                    </span>
                                )}
                            </div>
                        )}
                    </div>

                    <h1 className="text-3xl md:text-5xl font-extrabold text-foreground mb-6 leading-tight">
                        {blog.title}
                    </h1>

                    {/* Author Mini Block */}
                    {blog.author && (
                        <div className="flex items-center gap-4 border-t border-b border-border py-6">
                            {blog.author.profileImage ? (
                                <img src={blog.author.profileImage} alt={blog.author.name} className="w-12 h-12 rounded-full object-cover" />
                            ) : (
                                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                                    <User size={24} />
                                </div>
                            )}
                            <div>
                                <Link href={`/authors/${blog.author.slug}`} className="font-bold text-foreground hover:text-[var(--matte-blue)] transition-colors">
                                    {blog.author.name}
                                </Link>
                                <p className="text-sm text-muted-foreground">{blog.author.role}</p>
                            </div>
                        </div>
                    )}
                </header>

                {/* Featured Image */}
                {blog.featuredImage && (
                    <div className="rounded-2xl overflow-hidden mb-12 shadow-sm bg-muted aspect-video relative">
                        <Image
                            src={blog.featuredImage}
                            alt={blog.title}
                            fill
                            priority
                            sizes="(max-width: 768px) 100vw, 1200px"
                            className="object-cover"
                        />
                    </div>
                )}

                {/* Main Content */}
                <div className="prose prose-slate dark:prose-invert max-w-none prose-headings:font-bold prose-a:text-[var(--matte-blue)] prose-a:no-underline hover:prose-a:underline">
                    {(() => {
                        // Task 5: Internal Link Boost System
                        let optimizedContent = blog.content || '';
                        const keywordMap = [
                            { keyword: "AI automation", href: "/services/ai-automation" },
                            { keyword: "digital transformation", href: "/services" },
                            { keyword: "content system", href: "/services/content-system" },
                            { keyword: "lead to meet", href: "/services/lead-to-meet" }
                        ];

                        keywordMap.forEach(({ keyword, href }) => {
                            // Regex to match keyword not inside a link and only replace the first occurrence globally
                            const regex = new RegExp(`(?<!\\[[^\\]]*)(?<!<a[^>]*>)\\b(${keyword})\\b(?![^<]*<\\/a>)(?![^\\[]*\\])`, 'i')
                            optimizedContent = optimizedContent.replace(regex, `[$1](${href})`)
                        });

                        return (
                            <ReactMarkdown
                                components={{
                                    h1: ({node, ...props}) => <h2 {...props} className="text-3xl font-extrabold mt-8 mb-4 border-b pb-2" />
                                }}
                            >
                                {optimizedContent}
                            </ReactMarkdown>
                        )
                    })()}
                </div>

                {/* Phase 6B: Contextual CTA */}
                {blog.showCta && (
                    <div className="mt-12 p-8 rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 dark:from-slate-900 dark:to-slate-800 border border-border">
                        <div className="max-w-2xl">
                            {(() => {
                                // Topic-based routing logic
                                const topicSlug = blog.topic?.slug || ''
                                let ctaTitle = "Ready to Transform Your Business?"
                                let ctaDescription = "Join our community and get expert guidance on growing your business."
                                let ctaButtonText = "Get Started"
                                let ctaLink = "/contact"

                                if (topicSlug.includes('content')) {
                                    ctaTitle = "Need a Content System That Works?"
                                    ctaDescription = "Discover how our content system can help you create, manage, and scale your content effortlessly."
                                    ctaButtonText = "Explore Content System"
                                    ctaLink = "/services/content-system"
                                } else if (topicSlug.includes('sales') || topicSlug.includes('growth')) {
                                    ctaTitle = "Ready to Scale Your Sales?"
                                    ctaDescription = "Book a consultation and discover how we can help you convert more leads into customers."
                                    ctaButtonText = "Book a Meeting"
                                    ctaLink = "/services/lead-to-meet"
                                }

                                return (
                                    <>
                                        <h3 className="text-2xl font-bold text-foreground mb-3">{ctaTitle}</h3>
                                        <p className="text-muted-foreground mb-6">{ctaDescription}</p>
                                        <Link
                                            href={ctaLink}
                                            className="inline-block px-6 py-3 bg-[var(--matte-blue)] text-white font-semibold rounded-lg hover:bg-[var(--matte-blue)]/90 transition-colors shadow-sm"
                                        >
                                            {ctaButtonText}
                                        </Link>
                                    </>
                                )
                            })()}
                        </div>
                    </div>
                )}

                {/* Phase 7A: Share Links */}
                <ShareLinks
                    blogId={blog.id}
                    blogTitle={blog.title}
                    blogUrl={currentUrl}
                />

                {/* Phase 7C: Content to Services Alignment */}
                {blog.primaryService && blog.primaryService !== 'none' && (
                    <div className="mt-12 p-6 bg-muted/50 rounded-xl border border-border">
                        <p className="text-muted-foreground mb-3">
                            This topic relates to how we approach{' '}
                            <span className="font-semibold text-foreground">
                                {blog.primaryService === 'content-system' ? 'Content System' : 'Lead-to-Meet System'}
                            </span>.
                        </p>
                        <Link
                            href={blog.primaryService === 'content-system' ? '/services/content-system' : '/services/lead-to-meet'}
                            className="text-[var(--matte-blue)] hover:underline text-sm font-medium"
                        >
                            → Learn more about {blog.primaryService === 'content-system' ? 'Content System' : 'Lead-to-Meet System'}
                        </Link>
                    </div>
                )}

                {/* Author Full Bio */}
                {blog.author && (
                    <div className="mt-16 bg-muted/30 rounded-2xl p-8 border border-border">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-6">About the Author</h3>
                        <div className="flex flex-col md:flex-row gap-6 items-start">
                            {blog.author.profileImage ? (
                                <img src={blog.author.profileImage} alt={blog.author.name} className="w-20 h-20 rounded-full object-cover border-4 border-background shadow-sm" />
                            ) : (
                                <div className="w-20 h-20 rounded-full bg-background flex items-center justify-center text-muted-foreground shadow-sm">
                                    <User size={32} />
                                </div>
                            )}
                            <div className="flex-1">
                                <h4 className="text-xl font-bold text-foreground mb-2">{blog.author.name}</h4>
                                <p className="text-muted-foreground mb-4 text-sm leading-relaxed whitespace-pre-line">
                                    {blog.author.bio}
                                </p>
                                {/* Socials */}
                                <div className="flex gap-4">
                                    {(blog.author.socialLinks as SocialLinks)?.linkedin && (
                                        <a href={(blog.author.socialLinks as SocialLinks).linkedin} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-[#0077b5] transition-colors" title="LinkedIn">
                                            <Linkedin size={20} />
                                        </a>
                                    )}
                                    {(blog.author.socialLinks as SocialLinks)?.twitter && (
                                        <a href={(blog.author.socialLinks as SocialLinks).twitter} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-[#1DA1F2] transition-colors" title="Twitter">
                                            <Twitter size={20} />
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Internal Linking (Phase 3) */}
                {(blog.relatedBlogSlugs?.length > 0 || blog.relatedServiceSlugs?.length > 0) && (
                    <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row gap-8">
                        {blog.relatedBlogSlugs?.length > 0 && (
                            <div className="flex-1">
                                <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-4">Related Reading</h4>
                                <ul className="space-y-3">
                                    {blog.relatedBlogSlugs.map((slug: string) => (
                                        <li key={slug}>
                                            <Link href={`/blog/${slug}`} className="text-[var(--matte-blue)] hover:underline font-medium">
                                                {slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        {blog.relatedServiceSlugs?.length > 0 && (
                            <div className="flex-1">
                                <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-4">Related Services</h4>
                                <ul className="space-y-3">
                                    {blog.relatedServiceSlugs.map((slug: string) => (
                                        <li key={slug}>
                                            <Link href={`/services/${slug}`} className="text-[var(--matte-blue)] hover:underline font-medium">
                                                {slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                )}

                {/* Sticky CTA (Right Side or Bottom - kept simple at bottom for now) */}
                <div className="mt-12 p-8 bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl text-white text-center">
                    <h3 className="text-2xl font-bold mb-3">Ready to scale your business?</h3>
                    <p className="text-slate-300 mb-6 max-w-lg mx-auto">
                        Get your free ShivAstra Business Report and see where you can automate and grow.
                    </p>
                    <Link href="/contact" className="inline-block bg-[var(--matte-green)] text-white px-8 py-3 rounded-lg font-bold hover:shadow-lg transition-all transform hover:-translate-y-1">
                        Get Your Free Report
                    </Link>
                </div>

                {/* Related Blogs */}
                {/* We fetch related blogs in the component is better pattern for RSC, but here we can't easily async inside JSX without wrapper. 
                    So we'll fetch them at the top. */}
            </article>

            {/* Related Section Full Width */}
            <RelatedSection currentBlog={blog} />
        </main>
    )
}

async function RelatedSection({ currentBlog }: { currentBlog: any }) {
    // Task 7: Topic Cluster Related Posts System
    let relatedBlogs: any[] = []
    
    const { getRelatedBlogs } = await import('@/app/actions/blog-actions')
    relatedBlogs = await getRelatedBlogs(currentBlog.slug)

    if (relatedBlogs.length === 0) return null

    return (
        <section className="bg-muted/30 py-16 mt-20 border-t border-border">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <h3 className="text-2xl font-bold text-foreground mb-8">Related Insights</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {relatedBlogs.map(blog => (
                        <Link key={blog.id} href={`/blog/${blog.slug}`} className="group block bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-border">
                            <div className="aspect-video bg-muted relative overflow-hidden">
                                {blog.featuredImage && (
                                    <Image 
                                        src={blog.featuredImage} 
                                        alt={blog.title} 
                                        fill
                                        sizes="(max-width: 768px) 100vw, 33vw"
                                        className="object-cover group-hover:scale-105 transition-transform duration-500" 
                                    />
                                )}
                            </div>
                            <div className="p-5">
                                <p className="text-xs font-bold text-[var(--matte-blue)] mb-2 uppercase tracking-wide">Article</p>
                                <h4 className="font-bold text-card-foreground mb-2 line-clamp-2 group-hover:text-[var(--matte-blue)] transition-colors">{blog.title}</h4>
                                <p className="text-sm text-muted-foreground line-clamp-2">{blog.excerpt}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    )
}
