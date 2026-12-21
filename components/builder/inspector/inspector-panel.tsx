'use client'

import React from 'react'
import { SectionDefinition } from '@/components/section-kit/types'
import { SectionRegistry } from '@/components/section-kit'
import { ContentControls } from './content-controls'
import { StyleControls } from './style-controls'
import { TemplateSettings } from './template-settings'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'

interface InspectorPanelProps {
    section: { id: string; type: string; content?: any }
    content: any
    onChange: (newContent: any) => void
    viewMode?: 'desktop' | 'tablet' | 'mobile'
}

export function InspectorPanel({ section, content, onChange, viewMode = 'desktop' }: InspectorPanelProps) {
    // 1. Get Schema from Registry
    // Use getSafe to ensure we always have something, even if fallback
    const definition = SectionRegistry.getSafe(section.type)

    // --- STRUCTURAL NORMALIZATION ---
    // SectionRenderer detects this: const isNewStructure = section.content && 'props' in section.content
    // We must mirror this logic to ensure we are editing the correct object.
    const isNewStructure = content && typeof content === 'object' && 'props' in content

    // The "Effective Content" fed to the controls (Unwrapped if needed)
    const effectiveContent = isNewStructure ? (content.props || {}) : (content || {})

    // The "Effective Style" fed to the controls
    const effectiveStyle = (isNewStructure ? content.style : content.style) || {}


    // 2. Handle Field Updates with Override Logic
    const handleFieldChange = (field: string, value: any) => {
        if (viewMode === 'desktop') {

            if (isNewStructure) {
                // Nested Update: { props: { ... }, style: { ... } }
                onChange({
                    ...content,
                    props: {
                        ...content.props,
                        [field]: value
                    }
                })
            } else {
                // Flat/Legacy Update
                onChange({
                    ...content,
                    [field]: value
                })
            }
            return
        }

        // --- OVERRIDE LOGIC ---
        // If Tablet/Mobile, we write to content.responsiveOverrides[viewMode].props[field]
        // unless it's 'style', then ...props.style

        const currentOverrides = content.responsiveOverrides || {}
        const deviceOverrides = currentOverrides[viewMode] || {}

        let newDeviceOverrides

        if (field === 'style') {
            // Deep merge style
            newDeviceOverrides = {
                ...deviceOverrides,
                style: {
                    ...(deviceOverrides.style || {}),
                    ...value
                }
            }
        } else {
            // Prop update
            newDeviceOverrides = {
                ...deviceOverrides,
                props: {
                    ...(deviceOverrides.props || {}),
                    [field]: value
                }
            }
        }

        onChange({
            ...content,
            responsiveOverrides: {
                ...currentOverrides,
                [viewMode]: newDeviceOverrides
            }
        })
    }



    return (
        <div className="flex flex-col h-full bg-white">
            <div className={`p-4 border-b ${viewMode !== 'desktop' ? 'bg-indigo-50' : 'bg-gray-50/50'}`}>
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="font-bold text-gray-800">{definition.label}</h3>
                        <p className="text-xs text-gray-500 mt-1">Edit content and styles</p>
                    </div>
                    {viewMode !== 'desktop' && (
                        <span className="px-2 py-1 bg-indigo-100 text-indigo-700 text-[10px] font-bold uppercase rounded tracking-wider">
                            {viewMode} Mode
                        </span>
                    )}
                </div>
            </div>

            <Tabs defaultValue="content" className="flex-1 flex flex-col min-h-0">
                <div className="px-4 pt-2 border-b">
                    <TabsList className="w-full grid grid-cols-2">
                        <TabsTrigger value="content">Content</TabsTrigger>
                        <TabsTrigger value="style">Style</TabsTrigger>
                    </TabsList>
                </div>

                <ScrollArea className="flex-1">
                    <TabsContent value="content" className="m-0 min-h-full pb-20">
                        <ContentControls
                            schema={definition.schema}
                            content={effectiveContent}
                            onChange={handleFieldChange}
                        />

                        {/* Admin Template Settings */}
                        <TemplateSettings type={section.type} />
                    </TabsContent>

                    <TabsContent value="style" className="m-0 min-h-full pb-20">
                        <StyleControls
                            style={effectiveStyle}
                            defaultProps={definition.defaultProps}
                            onChange={handleFieldChange}
                            viewMode={viewMode}
                        />
                    </TabsContent>
                </ScrollArea>
            </Tabs>
        </div>
    )
}
