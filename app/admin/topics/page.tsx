import { getTopics, getTopic, createTopic, updateTopic, deleteTopic } from '@/app/actions/topic-actions'
import Link from 'next/link'
import { Plus, Edit2, Trash2, Tag } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function TopicsPage() {
    const topics = await getTopics()

    return (
        <div className="p-8 max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Topics</h1>
                    <p className="text-slate-600 mt-1">Organize blog posts into topic clusters for SEO</p>
                </div>
                <Link
                    href="/admin/topics/new"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--matte-blue)] text-white rounded-lg hover:bg-[var(--matte-blue-dark)] font-medium"
                >
                    <Plus size={18} />
                    New Topic
                </Link>
            </div>

            {topics.length === 0 ? (
                <div className="text-center py-12 bg-slate-50 rounded-xl border border-slate-200">
                    <Tag className="mx-auto text-slate-400 mb-4" size={48} />
                    <h3 className="text-lg font-semibold text-slate-700 mb-2">No topics yet</h3>
                    <p className="text-slate-500 mb-4">Create your first topic to start organizing blog posts</p>
                    <Link
                        href="/admin/topics/new"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--matte-blue)] text-white rounded-lg hover:bg-[var(--matte-blue-dark)] font-medium"
                    >
                        <Plus size={18} />
                        Create Topic
                    </Link>
                </div>
            ) : (
                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-slate-50 border-b border-slate-200">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                    Topic Name
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                    Slug
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                    Type
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                    Posts
                                </th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                            {topics.map((topic) => (
                                <tr key={topic.id} className="hover:bg-slate-50">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="font-medium text-slate-900">{topic.name}</div>
                                        {topic.description && (
                                            <div className="text-sm text-slate-500 truncate max-w-md">
                                                {topic.description}
                                            </div>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 font-mono">
                                        {topic.slug}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        {topic.isPillar ? (
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                                                Pillar
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">
                                                Regular
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                                        {topic._count.posts} post{topic._count.posts !== 1 ? 's' : ''}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <div className="flex items-center justify-end gap-2">
                                            <Link
                                                href={`/admin/topics/${topic.id}`}
                                                className="text-[var(--matte-blue)] hover:text-[var(--matte-blue-dark)] p-2"
                                                title="Edit topic"
                                            >
                                                <Edit2 size={16} />
                                            </Link>
                                            {topic._count.posts === 0 && (
                                                <form action={async () => {
                                                    'use server'
                                                    await deleteTopic(topic.id)
                                                }}>
                                                    <button
                                                        type="submit"
                                                        className="text-red-600 hover:text-red-800 p-2"
                                                        title="Delete topic"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </form>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    )
}
