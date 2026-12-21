'use client'

import { useEffect, useRef, useState } from 'react'

interface GoogleMapCustomProps {
    center?: { lat: number; lng: number }
    zoom?: number
    className?: string
    theme?: 'light' | 'dark'
    markerLabel?: string
}

const DEFAULT_CENTER = { lat: 28.6139, lng: 77.2090 } // New Delhi
const DEFAULT_ZOOM = 14

export function GoogleMapCustom({
    center = DEFAULT_CENTER,
    zoom = DEFAULT_ZOOM,
    className = "w-full h-full",
    theme = 'light',
    markerLabel
}: GoogleMapCustomProps) {
    const mapRef = useRef<HTMLDivElement>(null)
    const [mapInstance, setMapInstance] = useState<any | null>(null)

    useEffect(() => {
        const loadMap = async () => {
            if (!process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY) {
                console.warn("Google Maps API Key missing")
                return
            }

            // Check if script already exists
            if (!(window as any).google?.maps) {
                const script = document.createElement('script')
                script.src = `https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}`
                script.async = true
                script.defer = true
                document.head.appendChild(script)

                await new Promise<void>(resolve => {
                    script.onload = () => resolve()
                })
            }

            initMap()
        }

        loadMap()
    }, [])

    const initMap = () => {
        if (!mapRef.current || !(window as any).google?.maps) return

        const mapStyles = theme === 'dark' ? DARK_MAP_STYLE : []

        const newMap = new (window as any).google.maps.Map(mapRef.current, {
            center,
            zoom,
            styles: mapStyles,
            disableDefaultUI: true, // Clean UI
            zoomControl: true,
        })

        if (markerLabel) {
            new (window as any).google.maps.Marker({
                position: center,
                map: newMap,
                title: markerLabel,
            })
        }

        setMapInstance(newMap)
    }

    // Update map when props change
    useEffect(() => {
        if (mapInstance) {
            mapInstance.setCenter(center)
            mapInstance.setZoom(zoom)
            mapInstance.setOptions({ styles: theme === 'dark' ? DARK_MAP_STYLE : [] })
        }
    }, [center, zoom, theme, mapInstance])

    return (
        <div ref={mapRef} className={`rounded-xl overflow-hidden ${className} bg-gray-200 animate-pulse`} />
    )
}

// Custom Dark Theme for Google Maps (Snazzy Maps style)
const DARK_MAP_STYLE = [
    { elementType: "geometry", stylers: [{ color: "#242f3e" }] },
    { elementType: "labels.text.stroke", stylers: [{ color: "#242f3e" }] },
    { elementType: "labels.text.fill", stylers: [{ color: "#746855" }] },
    {
        featureType: "administrative.locality",
        elementType: "labels.text.fill",
        stylers: [{ color: "#d59563" }],
    },
    {
        featureType: "poi",
        elementType: "labels.text.fill",
        stylers: [{ color: "#d59563" }],
    },
    {
        featureType: "poi.park",
        elementType: "geometry",
        stylers: [{ color: "#263c3f" }],
    },
    {
        featureType: "poi.park",
        elementType: "labels.text.fill",
        stylers: [{ color: "#6b9a76" }],
    },
    {
        featureType: "road",
        elementType: "geometry",
        stylers: [{ color: "#38414e" }],
    },
    {
        featureType: "road",
        elementType: "geometry.stroke",
        stylers: [{ color: "#212a37" }],
    },
    {
        featureType: "road.highway",
        elementType: "geometry",
        stylers: [{ color: "#746855" }],
    },
    {
        featureType: "road.highway",
        elementType: "geometry.stroke",
        stylers: [{ color: "#1f2835" }],
    },
    {
        featureType: "road.highway",
        elementType: "labels.text.fill",
        stylers: [{ color: "#f3d19c" }],
    },
    {
        featureType: "transit",
        elementType: "geometry",
        stylers: [{ color: "#2f3948" }],
    },
    {
        featureType: "transit.station",
        elementType: "labels.text.fill",
        stylers: [{ color: "#d59563" }],
    },
    {
        featureType: "water",
        elementType: "geometry",
        stylers: [{ color: "#17263c" }],
    },
    {
        featureType: "water",
        elementType: "labels.text.fill",
        stylers: [{ color: "#515c6d" }],
    },
    {
        featureType: "water",
        elementType: "labels.text.stroke",
        stylers: [{ color: "#17263c" }],
    },
]
