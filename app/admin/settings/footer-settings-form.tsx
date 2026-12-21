'use client'

import { ImageUpload } from '@/app/components/admin/image-upload'
import { updateFooterSettings } from '@/app/actions/settings-actions'
import { ColorPicker } from '@/app/components/admin/color-picker'
import { useActionState, useState, useEffect } from 'react'
import { Plus, Trash2, ArrowUp, ArrowDown, Type } from 'lucide-react'
import { SubmitButton } from '@/app/components/admin/submit-button'

interface FooterSettingsFormProps {
    settings: any
    pages: any[]
}

const initialState = {
    success: false,
    error: ''
}

export function FooterSettingsForm({ settings, pages }: FooterSettingsFormProps) {
    const [state, formAction] = useActionState(updateFooterSettings, initialState)

    // Local state
    const [socialLinks, setSocialLinks] = useState<any[]>(settings.socialLinks || [])
    const [bottomSocialLinks, setBottomSocialLinks] = useState<any[]>(settings.bottomSocialLinks || [])

    // Unified Items State (Page IDs or Custom Link Objects)
    const [colItems2, setColItems2] = useState<any[]>(Array.isArray(settings.column2Pages) ? settings.column2Pages : [])
    const [colItems3, setColItems3] = useState<any[]>(Array.isArray(settings.column3Pages) ? settings.column3Pages : [])
    const [colItems4, setColItems4] = useState<any[]>(Array.isArray(settings.column4Pages) ? settings.column4Pages : [])

    const [colConfig, setColConfig] = useState(settings.columnConfig || { col1: 40, col2: 20, col3: 20, col4: 20 })

    // Controlled Alignment States
    const [copyrightAlign, setCopyrightAlign] = useState(settings.copyrightAlign || 'center')
    const [socialBottomPosition, setSocialBottomPosition] = useState(settings.socialBottomPosition || 'right')

    // Background Type State (Moved up)
    const [bgType, setBgType] = useState(settings.footerBgType || 'solid')
    const [gradientVariant, setGradientVariant] = useState(settings.footerBgGradientVariant || 'variant1')

    // Sync state with settings prop on external update (fixes persistence visual bug)
    useEffect(() => {
        setSocialLinks(settings.socialLinks || [])
        setBottomSocialLinks(settings.bottomSocialLinks || [])
        setColItems2(Array.isArray(settings.column2Pages) ? settings.column2Pages : [])
        setColItems3(Array.isArray(settings.column3Pages) ? settings.column3Pages : [])
        setColItems4(Array.isArray(settings.column4Pages) ? settings.column4Pages : [])
        setColConfig(settings.columnConfig || { col1: 40, col2: 20, col3: 20, col4: 20 })

        setCopyrightAlign(settings.copyrightAlign || 'center')
        setSocialBottomPosition(settings.socialBottomPosition || 'right')

        // Background Sync
        setBgType(settings.footerBgType || 'solid')
        setGradientVariant(settings.footerBgGradientVariant || 'variant1')
    }, [settings])

    // Social Handlers
    // Social Handlers (Column 1)
    const addSocialLink = () => {
        setSocialLinks([...socialLinks, { platform: 'facebook', url: '', icon: 'facebook' }])
    }
    const updateSocialLink = (index: number, field: string, value: string) => {
        const newLinks = [...socialLinks]
        newLinks[index] = { ...newLinks[index], [field]: value }
        setSocialLinks(newLinks)
    }
    const removeSocialLink = (index: number) => {
        setSocialLinks(socialLinks.filter((_, i) => i !== index))
    }

    // Social Handlers (Bottom Bar)
    const addBottomSocialLink = () => {
        setBottomSocialLinks([...bottomSocialLinks, { platform: 'facebook', url: '', icon: 'facebook' }])
    }
    const updateBottomSocialLink = (index: number, field: string, value: string) => {
        const newLinks = [...bottomSocialLinks]
        newLinks[index] = { ...newLinks[index], [field]: value }
        setBottomSocialLinks(newLinks)
    }
    const removeBottomSocialLink = (index: number) => {
        setBottomSocialLinks(bottomSocialLinks.filter((_, i) => i !== index))
    }

    // Generalized Item Handlers
    const togglePage = (pageId: string, col: 2 | 3 | 4) => {
        const setFn = col === 2 ? setColItems2 : col === 3 ? setColItems3 : setColItems4
        const current = col === 2 ? colItems2 : col === 3 ? colItems3 : colItems4

        // Check if page ID exists in the array (as a direct string)
        if (current.includes(pageId)) {
            setFn(current.filter(item => item !== pageId))
        } else {
            setFn([...current, pageId])
        }
    }

    const addSubheading = (col: 2 | 3 | 4) => {
        const setFn = col === 2 ? setColItems2 : col === 3 ? setColItems3 : setColItems4
        const current = col === 2 ? colItems2 : col === 3 ? colItems3 : colItems4
        setFn([...current, { type: 'subheading', label: 'New Group' }])
    }

    const addCustomLink = (col: 2 | 3 | 4) => {
        const setFn = col === 2 ? setColItems2 : col === 3 ? setColItems3 : setColItems4
        const current = col === 2 ? colItems2 : col === 3 ? colItems3 : colItems4
        setFn([...current, { type: 'custom', label: 'New Link', value: 'https://' }])
    }

    const removeCustomLink = (index: number, col: 2 | 3 | 4) => {
        const setFn = col === 2 ? setColItems2 : col === 3 ? setColItems3 : setColItems4
        const current = col === 2 ? colItems2 : col === 3 ? colItems3 : colItems4
        setFn(current.filter((_, i) => i !== index))
    }

    const updateCustomLink = (index: number, field: string, value: string, col: 2 | 3 | 4) => {
        const setFn = col === 2 ? setColItems2 : col === 3 ? setColItems3 : setColItems4
        const current = col === 2 ? [...colItems2] : col === 3 ? [...colItems3] : [...colItems4]
        if (typeof current[index] === 'object') {
            current[index] = { ...current[index], [field]: value }
            setFn(current)
        }
    }

    const moveItem = (index: number, direction: 'up' | 'down', col: 2 | 3 | 4) => {
        const current = col === 2 ? [...colItems2] : col === 3 ? [...colItems3] : [...colItems4]
        const setFn = col === 2 ? setColItems2 : col === 3 ? setColItems3 : setColItems4

        if (direction === 'up' && index > 0) {
            [current[index], current[index - 1]] = [current[index - 1], current[index]]
        } else if (direction === 'down' && index < current.length - 1) {
            [current[index], current[index + 1]] = [current[index + 1], current[index]]
        }
        setFn(current)
    }

    // render helper
    const renderItemManager = (col: 2 | 3 | 4, items: any[], setFn: any) => (
        <div className="bg-white border rounded p-3 space-y-3">
            <div className="flex justify-between items-center">
                <h5 className="text-xs font-bold uppercase text-gray-500">Menu Items</h5>
                <div className="flex gap-2">
                    <button type="button" onClick={() => addSubheading(col)} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded hover:bg-gray-200 flex items-center gap-1">
                        <Type size={12} /> Group Label
                    </button>
                    <button type="button" onClick={() => addCustomLink(col)} className="text-xs bg-[var(--matte-blue)]/10 text-[var(--matte-blue)] px-2 py-1 rounded hover:bg-[var(--matte-blue)]/20 flex items-center gap-1">
                        <Plus size={12} /> Custom Link
                    </button>
                </div>
            </div>

            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {items.length === 0 && <p className="text-xs italic text-gray-400 text-center py-2">No links added. Add pages, custom links, or group labels.</p>}

                {items.map((item, idx) => {
                    const isPage = typeof item === 'string';
                    const isSubheading = !isPage && item.type === 'subheading';
                    const isCustom = !isPage && item.type === 'custom';

                    return (
                        <div key={idx} className={`flex flex-col gap-2 p-2 border rounded text-sm group ${isSubheading ? 'bg-gray-100 border-gray-300' : 'bg-gray-50'}`}>
                            <div className="flex items-center justify-between">
                                <span className={`font-medium ${isPage ? 'text-gray-700' : isSubheading ? 'text-gray-900 font-bold' : 'text-[var(--matte-blue)]'}`}>
                                    {isPage ? ((pages.find(p => p.id === item)?.title || 'Unknown Page') + ' (Page)') : isSubheading ? 'Group Label' : 'Custom Link'}
                                </span>
                                <div className="flex items-center gap-1">
                                    <button type="button" onClick={() => moveItem(idx, 'up', col)} className="p-1 text-gray-400 hover:text-gray-600"><ArrowUp size={12} /></button>
                                    <button type="button" onClick={() => moveItem(idx, 'down', col)} className="p-1 text-gray-400 hover:text-gray-600"><ArrowDown size={12} /></button>
                                    {!isPage && (
                                        <button type="button" onClick={() => removeCustomLink(idx, col)} className="p-1 text-red-400 hover:text-red-600" title="Remove"><Trash2 size={12} /></button>
                                    )}
                                    {isPage && (
                                        <button type="button" onClick={() => togglePage(item, col)} className="p-1 text-red-400 hover:text-red-600" title="Remove Page"><Trash2 size={12} /></button>
                                    )}
                                </div>
                            </div>

                            {!isPage && (
                                <div className={`grid ${isSubheading ? 'grid-cols-1' : 'grid-cols-2'} gap-2 mt-1`}>
                                    <input
                                        type="text"
                                        value={item.label}
                                        onChange={(e) => updateCustomLink(idx, 'label', e.target.value, col)}
                                        placeholder="Label Text"
                                        className="border rounded px-2 py-1 text-xs font-bold"
                                    />
                                    {!isSubheading && (
                                        <input
                                            type="text"
                                            value={item.value}
                                            onChange={(e) => updateCustomLink(idx, 'value', e.target.value, col)}
                                            placeholder="URL"
                                            className="border rounded px-2 py-1 text-xs font-mono"
                                        />
                                    )}
                                </div>
                            )}
                        </div>
                    )
                })}
            </div>

            {/* Existing Page Picker (Collapsible or just below) */}
            <div className="mt-4 pt-4 border-t">
                <h5 className="text-xs font-bold uppercase text-gray-500 mb-2">Add Existing Page</h5>
                <div className="h-32 overflow-y-auto border rounded p-2 bg-gray-50 space-y-1">
                    {pages.map(page => (
                        <label key={page.id} className="flex items-center gap-2 p-1 hover:bg-white rounded cursor-pointer">
                            <input
                                type="checkbox"
                                checked={items.includes(page.id)}
                                onChange={() => togglePage(page.id, col)}
                                className="rounded border-gray-300"
                            />
                            <span className="text-sm truncate">{page.title}</span>
                        </label>
                    ))}
                </div>
            </div>
        </div>
    )

    // ... (render logic)

    // Background Type State (Moved to top)
    // const [bgType, setBgType] = useState(settings.footerBgType || 'solid')
    // const [gradientVariant, setGradientVariant] = useState(settings.footerBgGradientVariant || 'variant1')

    return (
        <form action={formAction} className="space-y-8">
            {state?.error && (
                <div className="bg-red-50 text-red-600 p-3 rounded mb-4 text-sm font-medium border border-red-200">
                    {state.error}
                </div>
            )}
            {state?.success && (
                <div className="bg-green-50 text-green-600 p-3 rounded mb-4 text-sm font-medium border border-green-200">
                    Settings updated successfully!
                </div>
            )}
            {/* Hidden JSON Inputs */}
            <input type="hidden" name="socialLinks" value={JSON.stringify(socialLinks)} />
            <input type="hidden" name="bottomSocialLinks" value={JSON.stringify(bottomSocialLinks)} />
            <input type="hidden" name="columnConfig" value={JSON.stringify(colConfig)} />
            <input type="hidden" name="column2Pages" value={JSON.stringify(colItems2)} />
            <input type="hidden" name="column3Pages" value={JSON.stringify(colItems3)} />
            <input type="hidden" name="column4Pages" value={JSON.stringify(colItems4)} />

            {/* GENERAL APPEARANCE */}
            <div className="bg-slate-50 p-6 rounded-lg border mb-8">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2 mb-6">
                    General Appearance
                </h3>

                <div className="mb-6">
                    <label className="block text-sm font-medium mb-1">Background Style</label>
                    <select
                        name="footerBgType"
                        value={bgType}
                        onChange={(e) => setBgType(e.target.value)}
                        className="border rounded p-2 bg-white w-full md:w-1/3"
                    >
                        <option value="solid">Solid Color</option>
                        <option value="gradient">Gradient</option>
                    </select>
                </div>

                <div className={bgType === 'solid' ? 'block' : 'hidden'}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <ColorPicker name="footerBgLight" defaultValue={settings.footerBgLight || '#ffffff'} label="Light Mode Background" />
                        <ColorPicker name="footerBgDark" defaultValue={settings.footerBgDark || '#0f172a'} label="Dark Mode Background" />
                    </div>
                </div>

                <div className={bgType === 'gradient' ? 'block' : 'hidden'}>
                    <div className="space-y-6 bg-white p-4 rounded border">
                        <div>
                            <label className="block text-xs font-bold mb-2">Gradient Style Variant</label>
                            <select
                                name="footerBgGradientVariant"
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
                                <ColorPicker name="footerBgGradientStartLight" defaultValue={settings.footerBgGradientStartLight || '#ffffff'} label="Start Color" />
                                <ColorPicker name="footerBgGradientEndLight" defaultValue={settings.footerBgGradientEndLight || '#ffffff'} label="End Color" />
                            </div>
                            <div className="space-y-4">
                                <h5 className="font-bold text-sm text-gray-700">Dark Mode Gradient</h5>
                                <ColorPicker name="footerBgGradientStartDark" defaultValue={settings.footerBgGradientStartDark || '#0f172a'} label="Start Color" />
                                <ColorPicker name="footerBgGradientEndDark" defaultValue={settings.footerBgGradientEndDark || '#0f172a'} label="End Color" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* COLUMN 1: BRANDING & CONTACT */}
            <div className="bg-slate-50 p-6 rounded-lg border mb-8">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2 mb-6">
                    <span className="w-6 h-6 rounded-full bg-[var(--matte-blue)]/10 text-[var(--matte-blue)] flex items-center justify-center text-xs">1</span>
                    Column 1: Brand & Contact
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                        <label className="block text-sm font-medium mb-2">Company Logo</label>
                        <ImageUpload
                            name="logoUrl"
                            defaultValue={settings.logoUrl}
                            label="Light Mode Logo (Original)"
                            helpText="Displayed in Light Mode. Recommended: 200x50px transparent PNG"
                        />
                        <div className="mt-4 pt-4 border-t border-gray-100">
                            <label className="block text-sm font-medium mb-2">Dark Mode Logo (Optional)</label>
                            <ImageUpload
                                name="logoDark" // Direct name so we can read from formData if JSON fails
                                defaultValue={colConfig.logoDark || ''}
                                label="Dark Mode Logo"
                                helpText="Displayed in Dark Mode. Falls back to Light Mode Logo if empty."
                                onUrlChange={(url) => setColConfig({ ...colConfig, logoDark: url })}
                            />
                        </div>
                    </div>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Company Description</label>
                            <textarea
                                name="description"
                                defaultValue={settings.description}
                                className="w-full border rounded p-2 text-sm h-24"
                                placeholder="Brief about the company..."
                            />
                        </div>
                    </div>
                </div>

                {/* Company Name 3-Part Settings */}
                <div className="bg-white p-4 rounded border mb-6">
                    <h4 className="text-sm font-bold text-gray-700 mb-3">Brand Name Styling (3 Parts)</h4>
                    <p className="text-xs text-gray-500 mb-4">You can split your company name into 3 parts to apply different colors (Dual Tone).</p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {['1', '2', '3'].map((part) => (
                            <div key={part} className="bg-gray-50 p-3 rounded border">
                                <label className="block text-xs font-semibold uppercase text-gray-500 mb-2">Part {part}</label>
                                <input
                                    name={`companyNamePart${part}`}
                                    defaultValue={settings?.[`companyNamePart${part}`] || ''}
                                    className="block w-full rounded border-gray-300 shadow-sm border p-2 mb-3 text-sm"
                                    placeholder={`Name Part ${part}`}
                                />
                                <div className="space-y-2">
                                    <ColorPicker name={`companyColor${part}Light`} defaultValue={settings?.[`companyColor${part}Light`] || '#ffffff'} label="Light Mode Color" />
                                    <ColorPicker name={`companyColor${part}Dark`} defaultValue={settings?.[`companyColor${part}Dark`] || '#ffffff'} label="Dark Mode Color" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-6 border-t pt-6">
                    <h4 className="font-bold text-sm mb-4 text-gray-700">Contact Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-xs font-bold mb-1">Contact Email</label>
                            <input name="contactEmail" defaultValue={settings.contactEmail} className="w-full border rounded p-2 text-sm" placeholder="hello@example.test" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold mb-1">Contact Phone</label>
                            <input name="contactPhone" defaultValue={settings.contactPhone} className="w-full border rounded p-2 text-sm" placeholder="+91 99999 99999" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold mb-1">Physical Address</label>
                            <input name="contactAddress" defaultValue={settings.contactAddress} className="w-full border rounded p-2 text-sm" placeholder="New Delhi, India" />
                        </div>
                    </div>
                    <div className="mt-4">
                        <label className="block text-xs font-bold mb-1">Google Maps Link</label>
                        <input name="addressMapUrl" defaultValue={settings.addressMapUrl} className="w-full border rounded p-2 text-sm" placeholder="https://maps.app.goo.gl/..." />
                    </div>
                </div>

                {/* Social Media & Map */}
                <div className="mt-8 pt-6 border-t">
                    <div className="flex justify-between items-center mb-4">
                        <h4 className="font-bold text-sm text-gray-700">Brand Column Social Links (Col 1)</h4>
                        <button type="button" onClick={addSocialLink} className="text-xs bg-[var(--matte-blue)] text-white px-3 py-1.5 rounded-full hover:bg-[var(--matte-blue-hover)] flex items-center gap-1">
                            <Plus size={14} /> Add Social Link
                        </button>
                    </div>

                    <div className="space-y-3 mb-6">
                        {socialLinks.map((link, idx) => (
                            <div key={idx} className="flex gap-2 items-center">
                                <select
                                    value={link.platform}
                                    title="Select Platform"
                                    onChange={(e) => updateSocialLink(idx, 'platform', e.target.value)}
                                    className="border rounded p-2 text-sm w-32 bg-white"
                                >
                                    <optgroup label="Major Platforms">
                                        <option value="facebook">Facebook</option>
                                        <option value="instagram">Instagram</option>
                                        <option value="linkedin">LinkedIn</option>
                                        <option value="youtube">YouTube</option>
                                        <option value="twitter">Twitter (X)</option>
                                        <option value="whatsapp">WhatsApp Business</option>
                                        <option value="discord">Discord</option>
                                        <option value="pinterest">Pinterest</option>
                                        <option value="telegram">Telegram</option>
                                        <option value="threads">Threads</option>
                                        <option value="threads">Threads</option>
                                        <option value="github">GitHub</option>
                                    </optgroup>
                                    <optgroup label="Community Platforms">
                                        <option value="skool">Skool</option>
                                        <option value="circle">Circle.so</option>
                                        <option value="mightynetworks">Mighty Networks</option>
                                        <option value="slack">Slack</option>
                                    </optgroup>
                                    <optgroup label="Startup Ecosystem">
                                        <option value="nasscom">NASSCOM Startup</option>
                                        <option value="tie">TiE Community</option>
                                        <option value="wefoundercircle">We Founder Circle</option>
                                        <option value="producthunt">Product Hunt</option>
                                        <option value="reddit">Reddit</option>
                                        <option value="indiehackers">Indie Hackers</option>
                                        <option value="devto">Dev.to</option>
                                        <option value="medium">Medium</option>
                                        <option value="hackernews">Hacker News</option>
                                    </optgroup>
                                    <optgroup label="Google">
                                        <option value="googlebusiness">Google Business Profile</option>
                                        <option value="googledevelopers">Google Developer Groups</option>
                                        <option value="googlecloud">Google Cloud Community</option>
                                        <option value="gemini">Gemini Community Forum</option>
                                    </optgroup>
                                    <optgroup label="Other">
                                        <option value="custom">Custom Web Link</option>
                                    </optgroup>
                                </select>
                                <input
                                    type="text"
                                    value={link.url}
                                    onChange={(e) => updateSocialLink(idx, 'url', e.target.value)}
                                    placeholder="https://..."
                                    title="Social Link URL"
                                    className="flex-1 border rounded p-2 text-sm"
                                />
                                <button type="button" onClick={() => removeSocialLink(idx)} className="text-red-500 p-2 hover:bg-red-50 rounded" title="Remove Social Link">
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 pt-6 border-t">
                        <div className="col-span-2">
                            <div className="flex justify-between items-center mb-4">
                                <h4 className="font-bold text-sm text-gray-700">Bottom Footer Social Links (New List)</h4>
                                <button type="button" onClick={addBottomSocialLink} className="text-xs bg-[var(--matte-green)] text-white px-3 py-1.5 rounded-full hover:bg-[var(--matte-green-hover)] flex items-center gap-1">
                                    <Plus size={14} /> Add Bottom Link
                                </button>
                            </div>

                            <div className="space-y-3 mb-6">
                                {bottomSocialLinks.map((link, idx) => (
                                    <div key={idx} className="flex gap-2 items-center">
                                        <select
                                            value={link.platform}
                                            title="Select Platform"
                                            onChange={(e) => updateBottomSocialLink(idx, 'platform', e.target.value)}
                                            className="border rounded p-2 text-sm w-32 bg-white"
                                        >
                                            <optgroup label="Major Platforms">
                                                <option value="facebook">Facebook</option>
                                                <option value="instagram">Instagram</option>
                                                <option value="linkedin">LinkedIn</option>
                                                <option value="youtube">YouTube</option>
                                                <option value="twitter">Twitter (X)</option>
                                                <option value="whatsapp">WhatsApp Business</option>
                                                <option value="discord">Discord</option>
                                                <option value="pinterest">Pinterest</option>
                                                <option value="telegram">Telegram</option>
                                                <option value="threads">Threads</option>
                                                <option value="threads">Threads</option>
                                                <option value="github">GitHub</option>
                                            </optgroup>
                                            <optgroup label="Community Platforms">
                                                <option value="skool">Skool</option>
                                                <option value="circle">Circle.so</option>
                                                <option value="mightynetworks">Mighty Networks</option>
                                                <option value="slack">Slack</option>
                                            </optgroup>
                                            <optgroup label="Startup Ecosystem">
                                                <option value="nasscom">NASSCOM Startup</option>
                                                <option value="tie">TiE Community</option>
                                                <option value="wefoundercircle">We Founder Circle</option>
                                                <option value="producthunt">Product Hunt</option>
                                                <option value="reddit">Reddit</option>
                                                <option value="indiehackers">Indie Hackers</option>
                                                <option value="devto">Dev.to</option>
                                                <option value="medium">Medium</option>
                                                <option value="hackernews">Hacker News</option>
                                            </optgroup>
                                            <optgroup label="Google">
                                                <option value="googlebusiness">Google Business Profile</option>
                                                <option value="googledevelopers">Google Developer Groups</option>
                                                <option value="googlecloud">Google Cloud Community</option>
                                                <option value="gemini">Gemini Community Forum</option>
                                            </optgroup>
                                            <optgroup label="Other">
                                                <option value="custom">Custom Web Link</option>
                                            </optgroup>
                                        </select>
                                        <input
                                            type="text"
                                            value={link.url}
                                            onChange={(e) => updateBottomSocialLink(idx, 'url', e.target.value)}
                                            placeholder="https://..."
                                            title="Social Link URL"
                                            className="flex-1 border rounded p-2 text-sm"
                                        />
                                        <button type="button" onClick={() => removeBottomSocialLink(idx)} className="text-red-500 p-2 hover:bg-red-50 rounded" title="Remove Social Link">
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                ))}
                                {bottomSocialLinks.length === 0 && <p className="text-xs text-gray-400 italic">No bottom links added.</p>}
                            </div>

                            <div>
                                <label className="block text-xs font-bold mb-1">Bottom Footer Icon Position</label>
                                <p className="text-[10px] text-gray-500 mb-2">Controls alignment of the Bottom Social Links list.</p>
                                <select
                                    name="socialBottomPosition"
                                    title="Social Icons Position"
                                    value={socialBottomPosition}
                                    onChange={(e) => setSocialBottomPosition(e.target.value)}
                                    className="w-full border rounded p-2 text-sm bg-white"
                                >
                                    <option value="right">Show Bottom Right</option>
                                    <option value="center">Show Bottom Center</option>
                                    <option value="left">Show Bottom Left</option>
                                    <option value="hidden">Hidden</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* COLUMNS 2, 4, & 3: LINKS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-b pb-8">
                {/* Column 2 */}
                <div>
                    <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2 mb-4">
                        <span className="w-6 h-6 rounded-full bg-[var(--matte-blue)]/10 text-[var(--matte-blue)] flex items-center justify-center text-xs">2</span>
                        Column 2: Navigation
                    </h3>
                    <div className="mb-3">
                        <label className="block text-xs font-bold mb-1">Heading</label>
                        <input
                            name="column2Heading"
                            defaultValue={settings.column2Heading || 'Explore'}
                            className="w-full border rounded p-2 text-sm"
                            placeholder="e.g. Explore"
                        />
                    </div>

                    {renderItemManager(2, colItems2, setColItems2)}
                </div>

                {/* Column 4 - NEW */}
                <div>
                    <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2 mb-4">
                        <span className="w-6 h-6 rounded-full bg-[var(--matte-blue)]/10 text-[var(--matte-blue)] flex items-center justify-center text-xs">4</span>
                        Column 4: Resources
                    </h3>
                    <div className="mb-3">
                        <label className="block text-xs font-bold mb-1">Heading</label>
                        <input
                            name="column4Heading"
                            defaultValue={settings.column4Heading || 'Resources'}
                            className="w-full border rounded p-2 text-sm"
                            placeholder="e.g. Resources"
                        />
                    </div>

                    {renderItemManager(4, colItems4, setColItems4)}
                </div>

                {/* Column 3 */}
                <div>
                    <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2 mb-4">
                        <span className="w-6 h-6 rounded-full bg-[var(--matte-blue)]/10 text-[var(--matte-blue)] flex items-center justify-center text-xs">3</span>
                        Column 3: Community & Action
                    </h3>
                    <div className="mb-3">
                        <label className="block text-xs font-bold mb-1">Heading</label>
                        <input
                            name="column3Heading"
                            defaultValue={settings.column3Heading || 'Community'}
                            className="w-full border rounded p-2 text-sm"
                            placeholder="e.g. Community"
                        />
                    </div>

                    {renderItemManager(3, colItems3, setColItems3)}

                    <div className="mt-6 bg-[var(--matte-blue)]/5 p-4 rounded border border-[var(--matte-blue)]/20">
                        <h4 className="font-bold text-sm mb-2 text-[var(--matte-blue)]">Community Button Widget</h4>
                        <div>
                            <label className="block text-xs font-bold mb-1">Company/Community URL</label>
                            <input name="communityUrl" defaultValue={settings.communityUrl} placeholder="https://..." className="w-full border rounded p-2 text-sm" />
                        </div>
                    </div>
                </div>
            </div>



            {/* BOTTOM SECTION */}
            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Bottom Bar</h3>
                <div>
                    <label className="block text-sm font-medium mb-1">Full Width Bottom Text (Huge)</label>
                    <input name="bottomText" defaultValue={settings.bottomText} className="w-full border rounded p-2 font-mono text-lg" placeholder="SHIVASTRA" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Copyright Text</label>
                        <input name="copyrightText" defaultValue={settings.copyrightText} className="w-full border rounded p-2" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Alignment</label>
                        <select
                            name="copyrightAlign"
                            value={copyrightAlign}
                            onChange={(e) => setCopyrightAlign(e.target.value)}
                            className="w-full border rounded p-2 bg-white"
                        >
                            <option value="left">Left</option>
                            <option value="center">Center</option>
                            <option value="right">Right</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="pt-4 flex items-center gap-4 sticky bottom-0 bg-white/80 backdrop-blur p-4 border-t shadow-lg z-10 w-full">
                <SubmitButton text="Save Footer Settings" isSuccessful={state?.success} />
            </div>
        </form>
    )
}
