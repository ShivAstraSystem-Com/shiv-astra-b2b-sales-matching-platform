'use client'

import React, { useState, useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'
import { autoLinkKeywords } from '@/lib/auto-link'

interface EditableTextProps {
    value: string
    onChange?: (value: string) => void
    isEditing?: boolean
    className?: string
    tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div'
}

export function EditableText({
    value,
    onChange,
    isEditing = false,
    className,
    tag: Tag = 'p'
}: EditableTextProps) {
    const [text, setText] = useState(value ?? '')
    const ref = useRef<HTMLElement>(null)

    // Sync external value changes
    useEffect(() => {
        const safeVal = value ?? '';
        if (ref.current && document.activeElement !== ref.current) {
            if (ref.current.innerText !== safeVal) {
                ref.current.innerText = safeVal
                setText(safeVal)
            }
        } else if (safeVal !== text) {
            // If we are not focused, but value updated from props
            setText(safeVal)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [value])

    const handleInput = (e: React.FormEvent<HTMLElement>) => {
        const newValue = e.currentTarget.innerText
        setText(newValue)
        onChange?.(newValue)
    }

    const handlePaste = (e: React.ClipboardEvent) => {
        e.preventDefault()
        const text = e.clipboardData.getData('text/plain')
        if (document.queryCommandSupported('insertText')) {
            document.execCommand('insertText', false, text)
        } else {
            // Fallback
            const selection = window.getSelection();
            if (!selection) return;
            const range = selection.getRangeAt(0);
            range.deleteContents();
            range.insertNode(document.createTextNode(text));
        }
    }

    if (!isEditing) {
        return <Tag className={className} dangerouslySetInnerHTML={{ __html: autoLinkKeywords(value) }} />
    }

    return (
        <Tag
            ref={ref as any}
            contentEditable
            suppressContentEditableWarning
            className={cn(
                "outline-none transition-all duration-200 cursor-text",
                // Visual cue when hovering/focused in edit mode
                "hover:bg-blue-50/50 dark:hover:bg-blue-900/20 focus:bg-transparent",
                "focus:ring-2 focus:ring-blue-500/50 rounded px-1 -mx-1",
                "empty:before:content-['Type_here...'] empty:before:text-gray-400",
                className
            )}
            onInput={handleInput}
            onPaste={handlePaste}
            onBlur={() => {
                // Final sync on blur if needed
                if (ref.current && ref.current.innerText !== value) {
                    onChange?.(ref.current.innerText)
                }
            }}
        >
        </Tag>
    )
}
