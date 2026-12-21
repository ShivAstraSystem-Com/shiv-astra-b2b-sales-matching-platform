'use client'

import { useState } from 'react'
import { updateBusinessSettings } from '@/app/actions/seo-actions'
import { Loader2, Save } from 'lucide-react'

interface BusinessSettingsFormProps {
    settings: any // Typed as resolved return of getBusinessSettings
}

export function BusinessSettingsForm({ settings }: BusinessSettingsFormProps) {
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState('')

    async function handleSubmit(formData: FormData) {
        setLoading(true)
        setMessage('')

        const data = {
            businessName: formData.get('businessName') as string,
            contactEmail: formData.get('contactEmail') as string,
            contactPhone: formData.get('contactPhone') as string,
            address: formData.get('address') as string,
            businessType: formData.get('businessType') as string,
            mapEmbedUrl: formData.get('mapEmbedUrl') as string,
            priceRange: formData.get('priceRange') as string,
            geoLat: formData.get('geoLat') ? parseFloat(formData.get('geoLat') as string) : undefined,
            geoLng: formData.get('geoLng') ? parseFloat(formData.get('geoLng') as string) : undefined,
            // Simple opening hours handling for now (can be expanded to JSON builder later)
            openingHours: formData.get('openingHours') ? JSON.parse(formData.get('openingHours') as string) : undefined
        }

        try {
            await updateBusinessSettings(data)
            setMessage('Business info updated successfully!')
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
                <h3 className="text-lg font-medium text-gray-900 border-b pb-2">Business Details (NAP)</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-gray-700">Business Name</label>
                        <input
                            type="text"
                            name="businessName"
                            defaultValue={settings?.businessName || ''}
                            className="mt-1 block w-full rounded-md border text-black border-gray-300 py-2 px-3 shadow-sm focus:border-[var(--matte-blue)] focus:outline-none focus:ring-[var(--matte-blue)] sm:text-sm"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Contact Email</label>
                        <input
                            type="email"
                            name="contactEmail"
                            defaultValue={settings?.contactEmail || ''}
                            className="mt-1 block w-full rounded-md border text-black border-gray-300 py-2 px-3 shadow-sm focus:border-[var(--matte-blue)] focus:outline-none focus:ring-[var(--matte-blue)] sm:text-sm"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Contact Phone</label>
                        <input
                            type="text"
                            name="contactPhone"
                            defaultValue={settings?.contactPhone || ''}
                            className="mt-1 block w-full rounded-md border text-black border-gray-300 py-2 px-3 shadow-sm focus:border-[var(--matte-blue)] focus:outline-none focus:ring-[var(--matte-blue)] sm:text-sm"
                        />
                    </div>
                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-gray-700">Address</label>
                        <textarea
                            name="address"
                            rows={3}
                            defaultValue={settings?.address || ''}
                            className="mt-1 block w-full rounded-md border text-black border-gray-300 py-2 px-3 shadow-sm focus:border-[var(--matte-blue)] focus:outline-none focus:ring-[var(--matte-blue)] sm:text-sm"
                        />
                    </div>
                </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow space-y-4">
                <h3 className="text-lg font-medium text-gray-900 border-b pb-2">Location & Schema</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Business Type (Schema.org)</label>
                        <select
                            name="businessType"
                            defaultValue={settings?.businessType || 'LocalBusiness'}
                            className="mt-1 block w-full rounded-md border text-black border-gray-300 py-2 px-3 shadow-sm focus:border-[var(--matte-blue)] focus:outline-none focus:ring-[var(--matte-blue)] sm:text-sm"
                        >
                            <option value="LocalBusiness">LocalBusiness</option>
                            <option value="Organization">Organization</option>
                            <option value="ProfessionalService">ProfessionalService</option>
                            <option value="Store">Store</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Price Range</label>
                        <input
                            type="text"
                            name="priceRange"
                            placeholder="$$"
                            defaultValue={settings?.priceRange || ''}
                            className="mt-1 block w-full rounded-md border text-black border-gray-300 py-2 px-3 shadow-sm focus:border-[var(--matte-blue)] focus:outline-none focus:ring-[var(--matte-blue)] sm:text-sm"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Latitude</label>
                        <input
                            type="number"
                            step="any"
                            name="geoLat"
                            defaultValue={settings?.geoLat || ''}
                            className="mt-1 block w-full rounded-md border text-black border-gray-300 py-2 px-3 shadow-sm focus:border-[var(--matte-blue)] focus:outline-none focus:ring-[var(--matte-blue)] sm:text-sm"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Longitude</label>
                        <input
                            type="number"
                            step="any"
                            name="geoLng"
                            defaultValue={settings?.geoLng || ''}
                            className="mt-1 block w-full rounded-md border text-black border-gray-300 py-2 px-3 shadow-sm focus:border-[var(--matte-blue)] focus:outline-none focus:ring-[var(--matte-blue)] sm:text-sm"
                        />
                    </div>
                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-gray-700">Google Map Embed URL</label>
                        <input
                            type="text"
                            name="mapEmbedUrl"
                            defaultValue={settings?.mapEmbedUrl || ''}
                            placeholder="https://www.google.com/maps/embed?..."
                            className="mt-1 block w-full rounded-md border text-black border-gray-300 py-2 px-3 shadow-sm focus:border-[var(--matte-blue)] focus:outline-none focus:ring-[var(--matte-blue)] sm:text-sm"
                        />
                    </div>
                </div>
            </div>

            {message && (
                <div className={`p-4 rounded-md ${message.includes('success') ? 'bg-[var(--matte-green)]/10 text-[var(--matte-green)]' : 'bg-[var(--matte-blue)]/10 text-[var(--matte-blue)]'}`}>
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
