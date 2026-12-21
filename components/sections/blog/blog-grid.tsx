'use client'

import { SectionWrapper } from '../section-wrapper'
import { Calendar, User, ArrowRight } from 'lucide-react'
import Image from 'next/image'
import { EditableText } from '@/components/section-kit'
import { useEffect, useState } from 'react'
import Link from 'next/link'

interface BlogGridProps {
    headline?: string
    subheadline?: string
    displayLimit?: number
    showCategories?: boolean
    posts?: any[]
    style?: any
    isEditing?: boolean
    onUpdate?: (data: any) => void
    // Legacy support (optional)
    content?: { props?: any; style?: any }
}

export function BlogGrid({
    headline = 'Latest Insights',
    subheadline = 'Explore our latest articles and updates.',
    displayLimit = 3,
    showCategories = true,
    posts = [],
    content, // Legacy capture
    isEditing,
    onUpdate,
    style
}: BlogGridProps) {
    // If content.props exists (legacy direct usage), overwrite defaults
    if (content?.props) {
        headline = content.props.headline ?? headline
        subheadline = content.props.subheadline ?? subheadline
        displayLimit = content.props.displayLimit ?? displayLimit
        showCategories = content.props.showCategories ?? showCategories
        posts = content.props.posts ?? posts
    }

    // State for client-side fetching
    const [fetchedPosts, setFetchedPosts] = useState<any[]>([])

    // Effect: Fetch posts if none provided and not in builder mode
    useEffect(() => {
        if (!isEditing && posts.length === 0) {
            const fetchPosts = async () => {
                try {
                    // Import dynamically to avoid server-action issues in some contexts
                    const { getBlogs } = await import('@/app/actions/blog-actions')
                    const { blogs } = await getBlogs(1, displayLimit)

                    // Map to component format
                    const mapped = blogs.map(b => ({
                        title: b.title,
                        excerpt: b.excerpt,
                        date: b.publishedAt ? new Date(b.publishedAt).toLocaleDateString() : 'Recent',
                        author: b.author?.name || 'ShivAstra Team',
                        image: b.featuredImage,
                        category: b.topic?.name || 'Article',
                        slug: b.slug
                    }))
                    setFetchedPosts(mapped)
                } catch (err) {
                    console.error('Failed to fetch blog posts for grid:', err)
                }
            }
            fetchPosts()
        }
    }, [isEditing, posts.length, displayLimit])

    // In a real app, if posts are empty and we are in builder, show dummies
    const displayPosts = (posts && posts.length > 0) ? posts : (isEditing ? DUMMY_POSTS : fetchedPosts)

    return (
        <SectionWrapper style={style || content?.style || {}}>
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold mb-4">
                    <EditableText
                        value={headline}
                        isEditing={isEditing}
                        onChange={(val) => onUpdate?.({ headline: val, subheadline, displayLimit, showCategories, posts })}
                    />
                </h2>
                <div className="text-muted-foreground max-w-2xl mx-auto">
                    <EditableText
                        value={subheadline}
                        isEditing={isEditing}
                        onChange={(val) => onUpdate?.({ headline, subheadline: val, displayLimit, showCategories, posts })}
                    />
                </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {displayPosts.slice(0, displayLimit).map((post: any, idx: number) => {
                    const CardContent = (
                        <article className="group bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border flex flex-col h-full">
                            {/* Image */}
                            <div className="relative h-52 overflow-hidden bg-muted">
                                {post.image && (
                                    <Image
                                        src={post.image}
                                        alt={post.title}
                                        fill
                                        className="object-cover transform group-hover:scale-105 transition-transform duration-500"
                                    />
                                )}
                                {showCategories && (
                                    <div className="absolute top-4 left-4">
                                        <span className="px-3 py-1 bg-background/90 backdrop-blur text-xs font-bold rounded-full text-blue-600">
                                            {post.category || 'Article'}
                                        </span>
                                    </div>
                                )}
                            </div>

                            {/* Content */}
                            <div className="p-6 flex flex-col flex-grow">
                                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                                    <div className="flex items-center gap-1">
                                        <Calendar size={12} />
                                        <span>{post.date || 'Recent'}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <User size={12} />
                                        <span>{post.author || 'Team'}</span>
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold mb-3 group-hover:text-blue-600 transition-colors line-clamp-2 text-card-foreground">
                                    {post.title || 'Untitled Post'}
                                </h3>

                                <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                                    {post.excerpt || 'No description available.'}
                                </p>

                                <div className="mt-auto pt-4 border-t border-border flex items-center justify-between">
                                    <span className="text-sm font-semibold text-blue-600 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                                        Read Article <ArrowRight size={14} />
                                    </span>
                                </div>
                            </div>
                        </article>
                    )

                    return post.slug ? (
                        <Link key={idx} href={`/blog/${post.slug}`} className="block h-full">
                            {CardContent}
                        </Link>
                    ) : (
                        <div key={idx} className="h-full">
                            {CardContent}
                        </div>
                    )
                })}
            </div>

            {displayPosts.length === 0 && (
                <div className="text-center py-12 bg-muted/30 border border-dashed border-border rounded-lg text-muted-foreground">
                    <p>No posts found. Add blog posts in the CMS.</p>
                </div>
            )}
        </SectionWrapper>
    )
}

const DUMMY_POSTS: any[] = []
