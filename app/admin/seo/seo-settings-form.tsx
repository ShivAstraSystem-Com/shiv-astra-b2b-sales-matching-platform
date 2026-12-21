'use client'

import { useState } from 'react'
import { updateSeoSettings } from '@/app/actions/seo-actions'
import { Loader2, Save } from 'lucide-react'

interface SeoSettingsFormProps {
    settings: any // Typed as resolved return of getSeoSettings
}

export function SeoSettingsForm({ settings }: SeoSettingsFormProps) {
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState('')

    async function handleSubmit(formData: FormData) {
        setLoading(true)
        setMessage('')

        const data = {
            googleSiteVerification: formData.get('googleSiteVerification') as string,
            bingSiteVerification: formData.get('bingSiteVerification') as string,
            defaultMetaTitle: formData.get('defaultMetaTitle') as string,
            defaultMetaDescription: formData.get('defaultMetaDescription') as string,
            robotsTxt: formData.get('robotsTxt') as string,
            sitemapEnabled: formData.get('sitemapEnabled') === 'on',
        }

        try {
            await updateSeoSettings(data)
            setMessage('SEO settings updated successfully!')
        } catch (error) {
            console.error(error)
            setMessage('Failed to update settings.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <form action={handleSubmit} className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow space-y-4">
                <h3 className="text-lg font-medium text-gray-900 border-b pb-2">Verification Tags</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Google Site Verification</label>
                        <input
                            type="text"
                            name="googleSiteVerification"
                            defaultValue={settings?.googleSiteVerification || ''}
                            placeholder="content value only (e.g. Xj3...)"
                            className="mt-1 block w-full rounded-md border text-black border-gray-300 py-2 px-3 shadow-sm focus:border-[var(--matte-blue)] focus:outline-none focus:ring-[var(--matte-blue)] sm:text-sm"
                        />
                        <p className="text-xs text-gray-500 mt-1">Paste the content attribute from the HTML tag.</p>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Bing Site Verification</label>
                        <input
                            type="text"
                            name="bingSiteVerification"
                            defaultValue={settings?.bingSiteVerification || ''}
                            placeholder="content value only"
                            className="mt-1 block w-full rounded-md border text-black border-gray-300 py-2 px-3 shadow-sm focus:border-[var(--matte-blue)] focus:outline-none focus:ring-[var(--matte-blue)] sm:text-sm"
                        />
                    </div>
                </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow space-y-4">
                <h3 className="text-lg font-medium text-gray-900 border-b pb-2">Default Metadata</h3>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Default Meta Title</label>
                    <input
                        type="text"
                        name="defaultMetaTitle"
                        defaultValue={settings?.defaultMetaTitle || ''}
                        className="mt-1 block w-full rounded-md border text-black border-gray-300 py-2 px-3 shadow-sm focus:border-[var(--matte-blue)] focus:outline-none focus:ring-[var(--matte-blue)] sm:text-sm"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Default Meta Description</label>
                    <textarea
                        name="defaultMetaDescription"
                        rows={3}
                        defaultValue={settings?.defaultMetaDescription || ''}
                        className="mt-1 block w-full rounded-md border text-black border-gray-300 py-2 px-3 shadow-sm focus:border-[var(--matte-blue)] focus:outline-none focus:ring-[var(--matte-blue)] sm:text-sm"
                    />
                </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow space-y-4">
                <h3 className="text-lg font-medium text-gray-900 border-b pb-2">Crawling & Indexing</h3>
                <div className="flex items-center gap-2">
                    <input
                        type="checkbox"
                        name="sitemapEnabled"
                        id="sitemapEnabled"
                        defaultChecked={settings?.sitemapEnabled ?? true}
                        className="h-4 w-4 rounded border-gray-300 text-[var(--matte-blue)] focus:ring-[var(--matte-blue)]"
                    />
                    <label htmlFor="sitemapEnabled" className="text-sm font-medium text-gray-700">Enable Auto-Generated Sitemap (/sitemap.xml)</label>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700">Custom robots.txt Content</label>
                    <textarea
                        name="robotsTxt"
                        rows={5}
                        defaultValue={settings?.robotsTxt || ''}
                        placeholder="User-agent: *..."
                        className="mt-1 block w-full rounded-md border text-black border-gray-300 py-2 px-3 shadow-sm focus:border-[var(--matte-blue)] focus:outline-none focus:ring-[var(--matte-blue)] sm:text-sm"
                    />
                    <p className="text-xs text-gray-500 mt-1">Leave empty to use auto-generated defaults.</p>
                </div>
            </div>

            {message && (
                <div className={`p-4 rounded-md ${message.includes('Success') ? 'bg-[var(--matte-green)]/10 text-[var(--matte-green)]' : 'bg-[var(--matte-blue)]/10 text-[var(--matte-blue)]'}`}>
                    {message}
                </div>
            )}

            <div className="flex justify-end">
                <button
                    type="submit"
                    disabled={loading}
                    className="flex items-center gap-2 px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[var(--matte-blue)] hover:bg-[var(--matte-blue-hover)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--matte-blue)] disabled:opacity-50"
                >
                    {loading ? <Loader2 className="animate-spin h-4 w-4" /> : <Save className="h-4 w-4" />}
                    Save Changes
                </button>
            </div>
        </form>
    )
}
