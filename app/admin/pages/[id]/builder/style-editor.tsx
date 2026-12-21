'use client'

import { ColorPicker } from '@/app/components/admin/color-picker'

interface StyleEditorProps {
    style: any
    onChange: (newStyle: any) => void
}

export function StyleEditor({ style = {}, onChange }: StyleEditorProps) {
    const handleChange = (key: string, value: any) => {
        onChange({ ...style, [key]: value })
    }

    return (
        <div className="space-y-6">
            {/* Background */}
            <div className="space-y-3">
                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Colors</h4>

                {/* Light Mode */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <label className="block text-xs text-gray-400">Bg Color (Light)</label>
                            <span className="text-[10px] px-1 bg-yellow-100 text-yellow-800 rounded">Light</span>
                        </div>
                        <ColorPicker
                            name="backgroundColor"
                            defaultValue={style.backgroundColor || '#ffffff'}
                            onChange={(val) => handleChange('backgroundColor', val)}
                        />
                    </div>
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <label className="block text-xs text-gray-400">Text Color (Light)</label>
                            <span className="text-[10px] px-1 bg-yellow-100 text-yellow-800 rounded">Light</span>
                        </div>
                        <ColorPicker
                            name="textColor"
                            defaultValue={style.textColor || '#111827'}
                            onChange={(val) => handleChange('textColor', val)}
                        />
                    </div>
                </div>

                {/* Dark Mode */}
                <div className="grid grid-cols-2 gap-4 pt-2 border-t border-dashed border-gray-100">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <label className="block text-xs text-gray-400">Bg Color (Dark)</label>
                            <span className="text-[10px] px-1 bg-slate-800 text-slate-100 rounded">Dark</span>
                        </div>
                        <ColorPicker
                            name="backgroundColorDark"
                            defaultValue={style.backgroundColorDark || '#0f172a'}
                            onChange={(val) => handleChange('backgroundColorDark', val)}
                        />
                    </div>
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <label className="block text-xs text-gray-400">Text Color (Dark)</label>
                            <span className="text-[10px] px-1 bg-slate-800 text-slate-100 rounded">Dark</span>
                        </div>
                        <ColorPicker
                            name="textColorDark"
                            defaultValue={style.textColorDark || '#ffffff'}
                            onChange={(val) => handleChange('textColorDark', val)}
                        />
                    </div>
                </div>
            </div>

            {/* Typography */}
            <div className="space-y-3 pt-4 border-t border-gray-100">
                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Typography</h4>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs text-gray-400 mb-1">Font Family</label>
                        <select
                            value={style.fontFamily || 'inter'}
                            onChange={(e) => handleChange('fontFamily', e.target.value)}
                            className="w-full text-sm border-gray-300 rounded-md shadow-sm border p-2 bg-white"
                        >
                            <option value="inter">Inter (Default)</option>
                            <option value="playfair">Playfair Display (Serif)</option>
                            <option value="roboto">Roboto (Geometric)</option>
                            <option value="outfit">Outfit (Modern)</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs text-gray-400 mb-1">Text Alignment</label>
                        <select
                            value={style.textAlign || 'left'}
                            onChange={(e) => handleChange('textAlign', e.target.value)}
                            className="w-full text-sm border-gray-300 rounded-md shadow-sm border p-2 bg-white"
                        >
                            <option value="left">Left</option>
                            <option value="center">Center</option>
                            <option value="right">Right</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Spacing */}
            <div className="space-y-3 pt-4 border-t border-gray-100">
                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Spacing (Padding Y)</h4>
                <div className="flex items-center gap-4">
                    <input
                        type="range"
                        min="0"
                        max="32"
                        step="1"
                        value={style.paddingY !== undefined ? style.paddingY : 16}
                        onChange={(e) => handleChange('paddingY', parseInt(e.target.value))}
                        className="flex-1"
                    />
                    <span className="text-sm font-mono text-gray-600 w-12 text-right">{style.paddingY !== undefined ? style.paddingY : 16}px</span>
                </div>
            </div>

            {/* Motion */}
            <div className="space-y-3 pt-4 border-t border-gray-100">
                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Motion & Animation</h4>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs text-gray-400 mb-1">Animation</label>
                        <select
                            value={style.animation || 'none'}
                            onChange={(e) => handleChange('animation', e.target.value)}
                            className="w-full text-sm border-gray-300 rounded-md shadow-sm border p-2 bg-white"
                        >
                            <option value="none">None</option>
                            <option value="fade">Fade In</option>
                            <option value="slide-up">Slide Up</option>
                            <option value="slide-left">Slide Left</option>
                            <option value="zoom-in">Zoom In</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs text-gray-400 mb-1">Delay (ms)</label>
                        <input
                            type="number"
                            min="0"
                            step="100"
                            value={style.animationDelay || 0}
                            onChange={(e) => handleChange('animationDelay', parseInt(e.target.value))}
                            className="w-full text-sm border-gray-300 rounded-md shadow-sm border p-2"
                        />
                    </div>
                </div>
            </div>

            {/* Premium Effects */}
            <div className="space-y-3 pt-4 border-t border-gray-100">
                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Premium Effects</h4>
                <div className="space-y-4">
                    <div>
                        <label className="block text-xs text-gray-400 mb-2">Background Style</label>
                        <select
                            value={style.backgroundStyle || 'solid'}
                            onChange={(e) => handleChange('backgroundStyle', e.target.value)}
                            className="w-full text-sm border-gray-300 rounded-md shadow-sm border p-2 bg-white"
                        >
                            <option value="solid">Solid Color</option>
                            <option value="gradient-blue">Blue/Purple Gradient</option>
                            <option value="gradient-gold">Golden/Dark Gradient</option>
                            <option value="gradient-cyber">Cyber/Neon Gradient</option>
                            <option value="glass">Glassmorphism (Blur)</option>
                        </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <label className="flex items-center gap-2 cursor-pointer p-2 border rounded-md hover:bg-gray-50">
                            <input
                                type="checkbox"
                                checked={style.goldenSparkle || false}
                                onChange={(e) => handleChange('goldenSparkle', e.target.checked)}
                                className="rounded text-amber-500 focus:ring-amber-500"
                            />
                            <span className="text-sm text-gray-700">Golden Sparkles</span>
                        </label>

                        <label className="flex items-center gap-2 cursor-pointer p-2 border rounded-md hover:bg-gray-50">
                            <input
                                type="checkbox"
                                checked={style.neonGlow || false}
                                onChange={(e) => handleChange('neonGlow', e.target.checked)}
                                className="rounded text-cyan-500 focus:ring-cyan-500"
                            />
                            <span className="text-sm text-gray-700">Neon Glow</span>
                        </label>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <label className="flex items-center gap-2 cursor-pointer p-2 border rounded-md hover:bg-gray-50">
                            <input
                                type="checkbox"
                                checked={style.floatingShapes || false}
                                onChange={(e) => handleChange('floatingShapes', e.target.checked)}
                                className="rounded text-purple-500 focus:ring-purple-500"
                            />
                            <span className="text-sm text-gray-700">Floating Shapes</span>
                        </label>

                        <label className="flex items-center gap-2 cursor-pointer p-2 border rounded-md hover:bg-gray-50">
                            <input
                                type="checkbox"
                                checked={style.card3D || false}
                                onChange={(e) => handleChange('card3D', e.target.checked)}
                                className="rounded text-blue-500 focus:ring-blue-500"
                            />
                            <span className="text-sm text-gray-700">3D Card Tilt</span>
                        </label>
                    </div>
                </div>
            </div>
        </div>
    )
}
