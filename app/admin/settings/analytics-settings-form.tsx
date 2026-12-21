'use client'

import { updateAnalyticsSettings } from '@/app/actions/analytics-actions'
import { useState } from 'react'

interface AnalyticsSettingsFormProps {
    settings: any
}

export function AnalyticsSettingsForm({ settings }: AnalyticsSettingsFormProps) {
    // Toggles removed as per request - Forced ON by default.

    return (
        <form action={async (formData) => { await updateAnalyticsSettings(formData) }} className="space-y-6">
            {/* Forced Enabled Flags */}
            <input type="hidden" name="gaEnabled" value="on" />
            <input type="hidden" name="fbPixelEnabled" value="on" />

            {/* GOOGLE ANALYTICS 4 */}
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 flex items-center justify-center bg-white rounded-full shadow-sm text-sm font-bold text-orange-500">G</div>
                        <h3 className="text-sm font-semibold text-gray-900">Google Analytics 4</h3>
                    </div>
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">Auto-Enabled</span>
                </div>

                <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-900 mb-1">Measurement ID</label>
                            <input
                                name="gaMeasurementId"
                                defaultValue={settings?.gaMeasurementId || ''}
                                className="block w-full rounded-md border-gray-300 shadow-sm border p-2 text-sm"
                                placeholder="G-XXXXXXXXXX"
                            />
                            <p className="text-xs text-gray-500 mt-1">Frontend Tracking & Events.</p>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-900 mb-1">Property ID</label>
                            <input
                                name="ga4PropertyId"
                                defaultValue={settings?.ga4PropertyId || ''}
                                className="block w-full rounded-md border-gray-300 shadow-sm border p-2 text-sm"
                                placeholder="123456789"
                            />
                            <p className="text-xs text-gray-500 mt-1">Numeric ID for backend data fetch.</p>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-900 mb-1">Service Account JSON (Server-Side)</label>
                        <textarea
                            name="gaServiceAccount"
                            defaultValue={settings?.gaServiceAccount || ''}
                            rows={3}
                            className="block w-full rounded-md border-gray-300 shadow-sm border p-2 font-mono text-xs"
                            placeholder='{"type": "service_account", ...}'
                        />
                        <p className="text-xs text-gray-500 mt-1">Required for fetching dashboard stats. Leave as ******** to keep existing.</p>
                    </div>
                </div>
            </div>

            {/* FACEBOOK PIXEL */}
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 flex items-center justify-center bg-white rounded-full shadow-sm text-sm font-bold text-[var(--matte-blue)]">f</div>
                        <h3 className="text-sm font-semibold text-gray-900">Meta Pixel (Facebook)</h3>
                    </div>
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">Auto-Enabled</span>
                </div>

                <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-900 mb-1">Pixel ID</label>
                            <input
                                name="fbPixelId"
                                defaultValue={settings?.fbPixelId || ''}
                                className="block w-full rounded-md border-gray-300 shadow-sm border p-2 text-sm"
                                placeholder="123456789012345"
                            />
                            <p className="text-xs text-gray-500 mt-1">Found in Events Manager details.</p>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-900 mb-1">Conversions API Access Token</label>
                            <input
                                type="password"
                                name="metaAccessToken"
                                defaultValue={settings?.metaAccessToken || ''}
                                className="block w-full rounded-md border-gray-300 shadow-sm border p-2 text-sm font-mono"
                                placeholder="EAAG..."
                            />
                            <p className="text-xs text-gray-500 mt-1">Required for server-side event tracking.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* CUSTOM SCRIPTS */}
            <div className="border-t pt-2">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Custom Scripts (Advanced)</h3>
                <div className="space-y-4">
                    <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Head Scripts</label>
                        <textarea
                            name="customHeadScripts"
                            defaultValue={settings?.customHeadScripts || ''}
                            rows={3}
                            className="block w-full rounded-md border-gray-300 shadow-sm border p-2 font-mono text-xs text-gray-600"
                            placeholder="<script>...</script>"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Body Scripts</label>
                        <textarea
                            name="customBodyScripts"
                            defaultValue={settings?.customBodyScripts || ''}
                            rows={3}
                            className="block w-full rounded-md border-gray-300 shadow-sm border p-2 font-mono text-xs text-gray-600"
                            placeholder="<script>...</script>"
                        />
                    </div>
                </div>
            </div>

            <button type="submit" className="bg-[var(--matte-blue)] text-white px-6 py-2.5 rounded hover:bg-[var(--matte-blue-hover)] font-medium w-full md:w-auto">
                Save Analytics & Scripts
            </button>
        </form>
    )
}
