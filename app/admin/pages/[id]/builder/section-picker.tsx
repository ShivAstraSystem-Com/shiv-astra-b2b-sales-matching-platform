'use client'

import { useState, useMemo } from 'react'
import { Layout, MonitorPlay, Users, FileText, MousePointerClick, Image, ArrowDown, Sparkles, Box, Calculator } from 'lucide-react'
import { SectionRegistry } from '@/components/section-kit'

interface SectionPickerProps {
    onSelect: (type: string) => void
    disabled?: boolean
}

// Map category IDs to Icons
const CATEGORY_ICONS: Record<string, any> = {
    hero: MonitorPlay,
    features: Layout,
    social: Users,
    marketing: Sparkles,
    content: FileText,
    contact: MousePointerClick,
    media: Image,
    utility: Calculator,
    other: Box
}

export function SectionPicker({ onSelect, disabled }: SectionPickerProps) {
    const [activeCategory, setActiveCategory] = useState<string>('hero')

    // 1. Get All Definitions
    const definitions = SectionRegistry.getAll()

    // 2. Group by Category
    const categories = useMemo(() => {
        const groups: Record<string, any[]> = {}

        definitions.forEach(def => {
            const cat = def.category || 'other'
            if (!groups[cat]) groups[cat] = []
            groups[cat].push(def)
        })

        // Defne explicit order if desired, or just keys
        const orderedKeys = ['hero', 'features', 'content', 'social', 'marketing', 'contact', 'media', 'utility', 'other']

        return orderedKeys
            .filter(key => groups[key] && groups[key].length > 0)
            .map(key => ({
                id: key,
                label: key.charAt(0).toUpperCase() + key.slice(1),
                icon: CATEGORY_ICONS[key] || Box,
                sections: groups[key]
            }))
    }, [definitions]) // definitions is stable singleton content basically

    const activeSections = categories.find(c => c.id === activeCategory)?.sections || []

    return (
        <div className="flex flex-col h-full bg-white rounded-lg shadow-sm border overflow-hidden">
            <div className="flex border-b overflow-x-auto scrollbar-hide">
                {categories.map(category => (
                    <button
                        key={category.id}
                        onClick={() => setActiveCategory(category.id)}
                        className={`flex-none flex flex-col items-center justify-center p-3 min-w-[70px] text-xs font-medium transition-colors ${activeCategory === category.id
                            ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600'
                            : 'text-gray-500 hover:bg-gray-50'
                            }`}
                        title={category.label}
                    >
                        <category.icon size={18} className="mb-1" />
                        <span className="">{category.label}</span>
                    </button>
                ))}
            </div>

            <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
                <div className="grid grid-cols-1 gap-3">
                    {activeSections.map(section => (
                        <button
                            key={section.type}
                            disabled={disabled}
                            onClick={() => onSelect(section.type)}
                            className="flex flex-col text-left p-4 bg-white border rounded-lg hover:border-blue-500 hover:shadow-md transition-all group"
                        >
                            <span className="font-semibold text-gray-900 group-hover:text-blue-600 capitalize">
                                + {section.label}
                            </span>
                            {section.description && (
                                <span className="text-xs text-gray-500 mt-1">
                                    {section.description}
                                </span>
                            )}
                        </button>
                    ))}
                    {activeSections.length === 0 && (
                        <div className="text-center py-10 text-gray-400 text-xs">
                            No sections found in this category.
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

