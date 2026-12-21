'use client'

import { getBlog, createBlog, updateBlog, getAuthors, validateBlogSlugs } from '@/app/actions/blog-actions'
import { getTopics } from '@/app/actions/topic-actions'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Save, ExternalLink, AlertTriangle, X } from 'lucide-react'
import { useState, useEffect } from 'react'

export const dynamic = 'force-dynamic'

export default function BlogEditorPage({ params }: { params: Promise<{ id: string }> }) {
    const router = useRouter()
    const [id, setId] = useState<string | null>(null)
    const [blog, setBlog] = useState<any>(null)
    const [authors, setAuthors] = useState<any[]>([])
    const [topics, setTopics] = useState<any[]>([])
    const [isNew, setIsNew] = useState(false)
    const [showQualityModal, setShowQualityModal] = useState(false)
    const [missingFields, setMissingFields] = useState<string[]>([])
    const [pendingFormData, setPendingFormData] = useState<FormData | null>(null)
    const [slugValidation, setSlugValidation] = useState<any[]>([])  // Phase 5B
    const [contentMode, setContentMode] = useState<'markdown' | 'html'>('markdown') // Phase 8: Mixed Content Support

    useEffect(() => {
        params.then(async (p) => {
            setId(p.id)
            setIsNew(p.id === 'new')
            const [blogData, authorsData, topicsData] = await Promise.all([
                p.id !== 'new' ? getBlog(p.id) : null,
                getAuthors(),
                getTopics()
            ])
            setBlog(blogData)
            setAuthors(authorsData)
            setTopics(topicsData)
        })
    }, [])

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)

        // Phase 4B: Quality Gate Check
        const status = formData.get('status')
        if (status === 'published') {
            const missing: string[] = []
            if (!formData.get('excerpt')) missing.push('Excerpt')
            if (!formData.get('featuredImage')) missing.push('Featured Image')
            if (!formData.get('seoTitle')) missing.push('SEO Title')
            if (!formData.get('seoDescription')) missing.push('SEO Description')
            if (!formData.get('authorId')) missing.push('Author')

            if (missing.length > 0) {
                setMissingFields(missing)
                setPendingFormData(formData)
                setShowQualityModal(true)
                return
            }
        }

        await submitForm(formData)
    }

    async function submitForm(formData: FormData, overrideQuality = false) {
        let internalNotes = formData.get('internalNotes') as string || ''

        // Phase 4B: Log quality override
        if (overrideQuality) {
            const timestamp = new Date().toISOString()
            const overrideLog = `\n[${timestamp}] Quality check overridden. Missing: ${missingFields.join(', ')}`
            internalNotes += overrideLog
        }

        const rawData = {
            title: formData.get('title'),
            slug: formData.get('slug') || (formData.get('title') as string).toLowerCase().replace(/[^a-z0-9]+/g, '-'),
            excerpt: formData.get('excerpt'),
            content: formData.get('content'),
            status: formData.get('status'),
            featuredImage: formData.get('featuredImage'),
            authorId: formData.get('authorId'),
            seoTitle: formData.get('seoTitle'),
            seoDescription: formData.get('seoDescription'),
            seoKeywords: formData.get('seoKeywords'),
            internalNotes,
            lastReviewedAt: formData.get('lastReviewedAt'),
            relatedBlogSlugs: (formData.get('relatedBlogSlugs') as string)?.split(',').map(s => s.trim()).filter(Boolean) || [],
            relatedServiceSlugs: (formData.get('relatedServiceSlugs') as string)?.split(',').map(s => s.trim()).filter(Boolean) || [],
            editorialStatus: formData.get('editorialStatus'),
            editorName: formData.get('editorName'),
            topicId: formData.get('topicId') || null,  // Phase 5A
            showCta: formData.get('showCta') === 'on',  // Phase 6B
            primaryService: formData.get('primaryService') || 'none'  // Phase 7C
        }

        if (isNew) {
            await createBlog(rawData)
        } else {
            await updateBlog(id!, rawData)
        }
        router.push('/admin/blog')
    }

    function handleQualityOverride() {
        if (pendingFormData) {
            submitForm(pendingFormData, true)
            setShowQualityModal(false)
            setPendingFormData(null)
        }
    }

    if (!id || (!isNew && !blog)) return <div className="p-8">Loading...</div>

    return (
        <div className="p-8 max-w-5xl mx-auto pb-20">
            <Link href="/admin/blog" className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-800 mb-6">
                <ArrowLeft size={16} /> Back to Blogs
            </Link>

            <form onSubmit={handleSubmit}>
                <div className="flex justify-between items-center mb-8 sticky top-4 bg-slate-50/90 backdrop-blur p-4 -mx-4 rounded-xl z-10 border border-slate-200/50 shadow-sm">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">{isNew ? 'New Blog Post' : 'Edit Post'}</h1>
                        <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                            {isNew ? <span>Drafting new content</span> : <span className="font-mono">{blog?.slug}</span>}
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        {!isNew && blog?.slug && (
                            <a
                                href={`/blog/${blog.slug}`}
                                target="_blank"
                                className="flex items-center gap-2 text-slate-600 px-4 py-2 rounded-lg hover:bg-slate-100 font-medium"
                            >
                                <ExternalLink size={16} />
                                Preview
                            </a>
                        )}
                        <button
                            type="submit"
                            className="flex items-center gap-2 bg-[var(--matte-blue)] text-white px-6 py-2.5 rounded-lg hover:opacity-90 transition-opacity font-medium shadow-sm"
                        >
                            <Save size={18} />
                            <span>{isNew ? 'Create Draft' : 'Save Changes'}</span>
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-8">
                    {/* MAIN CONTENT - LEFT COL */}
                    <div className="col-span-2 space-y-6">

                        {/* EDITOR CARD */}
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Title</label>
                                <input
                                    name="title"
                                    defaultValue={blog?.title}
                                    required
                                    className="w-full px-4 py-3 text-lg font-semibold border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--matte-blue)]"
                                    placeholder="Enter an engaging title..."
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Slug (URL)</label>
                                <input
                                    name="slug"
                                    defaultValue={blog?.slug}
                                    className="w-full px-3 py-2 font-mono text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--matte-blue)] bg-slate-50"
                                    placeholder="auto-generated-from-title"
                                />
                                <p className="text-xs text-slate-400">Leave empty to auto-generate from title.</p>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Short Description (Excerpt)</label>
                                <textarea
                                    name="excerpt"
                                    defaultValue={blog?.excerpt || ''}
                                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--matte-blue)] h-24"
                                    placeholder="Brief summary for listings and SEO..."
                                />
                            </div>

                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <label className="text-sm font-medium text-slate-700">Content</label>
                                    <div className="flex bg-slate-100 p-1 rounded-lg">
                                        <button
                                            type="button"
                                            onClick={() => setContentMode('markdown')}
                                            className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${contentMode === 'markdown'
                                                ? 'bg-white text-slate-900 shadow-sm'
                                                : 'text-slate-500 hover:text-slate-700'
                                                }`}
                                        >
                                            Markdown
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setContentMode('html')}
                                            className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${contentMode === 'html'
                                                ? 'bg-white text-blue-600 shadow-sm'
                                                : 'text-slate-500 hover:text-slate-700'
                                                }`}
                                        >
                                            HTML
                                        </button>
                                    </div>
                                </div>
                                <div className={`border rounded-lg overflow-hidden ${contentMode === 'html' ? 'border-blue-200 ring-4 ring-blue-50' : 'border-slate-200'}`}>
                                    <textarea
                                        name="content"
                                        defaultValue={blog?.content || ''}
                                        className="w-full p-4 border-none focus:ring-0 h-[600px] font-mono text-sm leading-relaxed"
                                        placeholder={
                                            contentMode === 'html'
                                                ? "<div>\n  <h2>Title</h2>\n  <p>Your HTML content here...</p>\n</div>"
                                                : "## Title\n\nYour markdown content here..."
                                        }
                                    />
                                    <div className={`px-4 py-2 text-xs border-t flex justify-between items-center ${contentMode === 'html' ? 'bg-blue-50 text-blue-700 border-blue-100' : 'bg-slate-50 text-slate-500 border-slate-200'
                                        }`}>
                                        <span>
                                            {contentMode === 'html'
                                                ? 'HTML Mode Active. You can use <div>, <span>, style="" and classnames.'
                                                : 'Markdown Mode. Use **bold**, # headings, and > quotes.'}
                                        </span>
                                        {contentMode === 'html' && <span className="font-bold">⚠️ Advanced</span>}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* SEO CARD */}
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
                            <h2 className="text-lg font-semibold text-slate-800 border-b border-slate-100 pb-3">SEO Metadata</h2>
                            <div className="space-y-4">
                                <div>
                                    <label className="text-sm font-medium text-slate-700">SEO Title</label>
                                    <input
                                        name="seoTitle"
                                        defaultValue={blog?.seoTitle || ''}
                                        className="w-full px-3 py-2 border border-slate-200 rounded-lg mt-1"
                                        placeholder="SEO Title (60 chars max)"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-slate-700">SEO Description</label>
                                    <textarea
                                        name="seoDescription"
                                        defaultValue={blog?.seoDescription || ''}
                                        className="w-full px-3 py-2 border border-slate-200 rounded-lg mt-1 h-20"
                                        placeholder="SEO Description (160 chars max)"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-slate-700">SEO Keywords</label>
                                    <input
                                        name="seoKeywords"
                                        defaultValue={blog?.seoKeywords || ''}
                                        className="w-full px-3 py-2 border border-slate-200 rounded-lg mt-1"
                                        placeholder="Keywords (Comma separated)"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* PHASE 3: EDITORIAL & SCALE CARD */}
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
                            <h2 className="text-lg font-semibold text-slate-800 border-b border-slate-100 pb-3">Editorial & Scale readiness</h2>
                            <div className="space-y-4">
                                <div>
                                    <label className="text-sm font-medium text-slate-700">Internal Editorial Notes (Admin Only)</label>
                                    <textarea
                                        name="internalNotes"
                                        defaultValue={blog?.internalNotes || ''}
                                        className="w-full px-3 py-2 border border-slate-200 rounded-lg mt-1 h-24"
                                        placeholder="Internal notes for the team..."
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-sm font-medium text-slate-700">Last Reviewed At</label>
                                        <input
                                            type="date"
                                            name="lastReviewedAt"
                                            defaultValue={blog?.lastReviewedAt ? new Date(blog.lastReviewedAt).toISOString().split('T')[0] : ''}
                                            className="w-full px-3 py-2 border border-slate-200 rounded-lg mt-1"
                                        />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-sm font-medium text-slate-700">Related Blog Slugs</label>
                                        <input
                                            name="relatedBlogSlugs"
                                            defaultValue={blog?.relatedBlogSlugs?.join(', ') || ''}
                                            className="w-full px-3 py-2 border border-slate-200 rounded-lg mt-1 font-mono text-sm"
                                            placeholder="slug-1, slug-2"
                                            onChange={async (e) => {
                                                const slugs = e.target.value.split(',').map(s => s.trim()).filter(Boolean)
                                                if (slugs.length > 0) {
                                                    const validation = await validateBlogSlugs(slugs)
                                                    setSlugValidation(validation)
                                                } else {
                                                    setSlugValidation([])
                                                }
                                            }}
                                        />
                                        <p className="text-[10px] text-slate-400 mt-1">Comma separated slugs of other posts.</p>

                                        {/* Phase 5B: Slug Validation Preview */}
                                        {slugValidation.length > 0 && (
                                            <div className="mt-3 space-y-2 p-3 bg-slate-50 rounded-lg border border-slate-200">
                                                <p className="text-xs font-semibold text-slate-700 mb-2">Link Preview:</p>
                                                {slugValidation.map((item, idx) => (
                                                    <div key={idx} className="flex items-start gap-2 text-xs">
                                                        {item.exists ? (
                                                            <>
                                                                <span className="text-green-600 font-bold">✓</span>
                                                                <div className="flex-1">
                                                                    <span className="font-mono text-slate-600">{item.slug}</span>
                                                                    <span className="mx-2 text-slate-400">→</span>
                                                                    <span className="text-slate-900">{item.title}</span>
                                                                    {item.status === 'draft' && (
                                                                        <span className="ml-2 text-amber-600 text-[10px]">(Draft)</span>
                                                                    )}
                                                                </div>
                                                            </>
                                                        ) : (
                                                            <>
                                                                <span className="text-red-600 font-bold">⚠</span>
                                                                <div className="flex-1">
                                                                    <span className="font-mono text-slate-600">{item.slug}</span>
                                                                    <span className="mx-2 text-slate-400">→</span>
                                                                    <span className="text-red-600 font-semibold">Slug not found</span>
                                                                </div>
                                                            </>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium text-slate-700">Related Service Slugs</label>
                                        <input
                                            name="relatedServiceSlugs"
                                            defaultValue={blog?.relatedServiceSlugs?.join(', ') || ''}
                                            className="w-full px-3 py-2 border border-slate-200 rounded-lg mt-1 font-mono text-sm"
                                            placeholder="service-1, service-2"
                                        />
                                        <p className="text-[10px] text-slate-400 mt-1">Slugs of service pages to link to.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* SIDEBAR - RIGHT COL */}
                    <div className="space-y-6">

                        {/* QUALITY GUARDRAILS */}
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
                            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">Quality Checklist</h2>
                            <div className="space-y-3">
                                {!blog?.excerpt && (
                                    <div className="flex items-start gap-2 text-amber-600 text-sm bg-amber-50 p-2 rounded-lg border border-amber-100">
                                        <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                                        <span>Excerpt is missing. This impacts search snippets.</span>
                                    </div>
                                )}
                                {!blog?.featuredImage && (
                                    <div className="flex items-start gap-2 text-amber-600 text-sm bg-amber-50 p-2 rounded-lg border border-amber-100">
                                        <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                                        <span>Featured image missing. Affects social sharing.</span>
                                    </div>
                                )}
                                {(!blog?.seoTitle || !blog?.seoDescription) && (
                                    <div className="flex items-start gap-2 text-amber-600 text-sm bg-amber-50 p-2 rounded-lg border border-amber-100">
                                        <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                                        <span>SEO metadata incomplete. Google might auto-generate it.</span>
                                    </div>
                                )}
                                {!blog?.authorId && (
                                    <div className="flex items-start gap-2 text-amber-600 text-sm bg-amber-50 p-2 rounded-lg border border-amber-100">
                                        <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                                        <span>No author assigned. High EEAT risk.</span>
                                    </div>
                                )}
                                {blog?.excerpt && blog?.featuredImage && blog?.seoTitle && blog?.seoDescription && blog?.authorId && (
                                    <div className="text-green-600 text-sm font-medium flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-green-500" />
                                        All quality checks passed
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* PUBLISH SETTINGS */}
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
                            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">Publishing</h2>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Status</label>
                                <select
                                    name="status"
                                    title="Publication Status"
                                    defaultValue={blog?.status || 'draft'}
                                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--matte-blue)]"
                                >
                                    <option value="draft">Draft</option>
                                    <option value="published">Published</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Editorial Status (Phase 4A)</label>
                                <select
                                    name="editorialStatus"
                                    title="Editorial Workflow Status"
                                    defaultValue={blog?.editorialStatus || 'draft'}
                                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--matte-blue)] bg-slate-50"
                                >
                                    <option value="draft">Draft</option>
                                    <option value="in_review">In Review</option>
                                    <option value="approved">Approved</option>
                                    <option value="published">Final (Published)</option>
                                </select>
                                <p className="text-[10px] text-amber-600 mt-1">Must be &apos;Approved&apos; for public visibility.</p>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Assigned Editor</label>
                                <input
                                    name="editorName"
                                    defaultValue={blog?.editorName || ''}
                                    className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                                    placeholder="Editor Name"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Topic (Phase 5A)</label>
                                <select
                                    name="topicId"
                                    title="Topic Cluster"
                                    defaultValue={blog?.topicId || ''}
                                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--matte-blue)]"
                                >
                                    <option value="">No Topic</option>
                                    {topics.map(t => (
                                        <option key={t.id} value={t.id}>
                                            {t.name} {t.isPillar ? '(Pillar)' : ''}
                                        </option>
                                    ))}
                                </select>
                                <p className="text-[10px] text-slate-500 mt-1">Optional: Assign to a topic cluster for SEO</p>
                            </div>

                            <div className="space-y-2">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        name="showCta"
                                        defaultChecked={blog?.showCta !== false}
                                        className="w-4 h-4 text-[var(--matte-blue)] border-slate-300 rounded focus:ring-2 focus:ring-[var(--matte-blue)]"
                                    />
                                    <span className="text-sm font-medium text-slate-700">Show CTA at end of article</span>
                                </label>
                                <p className="text-[10px] text-slate-500 mt-1">Display a contextual call-to-action based on topic</p>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Primary Service (Phase 7C)</label>
                                <select
                                    name="primaryService"
                                    title="Primary Service"
                                    defaultValue={blog?.primaryService || 'none'}
                                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--matte-blue)]"
                                >
                                    <option value="none">None</option>
                                    <option value="content-system">Content System</option>
                                    <option value="lead-to-meet">Lead-to-Meet System</option>
                                </select>
                                <p className="text-[10px] text-slate-500 mt-1">Subtle service mention at end of article</p>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Author</label>
                                <select
                                    name="authorId"
                                    title="Author"
                                    defaultValue={blog?.authorId || ''}
                                    required
                                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--matte-blue)]"
                                >
                                    <option value="" disabled>Select an Author</option>
                                    {authors.map(a => (
                                        <option key={a.id} value={a.id}>{a.name}</option>
                                    ))}
                                </select>
                                {authors.length === 0 && (
                                    <p className="text-xs text-red-500 mt-1">
                                        No authors found. <Link href="/admin/authors/new" className="underline">Create one first.</Link>
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* MEDIA */}
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
                            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">Media</h2>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Featured Image URL</label>
                                <input
                                    name="featuredImage"
                                    defaultValue={blog?.featuredImage || ''}
                                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--matte-blue)]"
                                    placeholder="https://..."
                                />
                                {blog?.featuredImage && (
                                    <div className="mt-2 text-xs text-slate-400">
                                        Preview not available in editor.
                                    </div>
                                )}
                            </div>
                        </div>

                    </div>
                </div>
            </form>

            {/* Phase 4B: Quality Gate Modal */}
            {showQualityModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
                        <div className="flex items-start gap-3 mb-4">
                            <div className="p-2 bg-amber-100 rounded-lg">
                                <AlertTriangle className="text-amber-600" size={24} />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-lg font-bold text-slate-900">Quality Check Warning</h3>
                                <p className="text-sm text-slate-600 mt-1">
                                    The following quality fields are missing:
                                </p>
                            </div>
                            <button
                                onClick={() => {
                                    setShowQualityModal(false)
                                    setPendingFormData(null)
                                }}
                                className="text-slate-400 hover:text-slate-600"
                                aria-label="Close modal"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <ul className="space-y-2 mb-6 bg-amber-50 p-4 rounded-lg border border-amber-100">
                            {missingFields.map((field) => (
                                <li key={field} className="flex items-center gap-2 text-sm text-amber-900">
                                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                                    {field}
                                </li>
                            ))}
                        </ul>

                        <p className="text-xs text-slate-500 mb-4">
                            Publishing without these fields may impact SEO and user engagement.
                            This action will be logged in Internal Notes.
                        </p>

                        <div className="flex gap-3">
                            <button
                                onClick={() => {
                                    setShowQualityModal(false)
                                    setPendingFormData(null)
                                }}
                                className="flex-1 px-4 py-2 border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 font-medium"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleQualityOverride}
                                className="flex-1 px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 font-medium"
                            >
                                Publish Anyway
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
