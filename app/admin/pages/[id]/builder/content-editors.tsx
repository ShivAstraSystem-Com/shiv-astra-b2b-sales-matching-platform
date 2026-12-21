'use client'

import { Plus, Trash2 } from 'lucide-react'
import { ImageUpload } from '@/app/components/admin/image-upload'
import { EditorWrapper, EditorProps } from './section-editors'

// --- Blog Grid Editor ---
export function BlogGridEditor({ content, onChange }: EditorProps) {
    const posts = content.posts || []

    const updatePost = (index: number, key: string, value: any) => {
        const newPosts = [...posts]
        newPosts[index] = { ...newPosts[index], [key]: value }
        onChange({ ...content, posts: newPosts })
    }

    const addPost = () => {
        onChange({ ...content, posts: [...posts, { title: 'New Post', category: 'Tech', image: '' }] })
    }

    const removePost = (index: number) => {
        const newPosts = posts.filter((_: any, i: number) => i !== index)
        onChange({ ...content, posts: newPosts })
    }

    return (
        <EditorWrapper content={content} onChange={onChange}>
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Headline</label>
                    <input
                        type="text"
                        value={content.headline || ''}
                        onChange={e => onChange({ ...content, headline: e.target.value })}
                        className="w-full px-3 py-2 border rounded"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Subheadline</label>
                    <input
                        type="text"
                        value={content.subheadline || ''}
                        onChange={e => onChange({ ...content, subheadline: e.target.value })}
                        className="w-full px-3 py-2 border rounded"
                    />
                </div>

                <div className="space-y-4">
                    <label className="block text-sm font-medium text-gray-700">Blog Posts</label>
                    {posts.map((post: any, index: number) => (
                        <div key={index} className="border p-3 rounded bg-gray-50 relative group">
                            <button
                                onClick={() => removePost(index)}
                                className="absolute top-2 right-2 text-gray-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <Trash2 size={16} />
                            </button>
                            <div className="space-y-2">
                                <input
                                    type="text"
                                    placeholder="Post Title"
                                    value={post.title || ''}
                                    onChange={e => updatePost(index, 'title', e.target.value)}
                                    className="w-full px-2 py-1 border rounded text-sm font-medium"
                                />
                                <div className="grid grid-cols-2 gap-2">
                                    <input
                                        type="text"
                                        placeholder="Category"
                                        value={post.category || ''}
                                        onChange={e => updatePost(index, 'category', e.target.value)}
                                        className="w-full px-2 py-1 border rounded text-xs"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Date"
                                        value={post.date || ''}
                                        onChange={e => updatePost(index, 'date', e.target.value)}
                                        className="w-full px-2 py-1 border rounded text-xs"
                                    />
                                </div>
                                <textarea
                                    placeholder="Excerpt"
                                    value={post.excerpt || ''}
                                    onChange={e => updatePost(index, 'excerpt', e.target.value)}
                                    className="w-full px-2 py-1 border rounded text-xs h-16"
                                />
                                <ImageUpload
                                    name={`post-image-${index}`}
                                    label="Featured Image"
                                    onUrlChange={(url) => updatePost(index, 'image', url)}
                                    defaultValue={post.image}
                                />
                            </div>
                        </div>
                    ))}
                    <button
                        onClick={addPost}
                        className="w-full flex items-center justify-center gap-2 py-2 border-2 border-dashed border-gray-300 rounded text-gray-500 hover:border-blue-500 hover:text-blue-500 transition-colors"
                    >
                        <Plus size={16} /> Add Post
                    </button>
                </div>
            </div>
        </EditorWrapper>
    )
}

