'use client'

import { useEffect, useState } from 'react'
import { Copy, MessageCircle, Linkedin, Check } from 'lucide-react'

interface ShareLinksProps {
    blogId: string
    blogTitle: string
    blogUrl: string
}

/**
 * Phase 7A: Blog Distribution Readiness
 * Share links component with copy, LinkedIn, and WhatsApp
 */
export default function ShareLinks({ blogId, blogTitle, blogUrl }: ShareLinksProps) {
    const [copied, setCopied] = useState(false)

    // Phase 7B: Track view on mount
    useEffect(() => {
        const trackView = async () => {
            try {
                await fetch('/api/blog/track', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ blogId })
                })
            } catch (error) {
                console.error('View tracking failed:', error)
            }
        }
        trackView()
    }, [blogId])

    const handleCopyLink = async () => {
        try {
            await navigator.clipboard.writeText(blogUrl)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        } catch (error) {
            console.error('Copy failed:', error)
        }
    }

    const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(blogUrl)}`
    const whatsAppUrl = `https://wa.me/?text=${encodeURIComponent(`${blogTitle} - ${blogUrl}`)}`

    return (
        <div className="mt-12 pt-8 border-t border-slate-200">
            <h3 className="text-sm font-semibold text-slate-700 mb-4">Share this article</h3>
            <div className="flex gap-3">
                {/* Copy Link */}
                <button
                    onClick={handleCopyLink}
                    className="flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                    title="Copy link to clipboard"
                >
                    {copied ? (
                        <>
                            <Check size={18} className="text-green-600" />
                            <span className="text-sm text-green-600">Copied!</span>
                        </>
                    ) : (
                        <>
                            <Copy size={18} className="text-slate-600" />
                            <span className="text-sm text-slate-700">Copy link</span>
                        </>
                    )}
                </button>

                {/* LinkedIn */}
                <a
                    href={linkedInUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                    title="Share on LinkedIn"
                >
                    <Linkedin size={18} className="text-[#0077b5]" />
                    <span className="text-sm text-slate-700">LinkedIn</span>
                </a>

                {/* WhatsApp */}
                <a
                    href={whatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                    title="Share on WhatsApp"
                >
                    <MessageCircle size={18} className="text-[#25D366]" />
                    <span className="text-sm text-slate-700">WhatsApp</span>
                </a>
            </div>
        </div>
    )
}
