'use client';

import React from 'react';
import Link from 'next/link';
import { useContact } from '@/app/context/contact-context';

/* -------------------------------------------------------------------------- */
/*                                SMART LINK                                  */
/* -------------------------------------------------------------------------- */
/**
 * Replacing standard Next.js Link.
 * Automatically intercepts /contact or /contact-us to open the global modal.
 */

interface SmartLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
    href: string;
    children: React.ReactNode;
    className?: string;
    target?: string;
}

export function SmartLink({ href, children, className, onClick, ...props }: SmartLinkProps) {
    // Standard Link behavior (No modal interception for /contact)

    // If it's external, use <a>
    const isExternal = href?.startsWith('http') || href?.startsWith('mailto:') || href?.startsWith('tel:');
    if (isExternal) {
        return (
            <a href={href} className={className} onClick={onClick as any} {...props}>
                {children}
            </a>
        )
    }

    return (
        <Link href={href} className={className} onClick={onClick as any} {...props}>
            {children}
        </Link>
    );
}
