'use client'

import { getTopic, createTopic, updateTopic } from '@/app/actions/topic-actions'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Save } from 'lucide-react'
import { useState, useEffect } from 'react'

export const dynamic = 'force-dynamic'

export default function TopicEditorPage({ params }: { params: Promise<{ id: string }> }) {
    const router = useRouter()
    const [id, setId] = useState<string | null>(null)
    const [topic, setTopic] = useState<any>(null)
    const [isNew, setIsNew] = useState(false)

    useEffect(() => {
        params.then(async (p) => {
            setId(p.id)
            setIsNew(p.id === 'new')
            if (p.id !== 'new') {
                const topicData = await getTopic(p.id)
                setTopic(topicData)
            }
        })
    }, [params])

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)

        const data = {
            name: formData.get('name'),
            slug: formData.get('slug') || (formData.get('name') as string).toLowerCase().replace(/[^a-z0-9]+/g, '-'),
            description: formData.get('description'),
            isPillar: formData.get('isPillar') === 'on'
        }

        if (isNew) {
            await createTopic(data)
        } else {
            await updateTopic(id!, data)
        }
        router.push('/admin/topics')
    }

    if (!id) return <div className="p-8">Loading...</div>

    return (
        <div className="p-8 max-w-3xl mx-auto">
            <Link href="/admin/topics" className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-800 mb-6">
                <ArrowLeft size={16} /> Back to Topics
            </Link>

            <form onSubmit={handleSubmit}>
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-slate-900">
                        {isNew ? 'New Topic' : 'Edit Topic'}
                    </h1>
                    <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--matte-blue)] text-white rounded-lg hover:bg-[var(--matte-blue-dark)] font-medium"
                    >
                        <Save size={18} />
                        Save Topic
                    </button>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">
                            Topic Name <span className="text-red-500">*</span>
                        </label>
                        <input
                            name="name"
                            defaultValue={topic?.name || ''}
                            required
                            className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--matte-blue)]"
                            placeholder="e.g., Business Automation"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Slug</label>
                        <input
                            name="slug"
                            defaultValue={topic?.slug || ''}
                            className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--matte-blue)] font-mono text-sm"
                            placeholder="Auto-generated from name"
                        />
                        <p className="text-xs text-slate-500">Leave blank to auto-generate from name</p>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Description</label>
                        <textarea
                            name="description"
                            defaultValue={topic?.description || ''}
                            rows={4}
                            className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--matte-blue)]"
                            placeholder="Brief description of this topic cluster..."
                        />
                    </div>

                    <div className="flex items-center gap-3 p-4 bg-purple-50 rounded-lg border border-purple-100">
                        <input
                            type="checkbox"
                            name="isPillar"
                            id="isPillar"
                            defaultChecked={topic?.isPillar || false}
                            className="w-4 h-4 text-purple-600 border-purple-300 rounded focus:ring-purple-500"
                        />
                        <label htmlFor="isPillar" className="text-sm font-medium text-purple-900">
                            Mark as Pillar Topic
                        </label>
                    </div>
                    <p className="text-xs text-slate-500 -mt-2">
                        Pillar topics are comprehensive, authoritative content hubs that cover a subject in depth.
                    </p>

                    {!isNew && topic && (
                        <div className="pt-4 border-t border-slate-200">
                            <p className="text-sm text-slate-600">
                                <span className="font-medium">{topic.posts?.length || 0}</span> post{topic.posts?.length !== 1 ? 's' : ''} assigned to this topic
                            </p>
                        </div>
                    )}
                </div>
            </form>
        </div>
    )
}
