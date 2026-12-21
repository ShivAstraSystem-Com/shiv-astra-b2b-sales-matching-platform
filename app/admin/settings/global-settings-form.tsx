'use client'

import { ImageUpload } from '@/app/components/admin/image-upload'
import { Plus, Trash2, CheckCircle, AlertCircle } from 'lucide-react'
import { useState, useActionState, useEffect } from 'react'
import { updateGlobalSettings } from '@/app/actions/settings-actions'

interface SocialLink {
    platform: string
    url: string
    iconType: string
}

interface GlobalSettingsFormProps {
    settings: any
}

const initialState = {
    success: false,
    error: ''
}

export function GlobalSettingsForm({ settings }: GlobalSettingsFormProps) {
    const [socialLinks, setSocialLinks] = useState<SocialLink[]>(settings.socialLinks || [])
    const [state, formAction, isPending] = useActionState(updateGlobalSettings, initialState)

    const addSocialLink = () => {
        setSocialLinks([...socialLinks, { platform: 'whatsapp', url: '', iconType: 'filled' }])
    }

    const removeSocialLink = (index: number) => {
        setSocialLinks(socialLinks.filter((_, i) => i !== index))
    }

    const updateSocialLink = (index: number, field: keyof SocialLink, value: string) => {
        const newLinks = [...socialLinks]
        newLinks[index] = { ...newLinks[index], [field]: value }
        setSocialLinks(newLinks)
    }

    return (
        <form action={formAction} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-gray-900 mb-1">Company Name</label>
                    <input name="siteName" defaultValue={settings.siteName || ''} className="block w-full rounded-md border-gray-300 shadow-sm border p-2" placeholder="e.g. ShivAstra" />
                    <p className="text-xs text-gray-500 mt-1">Appears in browser title and footer.</p>
                </div>

                <ImageUpload
                    name="siteIconUrl"
                    defaultValue={settings.siteIconUrl}
                    label="Site Icon (Favicon)"
                    helpText="Recommended: 512x512 PNG"
                />

                <div>
                    <label className="block text-sm font-medium text-gray-900 mb-1">Contact Email</label>
                    <input name="contactEmail" defaultValue={settings.contactEmail || ''} className="block w-full rounded-md border-gray-300 shadow-sm border p-2" placeholder="support@example.test" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-900 mb-1">Contact Phone</label>
                    <input name="contactPhone" defaultValue={settings.contactPhone || ''} className="block w-full rounded-md border-gray-300 shadow-sm border p-2" placeholder="+91 98765 43210" />
                </div>
                <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-900 mb-1">Address</label>
                    <textarea name="address" defaultValue={settings.address || ''} rows={3} className="block w-full rounded-md border-gray-300 shadow-sm border p-2" placeholder="Full physical address" />
                </div>
                {/* Typography & Branding section removed */}
            </div>

            {/* <div className="border-t pt-6 bg-gray-50/50 p-4 rounded text-center opacity-50">
                <p className="text-xs text-gray-500">Social Links are now configured in the Footer Settings.</p>
            </div> */}

            <div className="pt-4 flex items-center gap-4">
                <button
                    type="submit"
                    disabled={isPending}
                    className="bg-[var(--matte-blue)] text-white px-6 py-2.5 rounded hover:bg-[var(--matte-blue-hover)] font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                    {isPending ? 'Saving...' : 'Save Global Settings'}
                </button>

                {state?.success && (
                    <span className="text-sm text-[var(--matte-green)] flex items-center gap-1 animate-in fade-in slide-in-from-left-2">
                        <CheckCircle size={16} /> Saved successfully!
                    </span>
                )}
                {state?.error && (
                    <span className="text-sm text-red-600 flex items-center gap-1 animate-in fade-in slide-in-from-left-2">
                        <AlertCircle size={16} /> {String(state.error)}
                    </span>
                )}
            </div>
        </form>
    )
}

