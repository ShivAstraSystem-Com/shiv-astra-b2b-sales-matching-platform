'use client'

import React from 'react'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Slider } from '@/components/ui/slider'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from '@/components/ui/select'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'

interface StyleControlsProps {
    style: any
    onChange: (field: string, value: any) => void
    defaultProps?: any
    viewMode?: 'desktop' | 'tablet' | 'mobile'
}

export function StyleControls({ style, onChange, defaultProps, viewMode = 'desktop' }: StyleControlsProps) {
    // Merge defaults
    const currentStyle = { ...defaultProps?.style, ...style }
    const paddingY = style?.paddingY ?? defaultProps?.paddingY ?? 16

    const handleStyleChange = (key: string, value: any) => {
        onChange('style', { ...currentStyle, [key]: value })
    }

    const OverrideBadge = () => {
        if (viewMode === 'desktop') return null
        return (
            <span className="ml-auto text-[10px] font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded uppercase tracking-wider">
                {viewMode}
            </span>
        )
    }

    return (
        <div className="space-y-6 p-4">

            {/* Background Settings */}
            <div className={`space-y-3 ${viewMode !== 'desktop' ? 'opacity-50 pointer-events-none grayscale' : ''}`}>
                {/* ID: background-warning */}
                <div className="flex items-center justify-between">
                    <Label className="text-xs font-bold uppercase text-gray-500">Background</Label>
                    {viewMode !== 'desktop' && <span className="text-[10px] text-gray-400 italic">Desktop Only</span>}
                </div>

                <div className="space-y-2">
                    <Label className="text-xs">Type</Label>
                    <Select
                        value={currentStyle.backgroundStyle || 'solid'}
                        onValueChange={(val: string) => handleStyleChange('backgroundStyle', val)}
                    >
                        <SelectTrigger className="h-8 text-xs">
                            <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="solid">Solid Color</SelectItem>
                            <SelectItem value="gradient">Gradient</SelectItem>
                            <SelectItem value="image">Image</SelectItem>
                            <SelectItem value="video">Video</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {currentStyle.backgroundStyle === 'solid' && (
                    <div className="space-y-2">
                        <Label className="text-xs">Color</Label>
                        <div className="flex gap-2">
                            <Input
                                type="color"
                                value={currentStyle.backgroundColor || '#ffffff'}
                                onChange={(e) => handleStyleChange('backgroundColor', e.target.value)}
                                className="w-8 h-8 p-0 border-0 rounded-full overflow-hidden cursor-pointer"
                            />
                            <Input
                                value={currentStyle.backgroundColor || '#ffffff'}
                                onChange={(e) => handleStyleChange('backgroundColor', e.target.value)}
                                className="h-8 text-xs flex-1"
                            />
                        </div>
                    </div>
                )}
            </div>

            <div className="h-px bg-gray-200" />

            {/* Typography / Theme */}
            <div className={`space-y-3 ${viewMode !== 'desktop' ? 'opacity-50 pointer-events-none grayscale' : ''}`}>
                <div className="flex items-center justify-between">
                    <Label className="text-xs font-bold uppercase text-gray-500">Theme & Typography</Label>
                    {viewMode !== 'desktop' && <span className="text-[10px] text-gray-400 italic">Desktop Only</span>}
                </div>

                <div className="space-y-4">
                    <div className="space-y-2">
                        <Label className="text-xs">Text Theme (Dual Mode)</Label>
                        <Tabs
                            value={currentStyle.textColor === 'white' ? 'dark' : 'light'}
                            onValueChange={(val) => handleStyleChange('textColor', val === 'dark' ? 'white' : 'inherit')}
                            className="w-full"
                        >
                            <TabsList className="w-full grid grid-cols-2 h-8">
                                <TabsTrigger value="light" className="text-xs">Light (Dark Text)</TabsTrigger>
                                <TabsTrigger value="dark" className="text-xs">Dark (Light Text)</TabsTrigger>
                            </TabsList>
                        </Tabs>
                    </div>

                    <div className="space-y-2">
                        <Label className="text-xs">Alignment</Label>
                        <Tabs
                            value={currentStyle.textAlign || 'left'}
                            onValueChange={(val) => handleStyleChange('textAlign', val)}
                            className="w-full"
                        >
                            <TabsList className="w-full grid grid-cols-3 h-8">
                                <TabsTrigger value="left" className="text-xs">Left</TabsTrigger>
                                <TabsTrigger value="center" className="text-xs">Center</TabsTrigger>
                                <TabsTrigger value="right" className="text-xs">Right</TabsTrigger>
                            </TabsList>
                        </Tabs>
                    </div>
                </div>
            </div>

            <div className="h-px bg-gray-200" />

            {/* Spacing - TRULY RESPONSIVE */}
            <div className="space-y-3">
                <div className="flex items-center justify-between">
                    <Label className="text-xs font-bold uppercase text-gray-500">Spacing</Label>
                    <OverrideBadge />
                </div>

                <div className="space-y-4">
                    <div className="flex justify-between items-center">
                        <Label className="text-xs">Vertical Padding (py)</Label>
                        <span className="text-xs text-gray-500">{paddingY}px</span>
                    </div>
                    <Slider
                        value={[paddingY]}
                        min={0}
                        max={128}
                        step={4}
                        onValueChange={(vals) => onChange('paddingY', vals[0])} // Note: paddingY is root prop, not style prop in SectionWrapper logic
                    />
                </div>
            </div>
        </div>
    )
}
