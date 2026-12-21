'use client'

import { useFormStatus } from 'react-dom'
import { Save, Loader2, CheckCircle } from 'lucide-react'
import { useEffect, useState } from 'react'

interface SubmitButtonProps {
    text?: string
    isSuccessful?: boolean
    resetSuccess?: () => void
}

export function SubmitButton({ text = 'Save Configuration', isSuccessful, resetSuccess }: SubmitButtonProps) {
    const { pending } = useFormStatus()
    const [saved, setSaved] = useState(false)

    // Handle success state from parent
    useEffect(() => {
        if (isSuccessful) {
            setSaved(true)
            const timer = setTimeout(() => {
                setSaved(false)
                if (resetSuccess) resetSuccess()
            }, 3000)
            return () => clearTimeout(timer)
        }
    }, [isSuccessful, resetSuccess])

    return (
        <button
            type="submit"
            disabled={pending || saved}
            className={`
                relative px-6 py-3 rounded-full font-bold flex items-center justify-center gap-2 shadow-lg transition-all duration-300 overflow-hidden w-full md:w-auto min-w-[200px]
                ${pending ? 'bg-gray-800 text-gray-400 cursor-not-allowed scale-95' : ''}
                ${saved ? 'bg-green-600 text-white scale-105' : 'bg-black text-white hover:bg-gray-800'}
            `}
        >
            <div className="relative z-10 flex items-center gap-2">
                {pending && <Loader2 className="animate-spin" size={20} />}
                {saved && !pending && <CheckCircle className="animate-bounce" size={20} />}
                {!pending && !saved && <Save size={20} />}

                <span>
                    {pending ? 'Saving...' : saved ? 'Saved Successfully!' : text}
                </span>
            </div>

            {/* simple ripple/glow effect layer could go here if we wanted complex css, but tailwind classes above cover "Motion" via scale/transition */}
        </button>
    )
}
