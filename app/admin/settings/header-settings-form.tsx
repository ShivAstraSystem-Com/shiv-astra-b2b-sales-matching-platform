'use client'

import { updateHeaderSettings } from '@/app/actions'
import { ImageUpload } from '@/app/components/admin/image-upload'
import { ColorPicker } from '@/app/components/admin/color-picker'
import { MenuEditor, MenuItem } from '@/components/admin/menu-editor'
import { useState, useActionState, useEffect } from 'react'
import { SubmitButton } from '@/app/components/admin/submit-button'

export function HeaderSettingsForm({ settings, pages }: { settings: any, pages: any[] }) {
    const [menuStructure, setMenuStructure] = useState<MenuItem[]>(settings.menuStructure || [])
    const [state, formAction] = useActionState(updateHeaderSettings, { success: false, error: '' })

    // Local state for gradient type to conditionally show fields
    const [bgType, setBgType] = useState(settings.headerBgType || 'solid')
    const [gradientVariant, setGradientVariant] = useState(settings.headerBgGradientVariant || 'variant1')

    useEffect(() => {
        setBgType(settings.headerBgType || 'solid')
        setGradientVariant(settings.headerBgGradientVariant || 'variant1')
    }, [settings])

    return (
        <form action={formAction} className="space-y-12">
            {/* Hidden Input for JSON */}
            <input type="hidden" name="menuStructure" value={JSON.stringify(menuStructure)} />

            {/* Logo Settings */}
            <section className="bg-slate-50 p-6 rounded-lg border">
                <h3 className="font-bold mb-4">Branding</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <ImageUpload
                            name="logoLight"
                            defaultValue={settings?.logoLight}
                            label="Light Mode Logo (240x60)"
                            helpText="Displayed on light backgrounds."
                        />
                    </div>
                    <div>
                        <ImageUpload
                            name="logoDark"
                            defaultValue={settings?.logoDark}
                            label="Dark Mode Logo (240x60)"
                            helpText="Displayed on dark backgrounds."
                        />
                    </div>
                </div>

                {/* Company Name Settings */}
                <div className="border-t mt-6 pt-6">
                    <label className="block text-sm font-medium text-gray-900 mb-4">Fallback Company Name (3 Parts)</label>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {['1', '2', '3'].map((part) => (
                            <div key={part} className="bg-white p-3 rounded border">
                                <label className="block text-xs font-semibold uppercase text-gray-500 mb-2">Part {part}</label>
                                <input
                                    name={`companyNamePart${part}`}
                                    defaultValue={settings?.[`companyNamePart${part}`] || ''}
                                    className="block w-full rounded-md border-gray-300 shadow-sm border p-2 mb-3"
                                    placeholder={`Part ${part}`}
                                />
                                <div className="space-y-2">
                                    <ColorPicker name={`companyColor${part}Light`} defaultValue={settings?.[`companyColor${part}Light`] || '#000000'} label="Light Color" />
                                    <ColorPicker name={`companyColor${part}Dark`} defaultValue={settings?.[`companyColor${part}Dark`] || '#ffffff'} label="Dark Color" />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Header Background Colors */}
                    <div className="border-t mt-6 pt-6">
                        <label className="block text-sm font-medium text-gray-900 mb-4">Header Background Style</label>

                        <div className="mb-4">
                            <label className="block text-xs font-bold mb-1">Background Type</label>
                            <select
                                name="headerBgType"
                                value={bgType}
                                onChange={(e) => setBgType(e.target.value)}
                                className="border rounded p-2 bg-white w-full md:w-1/3"
                            >
                                <option value="solid">Solid Color</option>
                                <option value="gradient">Gradient</option>
                            </select>
                        </div>

                        {/* Solid Color Options */}
                        <div className={bgType === 'solid' ? 'block' : 'hidden'}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <ColorPicker name="headerBgLight" defaultValue={settings?.headerBgLight || '#ffffff'} label="Light Mode Solid Background" />
                                <ColorPicker name="headerBgDark" defaultValue={settings?.headerBgDark || '#0f172a'} label="Dark Mode Solid Background" />
                            </div>
                        </div>

                        {/* Gradient Options */}
                        <div className={bgType === 'gradient' ? 'block' : 'hidden'}>
                            <div className="space-y-6 bg-white p-4 rounded border">
                                <div>
                                    <label className="block text-xs font-bold mb-2">Gradient Style Variant</label>
                                    <select
                                        name="headerBgGradientVariant"
                                        value={gradientVariant}
                                        onChange={(e) => setGradientVariant(e.target.value)}
                                        className="border rounded p-2 bg-white w-full md:w-1/3"
                                    >
                                        <option value="variant1">Variant 1 (Linear Left-Right)</option>
                                        <option value="variant2">Variant 2 (Linear Top-Bottom)</option>
                                        <option value="variant3">Variant 3 (Diagonal 45deg)</option>
                                        <option value="variant4">Variant 4 (Radial Center)</option>
                                        <option value="variant5">Variant 5 (Diagonal -45deg)</option>
                                    </select>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-4">
                                        <h5 className="font-bold text-sm text-gray-700">Light Mode Gradient</h5>
                                        <ColorPicker name="headerBgGradientStartLight" defaultValue={settings?.headerBgGradientStartLight || '#ffffff'} label="Start Color" />
                                        <ColorPicker name="headerBgGradientEndLight" defaultValue={settings?.headerBgGradientEndLight || '#ffffff'} label="End Color" />
                                    </div>
                                    <div className="space-y-4">
                                        <h5 className="font-bold text-sm text-gray-700">Dark Mode Gradient</h5>
                                        <ColorPicker name="headerBgGradientStartDark" defaultValue={settings?.headerBgGradientStartDark || '#0f172a'} label="Start Color" />
                                        <ColorPicker name="headerBgGradientEndDark" defaultValue={settings?.headerBgGradientEndDark || '#0f172a'} label="End Color" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Typography Settings */}
            <section className="bg-slate-50 p-6 rounded-lg border">
                <h3 className="font-bold mb-4">Typography</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-900">Custom Font CSS URL</label>
                        <p className="text-xs text-gray-500 mb-2">e.g. https://fonts.googleapis.com/css2?family=Playfair+Display&display=swap</p>
                        <input
                            name="customFontUrl"
                            defaultValue={settings?.customFontUrl || ''}
                            className="block w-full rounded-md border-gray-300 shadow-sm border p-2"
                            placeholder="https://fonts.googleapis.com/..."
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-900">Font Family Name</label>
                        <p className="text-xs text-gray-500 mb-2">e.g. 'Playfair Display', serif</p>
                        <input
                            name="customFontFamily"
                            defaultValue={settings?.customFontFamily || ''}
                            className="block w-full rounded-md border-gray-300 shadow-sm border p-2"
                            placeholder="'Font Name', serif"
                        />
                    </div>
                </div>
            </section>

            {/* Menu Manager */}
            <section className="bg-white p-6 rounded-lg shadow border-2 border-blue-50">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold">Menu Navigation</h3>
                    <div className="flex items-center gap-4">
                        <label className="inline-flex items-center text-sm">
                            <input type="radio" name="menuAlignment" value="left" defaultChecked={settings?.menuAlignment === 'left'} />
                            <span className="ml-2">Left</span>
                        </label>
                        <label className="inline-flex items-center text-sm">
                            <input type="radio" name="menuAlignment" value="center" defaultChecked={settings?.menuAlignment === 'center'} />
                            <span className="ml-2">Center</span>
                        </label>
                        <label className="inline-flex items-center text-sm">
                            <input type="radio" name="menuAlignment" value="right" defaultChecked={settings?.menuAlignment === 'right'} />
                            <span className="ml-2">Right</span>
                        </label>
                    </div>
                </div>

                <MenuEditor
                    initialData={menuStructure}
                    pages={pages}
                    onChange={setMenuStructure}
                />
            </section>

            {/* CTA Button */}
            <section className="bg-slate-50 p-6 rounded-lg border">
                <h3 className="font-bold mb-4">Header Action Button (CTA)</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-900">Button Text</label>
                        <input name="ctaText" defaultValue={settings?.ctaText || ''} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2" placeholder="Get a Quote" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-900">Link Type</label>
                        <select name="ctaLinkType" defaultValue={settings?.ctaLinkType || 'url'} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2 bg-white">
                            <option value="url">URL (Normal)</option>
                            <option value="tel">Phone Call (tel:)</option>
                            <option value="mailto">Email (mailto:)</option>
                            <option value="whatsapp">WhatsApp</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-900">Link Value</label>
                        <input name="ctaLinkValue" defaultValue={settings?.ctaLinkValue || ''} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2" placeholder="https://... or +91..." />
                    </div>
                </div>
            </section>

            <div className="flex justify-end pt-4 border-t sticky bottom-0 bg-white/80 backdrop-blur p-4 z-10 shadow-lg border-t-gray-200">
                <SubmitButton
                    text="Save Header Settings"
                    isSuccessful={state?.success}
                />
            </div>
            {state?.error && <div className="text-red-500 text-center mt-2">{state.error}</div>}
        </form>
    )
}
