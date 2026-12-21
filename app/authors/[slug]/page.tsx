import { getAuthorBySlug } from '@/app/actions/blog-actions'
import { getBusinessSettings } from '@/app/actions/seo-actions'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Calendar, ExternalLink } from 'lucide-react'
import type { Metadata } from 'next'
import { getSiteUrl } from '@/lib/site-config'

type Props = {
    params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params
    const author = await getAuthorBySlug(slug)

    if (!author) {
        return {
            title: 'Author Not Found'
        }
    }

    const business = await getBusinessSettings()
    const url = `${getSiteUrl()}/authors/${slug}`

    return {
        title: `${author.name} - ${author.role || 'Author'} | ${business?.businessName || 'ShivAstra'}`,
        description: author.bio || `Read articles by ${author.name}, ${author.role || 'Author'} at ${business?.businessName || 'ShivAstra'}.`,
        openGraph: {
            title: `${author.name} - ${author.role || 'Author'}`,
            description: author.bio || `Read articles by ${author.name}`,
            url,
            type: 'profile',
            images: author.profileImage ? [{ url: author.profileImage }] : []
        },
        twitter: {
            card: 'summary',
            title: `${author.name} - ${author.role || 'Author'}`,
            description: author.bio || `Read articles by ${author.name}`,
            images: author.profileImage ? [author.profileImage] : []
        }
    }
}

export default async function AuthorProfilePage({ params }: Props) {
    const { slug } = await params
    const author = await getAuthorBySlug(slug)

    if (!author) {
        notFound()
    }

    const business = await getBusinessSettings()
    const url = `${getSiteUrl()}/authors/${slug}`

    // Phase 6A: Person Schema for E-E-A-T
    const personSchema = {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: author.name,
        jobTitle: author.role,
        description: author.bio,
        image: author.profileImage,
        url,
        sameAs: Object.values(author.socialLinks || {}).filter(Boolean),
        worksFor: {
            '@type': 'Organization',
            name: business?.businessName || 'ShivAstra'
        }
    }

    return (
        <div className="min-h-screen bg-white">
            {/* Structured Data */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
            />

            <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
                <Link href="/blog" className="inline-flex items-center gap-2 text-slate-500 hover:text-[var(--matte-blue)] mb-8 transition-colors">
                    <ArrowLeft size={16} /> Back to Blog
                </Link>

                {/* Author Header */}
                <div className="mb-12">
                    <div className="flex flex-col md:flex-row gap-8 items-start">
                        {author.profileImage && (
                            <img
                                src={author.profileImage}
                                alt={author.name}
                                className="w-32 h-32 rounded-full object-cover border-4 border-slate-100"
                            />
                        )}
                        <div className="flex-1">
                            <h1 className="text-4xl font-bold text-slate-900 mb-2">{author.name}</h1>
                            {author.role && (
                                <p className="text-xl text-slate-600 mb-4">{author.role}</p>
                            )}
                            {author.bio && (
                                <p className="text-slate-700 leading-relaxed mb-6">{author.bio}</p>
                            )}

                            {/* Social Links */}
                            {author.socialLinks && Object.keys(author.socialLinks as any).length > 0 && (
                                <div className="flex gap-4">
                                    {(author.socialLinks as any).twitter && (
                                        <a
                                            href={(author.socialLinks as any).twitter}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 text-slate-600 hover:text-[var(--matte-blue)] transition-colors"
                                        >
                                            <ExternalLink size={16} />
                                            Twitter
                                        </a>
                                    )}
                                    {(author.socialLinks as any).linkedin && (
                                        <a
                                            href={(author.socialLinks as any).linkedin}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 text-slate-600 hover:text-[var(--matte-blue)] transition-colors"
                                        >
                                            <ExternalLink size={16} />
                                            LinkedIn
                                        </a>
                                    )}
                                    {(author.socialLinks as any).github && (
                                        <a
                                            href={(author.socialLinks as any).github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 text-slate-600 hover:text-[var(--matte-blue)] transition-colors"
                                        >
                                            <ExternalLink size={16} />
                                            GitHub
                                        </a>
                                    )}
                                    {(author.socialLinks as any).website && (
                                        <a
                                            href={(author.socialLinks as any).website}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 text-slate-600 hover:text-[var(--matte-blue)] transition-colors"
                                        >
                                            <ExternalLink size={16} />
                                            Website
                                        </a>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Published Articles */}
                <div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-6">
                        Published Articles ({author.blogPosts?.length || 0})
                    </h2>

                    {author.blogPosts && author.blogPosts.length > 0 ? (
                        <div className="space-y-6">
                            {author.blogPosts.map((post) => (
                                <article key={post.id} className="border-b border-slate-200 pb-6 last:border-0">
                                    <Link href={`/blog/${post.slug}`} className="group">
                                        <div className="flex gap-6">
                                            {post.featuredImage && (
                                                <img
                                                    src={post.featuredImage}
                                                    alt={post.title}
                                                    className="w-48 h-32 object-cover rounded-lg"
                                                />
                                            )}
                                            <div className="flex-1">
                                                <h3 className="text-xl font-semibold text-slate-900 group-hover:text-[var(--matte-blue)] transition-colors mb-2">
                                                    {post.title}
                                                </h3>
                                                {post.excerpt && (
                                                    <p className="text-slate-600 mb-3 line-clamp-2">{post.excerpt}</p>
                                                )}
                                                {post.publishedAt && (
                                                    <div className="flex items-center gap-2 text-sm text-slate-500">
                                                        <Calendar size={14} />
                                                        <span>{new Date(post.publishedAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </Link>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <p className="text-slate-500 italic">No published articles yet.</p>
                    )}
                </div>
            </div>
        </div>
    )
}
