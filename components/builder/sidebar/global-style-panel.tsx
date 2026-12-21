'use client'

import React, { useEffect, useState } from 'react'
import { DesignSystemRegistry, DesignTokens } from '@/components/section-kit/design-system'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { RefreshCw, Save } from 'lucide-react'

export function GlobalStylePanel() {
    const [tokens, setTokens] = useState<DesignTokens>(DesignSystemRegistry.getTokens())
    const [hasChanges, setHasChanges] = useState(false)

    // Sync with Registry
    useEffect(() => {
        const handleRegistryChange = (newTokens: DesignTokens) => {
            setTokens(newTokens)
        }
        DesignSystemRegistry.on('change', handleRegistryChange)
        return () => {
            // EventEmitter cleanup if needed, though for a singleton in React strict mode it's tricky.
            // We'll skip removeListener for now as it matches by function reference.
        }
    }, [])

    const handleColorChange = (key: keyof DesignTokens['colors'], value: string) => {
        const newTokens = {
            ...tokens,
            colors: {
                ...tokens.colors,
                [key]: value
            }
        }
        setTokens(newTokens)
        setHasChanges(true)

        // Live Update!
        DesignSystemRegistry.updateTokens(newTokens)
    }

    return (
        <div className="flex flex-col h-full bg-white">
            <div className="p-4 border-b bg-gray-50/50 flex justify-between items-center">
                <div>
                    <h3 className="font-bold text-gray-800">Global Styles</h3>
                    <p className="text-xs text-gray-500 mt-1">Design System Tokens</p>
                </div>
            </div>

            <ScrollArea className="flex-1 p-4">
                <div className="space-y-6">
                    {/* Colors */}
                    <div className="space-y-4">
                        <h4 className="text-xs font-bold uppercase text-gray-500 mb-2">Color Palette</h4>

                        {Object.entries(tokens.colors).map(([key, value]) => (
                            <div key={key} className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full border shadow-sm shrink-0 overflow-hidden relative">
                                    <input
                                        type="color"
                                        value={value}
                                        onChange={(e) => handleColorChange(key as any, e.target.value)}
                                        className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                                    />
                                    <div className="w-full h-full" style={{ backgroundColor: value }} />
                                </div>
                                <div className="flex-1">
                                    <Label className="text-xs capitalize">{key}</Label>
                                    <Input
                                        value={value}
                                        onChange={(e) => handleColorChange(key as any, e.target.value)}
                                        className="h-7 text-xs font-mono mt-1 uppercase"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="h-px bg-gray-200" />

                    {/* Typography (Read Only for V1) */}
                    <div className="space-y-4 opacity-50 grayscale">
                        <div className="flex justify-between">
                            <h4 className="text-xs font-bold uppercase text-gray-500 mb-2">Typography</h4>
                            <span className="text-[10px] bg-gray-100 px-1 rounded text-gray-500">Coming Soon</span>
                        </div>

                        <div className="space-y-2">
                            <Label className="text-xs">Heading Font</Label>
                            <Input disabled value={tokens.typography.heading} className="h-8 text-xs bg-gray-50" />
                        </div>
                        <div className="space-y-2">
                            <Label className="text-xs">Body Font</Label>
                            <Input disabled value={tokens.typography.body} className="h-8 text-xs bg-gray-50" />
                        </div>
                    </div>
                </div>
            </ScrollArea>
        </div>
    )
}
