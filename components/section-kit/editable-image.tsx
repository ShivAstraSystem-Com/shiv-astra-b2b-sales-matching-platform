'use client'

import { cn } from '@/lib/utils'

interface EditableImageProps {
    src: string
    alt: string
    width?: number
    height?: number
    className?: string
    isEditing?: boolean
    onUpdate?: (newSrc: string) => void
}

export function EditableImage({
    src,
    alt,
    width,
    height,
    className,
    isEditing,
    onUpdate
}: EditableImageProps) {
    if (!isEditing) {
        return <img src={src} alt={alt} className={className} width={width} height={height} />
    }

    return (
        <div
            className={cn("relative group cursor-pointer overflow-hidden", className)}
            onClick={(e) => {
                e.stopPropagation() // Prevent selecting section
                // Open Media Picker (Placeholder)
                const newUrl = prompt("Enter new image URL:", src)
                if (newUrl) onUpdate?.(newUrl)
            }}
        >
            <img src={src} alt={alt} className="w-full h-full object-cover block" width={width} height={height} />
            <div className="absolute inset-0 bg-blue-600/30 ring-4 ring-inset ring-blue-500 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white font-bold transition-opacity backdrop-blur-sm z-50">
                Change Image
            </div>
        </div>
    )
}
