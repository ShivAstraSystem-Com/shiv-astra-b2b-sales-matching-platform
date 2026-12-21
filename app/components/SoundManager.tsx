'use client'

import React, { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Volume2, VolumeX, Music } from 'lucide-react'

// Types (simplified for client)
interface SoundSettings {
    global: { enabled: boolean, iconPosition: string },
    pages: Array<{ pagePath: string, audioUrl: string | null, volume: number, isLoop: boolean, isEnabled: boolean }>
}

export function SoundManager({ initialSettings }: { initialSettings: any }) {
    const pathname = usePathname()
    const [isAllowed, setIsAllowed] = useState(false) // Has user interacted?
    const [isMuted, setIsMuted] = useState(false)
    const [currentTrack, setCurrentTrack] = useState<{ url: string | null, volume: number, loop: boolean } | null>(null)
    const audioRef = useRef<HTMLAudioElement | null>(null)

    // 1. Process Settings Map for faster lookup
    const settingsMap = React.useMemo(() => {
        const map: Record<string, any> = {}
        initialSettings.pages.forEach((p: any) => {
            map[p.pagePath] = p
        })
        return map
    }, [initialSettings])

    const globalEnabled = initialSettings.global.enabled
    const iconPosition = initialSettings.global.iconPosition

    // 2. Initialize persistent mute state
    // Per user requirement: Mute resets on page refresh, so we do NOT use localStorage here.
    // The state is held in React (SoundManager is in RootLayout), so it persists on navigation.

    // 3. Listen for first interaction (CAPTURE PHASE to catch all clicks)
    useEffect(() => {
        const unlockAudio = (e: Event) => {
            // IGNORE clicks on the mute button itself or its children
            // We want strict "Wait for User Click" on unmute, so the unmute click shouldn't count.
            const target = e.target as HTMLElement
            if (target.closest('#sound-toggle-btn')) {
                console.log("[SoundManager] Interaction ignored: Clicked Sound Toggle")
                return
            }

            // Log interaction for debugging
            console.log("[SoundManager] User interaction detected via", e.type)
            setIsAllowed(true)

            // Remove listeners once unlocked
            window.removeEventListener('click', unlockAudio, { capture: true })
            window.removeEventListener('keydown', unlockAudio, { capture: true })
            window.removeEventListener('touchstart', unlockAudio, { capture: true })
        }

        if (!isAllowed) {
            // Use CAPTURE phase to detect clicks even if stopped by other elements
            window.addEventListener('click', unlockAudio, { capture: true })
            window.addEventListener('keydown', unlockAudio, { capture: true })
            window.addEventListener('touchstart', unlockAudio, { capture: true })
        }

        return () => {
            window.removeEventListener('click', unlockAudio, { capture: true })
            window.removeEventListener('keydown', unlockAudio, { capture: true })
            window.removeEventListener('touchstart', unlockAudio, { capture: true })
        }
    }, [isAllowed])

    // 4. Determine Current Track based on Path
    useEffect(() => {
        if (!globalEnabled) {
            setCurrentTrack(null)
            return
        }

        const pageSetting = settingsMap[pathname]

        if (pageSetting && pageSetting.isEnabled && pageSetting.audioUrl) {
            setCurrentTrack({
                url: pageSetting.audioUrl,
                volume: pageSetting.volume / 100, // Normalized 0-1
                loop: pageSetting.isLoop
            })
        } else {
            setCurrentTrack(null)
        }
    }, [pathname, globalEnabled, settingsMap])

    // 4.1. PAGE CHANGE RESET (Soft Reset Strategy)
    // Treats navigation as a fresh page load for sound purposes.
    useEffect(() => {
        // Destroy current audio if exists
        if (audioRef.current) {
            audioRef.current.pause()
            audioRef.current.src = '' // Detach source
            audioRef.current = null   // Clear reference
        }

        // Reset state
        setIsAllowed(false) // Require new interaction
        setIsMuted(false)   // Reset mute state

        // Logs for verification (Developer Safety)
        console.log(`[SoundManager] Route changed to ${pathname}. Audio state reset.`)
    }, [pathname])

    // 5. Audio Playback Logic & State Sync (Centralized)
    useEffect(() => {
        // If disabled or not allowed or no track, cleanup and return
        if (!currentTrack || !isAllowed) {
            if (audioRef.current) {
                audioRef.current.pause()
                if (!currentTrack) audioRef.current = null // Only destroy if track is gone
            }
            return
        }

        // Initialize Audio if missing
        if (!audioRef.current) {
            audioRef.current = new Audio()
            console.log("[SoundManager] Created new Audio instance")
        }

        const audio = audioRef.current

        // 5a. Track Source Management
        const urlObj = new URL(currentTrack.url!, window.location.origin)
        const currentSrcObj = new URL(audio.src || 'http://dummy', window.location.origin)

        // Only update source if different (prevents reloading on re-renders)
        if (audio.src === '' || urlObj.pathname !== currentSrcObj.pathname) {
            console.log("[SoundManager] Setting track:", currentTrack.url)
            audio.src = currentTrack.url!
        }

        // 5b. Volume & Mute Enforcement (The Critical Fix)
        // We calculate target volume first.
        const targetVolume = isMuted ? 0 : currentTrack.volume

        // Apply strictly
        audio.volume = targetVolume
        audio.muted = isMuted
        audio.loop = currentTrack.loop

        // 5c. Playback Management
        // If we have a track, are allowed, and audio is paused, we try to play.
        if (!isMuted && audio.paused) {
            const playPromise = audio.play()
            if (playPromise !== undefined) {
                playPromise
                    .then(() => console.log(`[SoundManager] Playing @ Vol: ${targetVolume}`))
                    .catch(error => console.warn("[SoundManager] Playback prevented:", error))
            }
        } else if (isMuted && !audio.paused) {
            // STRICT STOP on Mute
            console.log("[SoundManager] Muted active playback. Pausing and resetting.")
            audio.pause()
            audio.currentTime = 0
        }

        // 5d. Nuclear Option: Force Volume 0 on TimeUpdate
        // If the browser or some other script tries to fade/change volume, this overrides it.
        const enforceVolume = () => {
            if (isMuted) {
                if (!audio.paused) audio.pause() // Double safety
                if (audio.currentTime !== 0) audio.currentTime = 0
                if (audio.volume !== 0) audio.volume = 0
            } else if (!isMuted && Math.abs(audio.volume - currentTrack.volume) > 0.01) {
                audio.volume = currentTrack.volume
            }
        }

        audio.addEventListener('timeupdate', enforceVolume)
        return () => {
            audio.removeEventListener('timeupdate', enforceVolume)
        }
    }, [currentTrack, isAllowed, isMuted])

    // Toggle Mute (Strict Stop & Reset Logic)
    const toggleMute = (e: React.MouseEvent) => {
        e.stopPropagation() // Prevent immediate "Unlock" trigger

        setIsMuted(prev => {
            const nextMuteState = !prev

            if (nextMuteState) {
                // CASE: MUTING
                // 1. Pause immediately
                if (audioRef.current) {
                    audioRef.current.pause()
                    audioRef.current.currentTime = 0
                    audioRef.current.volume = 0
                }
                // 2. Revoke permission (Require click to restart if unmuted later)
                setIsAllowed(false)
                console.log("[SoundManager] Mute enabled. Audio stopped. Permissions revoked.")
            } else {
                // CASE: UNMUTING
                // 1. Just flip the flag.
                // 2. Do NOT set isAllowed(true). User must click page again.
                console.log("[SoundManager] Mute disabled. Waiting for user interaction to resume.")
            }

            return nextMuteState
        })
    }

    // (Redundant effect removed - logic merged into main playback effect)

    // Render Icon
    if (!currentTrack || !isAllowed || !globalEnabled) return null

    // Position Styles
    let positionClass = 'bottom-8 right-28'
    if (iconPosition === 'bottom-left') positionClass = 'bottom-8 left-8'
    if (iconPosition === 'top-right') positionClass = 'top-24 right-8' // Below header usually

    return (
        <button
            id="sound-toggle-btn"
            onClick={toggleMute}
            className={`fixed ${positionClass} z-50 w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 active:scale-95
                bg-white text-black border border-gray-200
                dark:bg-black dark:text-white dark:border-gray-800
            `}
            title={isMuted ? "Unmute Ambient Sound" : "Mute Ambient Sound"}
        >
            {isMuted ? (
                <VolumeX size={20} />
            ) : (
                <>
                    <Volume2 size={20} />
                </>
            )}
        </button>
    )
}
