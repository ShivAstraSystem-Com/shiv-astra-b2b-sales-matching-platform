'use client'

import { useState } from 'react'
import { resetAllSettings } from '@/app/actions/system-actions'
import { AlertTriangle, Trash2 } from 'lucide-react'

export function DangerZone() {
    const [showConfirm, setShowConfirm] = useState(false)
    const [isResetting, setIsResetting] = useState(false)

    const handleReset = async () => {
        setIsResetting(true)
        const result = await resetAllSettings()
        if (result.success) {
            alert(result.message)
            window.location.reload()
        } else {
            alert(result.error)
        }
        setIsResetting(false)
        setShowConfirm(false)
    }

    return (
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 mt-8">
            <h2 className="text-xl font-bold text-red-700 flex items-center gap-2 mb-4">
                <AlertTriangle /> Danger Zone
            </h2>
            <p className="text-red-600 mb-6 text-sm">
                These actions are destructive and cannot be undone. Please be certain.
            </p>

            <div>
                {!showConfirm ? (
                    <button
                        onClick={() => setShowConfirm(true)}
                        className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 font-medium flex items-center gap-2 transition-colors"
                    >
                        <Trash2 size={16} />
                        Reset All Site Settings
                    </button>
                ) : (
                    <div className="bg-white p-4 rounded border border-red-200 shadow-sm animate-in fade-in zoom-in duration-200">
                        <p className="font-semibold text-gray-900 mb-2">Are you absolutely sure?</p>
                        <p className="text-sm text-gray-600 mb-4">This will wipe all your configured settings (Logo, Colors, Agents, etc.) and revert to database defaults.</p>
                        <div className="flex gap-3">
                            <button
                                onClick={handleReset}
                                disabled={isResetting}
                                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 text-sm font-medium disabled:opacity-50"
                            >
                                {isResetting ? 'Resetting...' : 'Yes, Reset Everything'}
                            </button>
                            <button
                                onClick={() => setShowConfirm(false)}
                                disabled={isResetting}
                                className="bg-gray-200 text-gray-800 px-4 py-2 rounded hover:bg-gray-300 text-sm font-medium"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
