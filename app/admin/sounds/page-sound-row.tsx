'use client'

import React, { useState, useRef, useEffect } from 'react'
import { updatePageSound, deletePageSoundAudio } from '@/app/actions'
import { Play, Pause, Upload, Trash2, Volume2, Repeat, Link as LinkIcon, FileAudio, Check } from 'lucide-react'

export function PageSoundRow({ page, availableFiles }: { page: any, availableFiles: string[] }) {
    // Determine initial tab based on current data
    const detectType = () => {
        if (!page.audioUrl) return 'upload'
        if (availableFiles.includes(page.audioUrl)) return 'select'
        if (page.audioUrl.startsWith('http')) return 'url'
        return 'upload'
    }

    const [sourceType, setSourceType] = useState<'upload' | 'select' | 'url'>(detectType())
    const [isPlaying, setIsPlaying] = useState(false)
    const [volume, setVolume] = useState(page.volume || 50)
    const [optimisticAudioUrl, setOptimisticAudioUrl] = useState(page.audioUrl)
    const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle')
    const audioRef = useRef<HTMLAudioElement | null>(null)

    // Sync state with props when data changes (e.g. after Save)
    useEffect(() => {
        setVolume(page.volume || 50)
        setOptimisticAudioUrl(page.audioUrl)

        // Update sourceType if needed, but respect user interaction if possible?
        // Actually, on save, we should reflect what's in DB.
        if (page.audioUrl) {
            if (availableFiles.includes(page.audioUrl)) setSourceType('select')
            else if (page.audioUrl.startsWith('http')) setSourceType('url')
            else setSourceType('upload') // Should probably be select if it's a file
        }
    }, [page, availableFiles])

    // Handle audio play/pause preview
    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = volume / 100
            if (isPlaying) {
                audioRef.current.play().catch(e => {
                    console.error("Preview play failed:", e)
                    setIsPlaying(false)
                })
            } else {
                audioRef.current.pause()
            }
        }
    }, [isPlaying, volume, optimisticAudioUrl])

    const handlePlayToggle = (e: React.MouseEvent) => {
        e.preventDefault()
        if (!optimisticAudioUrl) return
        setIsPlaying(!isPlaying)
    }

    const handleDeleteAudio = async () => {
        if (confirm('Are you sure you want to remove the audio file for this page?')) {
            await deletePageSoundAudio(page.id)
            setOptimisticAudioUrl(null)
            setIsPlaying(false)
        }
    }

    const handleSubmit = async (formData: FormData) => {
        setSaveStatus('saving')
        try {
            await updatePageSound(page.id, formData)
            setSaveStatus('success')
            setTimeout(() => setSaveStatus('idle'), 2000)
        } catch (error) {
            console.error(error)
            setSaveStatus('error')
            setTimeout(() => setSaveStatus('idle'), 3000)
        }
    }

    const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newVol = parseInt(e.target.value)
        setVolume(newVol)
    }

    return (
        <form action={handleSubmit} className="grid grid-cols-12 gap-4 items-center p-4 bg-white border-b border-gray-100 hover:bg-gray-50 transition-colors">
            {/* Hidden State */}
            <input type="hidden" name="existingAudioUrl" value={page.audioUrl || ''} />
            <input type="hidden" name="sourceType" value={sourceType} />

            {/* 1. Page Info (Col 3) */}
            <div className="col-span-3">
                <div className="font-bold text-gray-800 truncate">{page.pageName || 'Unknown Page'}</div>
                <div className="text-xs text-gray-500 font-mono bg-gray-100 inline-block px-1 rounded truncate max-w-full">{page.pagePath}</div>
            </div>

            {/* 2. Enable Toggle (Col 1) */}
            <div className="col-span-1 flex justify-center">
                <label className="relative inline-flex items-center cursor-pointer" title="Enable/Disable">
                    <input type="checkbox" name="isEnabled" defaultChecked={page.isEnabled} className="sr-only peer" />
                    <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:bg-green-600 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all"></div>
                </label>
            </div>

            {/* 3. Audio Source (Col 5) - Expanded for Tabs */}
            <div className="col-span-5">
                {/* Tabs */}
                <div className="flex gap-1 mb-2 bg-gray-100 p-1 rounded-lg w-fit">
                    <button type="button" onClick={() => setSourceType('upload')} className={`p-1.5 rounded transition-colors ${sourceType === 'upload' ? 'bg-white shadow text-blue-600' : 'text-gray-400 hover:text-gray-600'}`} title="Upload New">
                        <Upload size={14} />
                    </button>
                    <button type="button" onClick={() => setSourceType('select')} className={`p-1.5 rounded transition-colors ${sourceType === 'select' ? 'bg-white shadow text-blue-600' : 'text-gray-400 hover:text-gray-600'}`} title="Select Existing">
                        <FileAudio size={14} />
                    </button>
                    <button type="button" onClick={() => setSourceType('url')} className={`p-1.5 rounded transition-colors ${sourceType === 'url' ? 'bg-white shadow text-blue-600' : 'text-gray-400 hover:text-gray-600'}`} title="Direct URL">
                        <LinkIcon size={14} />
                    </button>
                    {/* Status Indicator */}
                    {optimisticAudioUrl && (
                        <div className="flex items-center gap-1 ml-2 px-2 py-0.5 bg-green-50 text-green-700 text-[10px] rounded-full border border-green-200">
                            Active
                        </div>
                    )}
                </div>

                {/* Input Area */}
                <div className="text-sm">
                    {sourceType === 'upload' && (
                        <div className="flex items-center gap-2">
                            <input type="file" name="audioFile" accept="audio/*" className="block w-full text-xs text-slate-500 file:mr-2 file:py-1 file:px-2 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
                        </div>
                    )}

                    {sourceType === 'select' && (
                        <select name="selectedAudio" defaultValue={availableFiles.includes(page.audioUrl) ? page.audioUrl : ''} className="block w-full text-xs rounded border-gray-300 py-1.5 px-2">
                            <option value="">-- Choose File --</option>
                            {availableFiles.map(f => (
                                <option key={f} value={f}>{f.split('/').pop()}</option>
                            ))}
                        </select>
                    )}

                    {sourceType === 'url' && (
                        <input type="text" name="directUrl" defaultValue={page.audioUrl?.startsWith('http') ? page.audioUrl : ''} placeholder="https://..." className="block w-full text-xs rounded border-gray-300 py-1.5 px-2" />
                    )}
                </div>

                {/* Mini Player Preview */}
                {optimisticAudioUrl && (
                    <div className="flex items-center gap-2 mt-2">
                        <button onClick={handlePlayToggle} type="button" className="text-slate-600 hover:text-blue-600">
                            {isPlaying ? <Pause size={14} /> : <Play size={14} />}
                        </button>
                        <span className="text-[10px] text-gray-500 truncate max-w-[150px]" title={optimisticAudioUrl}>
                            {optimisticAudioUrl.split('/').pop()}
                        </span>
                        <button onClick={handleDeleteAudio} type="button" className="text-gray-400 hover:text-red-500 ml-auto">
                            <Trash2 size={12} />
                        </button>
                        <audio ref={audioRef} src={optimisticAudioUrl} loop={true} onEnded={() => setIsPlaying(false)} className="hidden" />
                    </div>
                )}
            </div>

            {/* 4. Controls (Col 2) */}
            <div className="col-span-2 flex flex-col justify-center gap-2">
                <div className="flex items-center gap-1" title="Volume">
                    <Volume2 size={14} className="text-gray-400" />
                    <input type="range" name="volume" min="0" max="100" value={volume} onChange={handleVolumeChange} className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600" />
                </div>
                <div className="flex items-center gap-2">
                    <label className="flex items-center gap-1 cursor-pointer text-xs text-gray-500">
                        <input type="checkbox" name="isLoop" defaultChecked={page.isLoop} className="rounded border-gray-300 text-blue-600 w-3 h-3" />
                        Loop
                    </label>
                </div>
            </div>

            {/* 5. Save Action (Col 1) */}
            <div className="col-span-1 text-right">
                <button
                    type="submit"
                    disabled={saveStatus === 'saving'}
                    className={`text-xs px-3 py-2 rounded shadow-sm flex items-center justify-center w-full gap-1 transition-all duration-300
                        ${saveStatus === 'success' ? 'bg-green-600 text-white hover:bg-green-700' :
                            saveStatus === 'error' ? 'bg-red-600 text-white hover:bg-red-700' :
                                'bg-slate-800 text-white hover:bg-black'}
                    `}
                >
                    {saveStatus === 'saving' && <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
                    {saveStatus === 'success' && <Check size={12} />}
                    {saveStatus === 'idle' && <Check size={12} />}

                    {saveStatus === 'saving' ? 'Saving...' :
                        saveStatus === 'success' ? 'Saved!' :
                            saveStatus === 'error' ? 'Failed' :
                                'Save'}
                </button>
            </div>
        </form>
    )
}
