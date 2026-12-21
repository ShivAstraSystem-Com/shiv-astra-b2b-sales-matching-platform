'use client'

import { useState, useEffect } from 'react'
import { Check } from 'lucide-react'

interface ColorPickerProps {
    name: string
    defaultValue?: string
    label?: string
    className?: string
    onChange?: (value: string) => void
}

export function ColorPicker({ name, defaultValue, label, className, onChange }: ColorPickerProps) {
    // Ensure we start with a valid 6-digit hex or fallback to black
    const ensureHex = (val?: string) => {
        if (!val) return '#000000'
        if (val.length === 4) return val.replace(/#([0-9f-f])([0-9f-f])([0-9f-f])/i, '#$1$1$2$2$3$3')
        if (val.length === 6 && !val.startsWith('#')) return `#${val}`
        if (val.length === 7) return val
        return '#000000'
    }

    const [value, setValue] = useState(ensureHex(defaultValue))

    // Sync external changes if needed (optional, mostly for reset forms)
    useEffect(() => {
        setValue(ensureHex(defaultValue))
    }, [defaultValue])

    const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newVal = e.target.value
        setValue(newVal)
        if (onChange) onChange(newVal)
    }

    const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        // Only allow hex chars
        const clean = e.target.value.replace(/[^0-9A-Fa-f]/g, '').slice(0, 6)
        const newVal = `#${clean}`
        setValue(newVal)
        // Only trigger change if valid length (or maybe always? standard is usually generic)
        // Let's trigger always so parent knows state, but maybe check length
        if (onChange && clean.length === 6) onChange(newVal)
    }

    return (
        <div className={className}>
            {label && <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>}
            <div className="flex items-center gap-2">
                <div className="relative overflow-hidden w-12 h-10 rounded-md border border-gray-300 shadow-sm shrink-0">
                    <input
                        type="color"
                        value={value.length === 7 ? value : '#000000'}
                        onChange={handleColorChange}
                        className="absolute -top-2 -left-2 w-16 h-16 p-0 border-0 cursor-pointer"
                    />
                </div>
                <div className="relative flex-1">
                    <span className="absolute left-3 top-2.5 text-gray-400 text-sm">#</span>
                    {/* The actual input that gets submitted */}
                    <input type="hidden" name={name} value={value} />

                    {/* Visual input for user editing (not submitted) */}
                    <input
                        type="text"
                        value={value.replace('#', '')}
                        onChange={handleTextChange}
                        className="pl-7 block w-full rounded-md border-gray-300 shadow-sm border p-2 font-mono text-sm uppercase"
                        placeholder="000000"
                        maxLength={6}
                    />
                </div>
            </div>
        </div>
    )
}
