'use client'

import { useState } from 'react'
import { testElevenLabsTTSAction, testElevenLabsSTTAction } from '@/app/actions/elevenlabs-actions'
import { Mic, Volume2, CheckCircle, AlertCircle } from 'lucide-react'

interface ElevenLabsSettingsData {
    id: string
    enabled: boolean
    apiKey: string
    defaultVoiceId: string | null
    defaultAgentId: string | null
    enableTTS: boolean
    enableSTT: boolean
    ttsOutputFormat: string
    sttModel: string
    useConvAIWebsocket: boolean
}

export function ElevenLabsSettingsSection({ settings }: { settings: ElevenLabsSettingsData | null }) {
    const [ttsTestLoading, setTtsTestLoading] = useState(false)
    const [sttTestLoading, setSttTestLoading] = useState(false)
    const [testAudioUrl, setTestAudioUrl] = useState<string | null>(null)
    const [sttResult, setSttResult] = useState<string | null>(null)
    const [errorMsg, setErrorMsg] = useState<string | null>(null)

    // Form inputs state (to allow typing masked keys)
    const [apiKeyInput, setApiKeyInput] = useState(settings?.apiKey || '')

    const testTTS = async () => {
        setTtsTestLoading(true)
        setErrorMsg(null)
        setTestAudioUrl(null)

        const res = await testElevenLabsTTSAction("Hello from ShivAstra! This is a test of your configured voice.")

        setTtsTestLoading(false)
        if (res.success && res.audioBase64) {
            const audioData = `data:audio/mp3;base64,${res.audioBase64}`
            setTestAudioUrl(audioData)
            new Audio(audioData).play()
        } else {
            setErrorMsg(res.error || 'TTS Test Failed')
        }
    }

    const testSTT = async () => {
        const input = document.createElement('input')
        input.type = 'file'
        input.accept = 'audio/*'
        input.onchange = async (e: any) => {
            const file = e.target.files[0]
            if (!file) return

            setSttTestLoading(true)
            setSttResult(null)
            setErrorMsg(null)

            const fd = new FormData()
            fd.append('audio', file)

            const res = await testElevenLabsSTTAction(fd)
            setSttTestLoading(false)

            if (res.success) {
                setSttResult(res.text)
            } else {
                setErrorMsg(res.error || 'STT Test Failed')
            }
        }
        input.click()
    }

    return (
        <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${settings?.enabled ? 'bg-green-500' : 'bg-gray-300'}`}></span>
                        ElevenLabs Configuration (Official)
                    </h3>
                    <label className="flex items-center gap-2 cursor-pointer bg-blue-50 px-4 py-2 rounded-full">
                        <input type="checkbox" name="enabled" defaultChecked={settings?.enabled} className="rounded border-gray-300 text-blue-600 shadow-sm" />
                        <span className="font-bold text-blue-700 text-sm">Enable Integration</span>
                    </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* API Key */}
                    <div className="md:col-span-2">
                        <label className="text-xs font-semibold text-gray-500 uppercase">API Key</label>
                        <div className="relative">
                            <input
                                name="apiKey"
                                type="password"
                                value={apiKeyInput}
                                onChange={(e) => setApiKeyInput(e.target.value)}
                                placeholder={settings?.apiKey ? "Stored Securely (Enter new to override)" : "xi-..."}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2 text-sm bg-gray-50 focus:bg-white"
                            />
                            {settings?.apiKey && !apiKeyInput && (
                                <span className="absolute right-3 top-3 text-green-600 text-xs flex items-center gap-1">
                                    <CheckCircle size={12} /> Configured
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Defaults */}
                    <div>
                        <label className="text-xs font-semibold text-gray-500 uppercase">Default Voice ID</label>
                        <input name="defaultVoiceId" defaultValue={settings?.defaultVoiceId || ''} placeholder="e.g. 21m00Tcm4TlvDq8ikWAM" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2 text-sm" />
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-gray-500 uppercase">Default Agent ID (ConvAI)</label>
                        <input name="defaultAgentId" defaultValue={settings?.defaultAgentId || ''} placeholder="Optional for Websocket" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2 text-sm" />
                    </div>

                    {/* Toggles */}
                    <div className="flex flex-col gap-3 p-4 bg-gray-50 rounded-lg">
                        <label className="flex items-center gap-2 text-sm font-medium">
                            <input type="checkbox" name="enableTTS" defaultChecked={settings?.enableTTS ?? true} className="rounded" />
                            Enable Text-to-Speech (TTS)
                        </label>
                        <label className="flex items-center gap-2 text-sm font-medium">
                            <input type="checkbox" name="enableSTT" defaultChecked={settings?.enableSTT ?? true} className="rounded" />
                            Enable Speech-to-Text (STT)
                        </label>
                        <label className="flex items-center gap-2 text-sm font-medium opacity-70">
                            <input type="checkbox" name="useConvAIWebsocket" defaultChecked={settings?.useConvAIWebsocket} className="rounded" />
                            Enable ConvAI Websocket (Advanced)
                        </label>
                    </div>

                    {/* Formats */}
                    <div className="flex flex-col gap-3 p-4 bg-gray-50 rounded-lg">
                        <div>
                            <label className="text-xs font-semibold text-gray-500 uppercase">TTS Output Format</label>
                            <select name="ttsOutputFormat" defaultValue={settings?.ttsOutputFormat || 'mp3_44100_128'} title="TTS Format" className="mt-1 block w-full rounded border-gray-300 text-sm p-1">
                                <option value="mp3_44100_128">MP3 44.1kHz 128kbps (Default)</option>
                                <option value="mp3_44100_192">MP3 44.1kHz 192kbps</option>
                                <option value="pcm_16000">PCM 16kHz (Raw)</option>
                                <option value="pcm_24000">PCM 24kHz (Raw)</option>
                                <option value="ulaw_8000">ulaw 8kHz (Telephony)</option>
                            </select>
                        </div>
                        <div>
                            <label className="text-xs font-semibold text-gray-500 uppercase">STT Model</label>
                            <select name="sttModel" defaultValue={settings?.sttModel || 'scribe_v2'} title="STT Model" className="mt-1 block w-full rounded border-gray-300 text-sm p-1">
                                <option value="scribe_v2">Scribe V2 (Latest)</option>
                                <option value="scribe_v1">Scribe V1</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Footer Actions (Tests only) */}
                <div className="mt-6 pt-6 border-t flex items-center justify-between">
                    <div className="flex gap-2">
                        <button type="button" onClick={testTTS} disabled={ttsTestLoading} className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 rounded hover:bg-indigo-100 transition-colors text-sm font-medium">
                            <Volume2 size={16} />
                            {ttsTestLoading ? 'Generating...' : 'Test TTS'}
                        </button>
                        <button type="button" onClick={testSTT} disabled={sttTestLoading} className="flex items-center gap-2 px-4 py-2 bg-pink-50 text-pink-700 rounded hover:bg-pink-100 transition-colors text-sm font-medium">
                            <Mic size={16} />
                            {sttTestLoading ? 'Transcribing...' : 'Test STT (Upload)'}
                        </button>
                    </div>
                </div>

                {/* Verification Feedback */}
                {testAudioUrl && (
                    <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3 animate-in fade-in">
                        <CheckCircle className="text-green-600" size={20} />
                        <div>
                            <p className="text-sm text-green-800 font-medium">Audio Generated Successfully</p>
                            <audio controls src={testAudioUrl || undefined} className="h-8 mt-1" />
                        </div>
                    </div>
                )}
                {sttResult && (
                    <div className="mt-4 p-4 bg-purple-50 border border-purple-200 rounded-lg flex items-center gap-3 animate-in fade-in">
                        <CheckCircle className="text-purple-600" size={20} />
                        <div>
                            <p className="text-sm text-purple-800 font-medium">Transcription Result</p>
                            <p className="text-sm text-gray-700 italic">"{sttResult}"</p>
                        </div>
                    </div>
                )}
                {errorMsg && (
                    <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3 animate-in fade-in">
                        <AlertCircle className="text-red-600" size={20} />
                        <p className="text-sm text-red-800">{errorMsg}</p>
                    </div>
                )}
            </div>
        </div>
    )
}