// --- Article Hero Editor ---
export function ArticleHeroEditor({ content, onChange }: EditorProps) {
    const handleChange = (key: string, value: any) => {
        onChange({ ...content, [key]: value })
    }

    return (
        <EditorWrapper content={content} onChange={onChange}>
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Article Title</label>
                    <input
                        type="text"
                        value={content.title || ''}
                        onChange={e => handleChange('title', e.target.value)}
                        className="w-full px-3 py-2 border rounded"
                    />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                        <input
                            type="text"
                            value={content.category || ''}
                            onChange={e => handleChange('category', e.target.value)}
                            className="w-full px-3 py-2 border rounded"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Read Time</label>
                        <input
                            type="text"
                            value={content.readTime || ''}
                            onChange={e => handleChange('readTime', e.target.value)}
                            className="w-full px-3 py-2 border rounded"
                        />
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Author Name</label>
                        <input
                            type="text"
                            value={content.author || ''}
                            onChange={e => handleChange('author', e.target.value)}
                            className="w-full px-3 py-2 border rounded"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                        <input
                            type="text"
                            value={content.date || ''}
                            onChange={e => handleChange('date', e.target.value)}
                            className="w-full px-3 py-2 border rounded"
                        />
                    </div>
                </div>
                <div>
                    <ImageUpload
                        name="article-hero-image"
                        label="Hero Image"
                        onUrlChange={(url) => handleChange('image', url)}
                        defaultValue={content.image}
                    />
                </div>
            </div>
        </EditorWrapper>
    )
}

// --- Case Study Grid Editor ---
export function CaseStudyGridEditor({ content, onChange }: EditorProps) {
    const studies = content.studies || []

    const updateStudy = (index: number, key: string, value: any) => {
        const newStudies = [...studies]
        newStudies[index] = { ...newStudies[index], [key]: value }
        onChange({ ...content, studies: newStudies })
    }

    const addStudy = () => {
        onChange({ ...content, studies: [...studies, { client: 'Client Name', sector: 'Tech' }] })
    }

    const removeStudy = (index: number) => {
        const newStudies = studies.filter((_: any, i: number) => i !== index)
        onChange({ ...content, studies: newStudies })
    }

    return (
        <EditorWrapper content={content} onChange={onChange}>
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Headline</label>
                    <input
                        type="text"
                        value={content.headline || ''}
                        onChange={e => onChange({ ...content, headline: e.target.value })}
                        className="w-full px-3 py-2 border rounded"
                    />
                </div>
                <div className="space-y-4">
                    <label className="block text-sm font-medium text-gray-700">Case Studies</label>
                    {studies.map((study: any, index: number) => (
                        <div key={index} className="border p-3 rounded bg-gray-50 relative group">
                            <button
                                onClick={() => removeStudy(index)}
                                className="absolute top-2 right-2 text-gray-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <Trash2 size={16} />
                            </button>
                            <div className="space-y-2">
                                <input
                                    type="text"
                                    placeholder="Client Name"
                                    value={study.client || ''}
                                    onChange={e => updateStudy(index, 'client', e.target.value)}
                                    className="w-full px-2 py-1 border rounded text-sm font-medium"
                                />
                                <input
                                    type="text"
                                    placeholder="Project Title"
                                    value={study.title || ''}
                                    onChange={e => updateStudy(index, 'title', e.target.value)}
                                    className="w-full px-2 py-1 border rounded text-xs"
                                />
                                <div className="grid grid-cols-2 gap-2">
                                    <input
                                        type="text"
                                        placeholder="Metric 1 (e.g. 300% ROI)"
                                        value={study.metric1Value || ''}
                                        onChange={e => updateStudy(index, 'metric1Value', e.target.value)}
                                        className="w-full px-2 py-1 border rounded text-xs"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Metric 1 Label"
                                        value={study.metric1Label || ''}
                                        onChange={e => updateStudy(index, 'metric1Label', e.target.value)}
                                        className="w-full px-2 py-1 border rounded text-xs"
                                    />
                                </div>
                                <ImageUpload
                                    name={`study-image-${index}`}
                                    label="Case Study Image"
                                    onUrlChange={(url) => updateStudy(index, 'image', url)}
                                    defaultValue={study.image}
                                />
                            </div>
                        </div>
                    ))}
                    <button
                        onClick={addStudy}
                        className="w-full flex items-center justify-center gap-2 py-2 border-2 border-dashed border-gray-300 rounded text-gray-500 hover:border-blue-500 hover:text-blue-500 transition-colors"
                    >
                        <Plus size={16} /> Add Case Study
                    </button>
                </div>
            </div>
        </EditorWrapper>
    )
}
