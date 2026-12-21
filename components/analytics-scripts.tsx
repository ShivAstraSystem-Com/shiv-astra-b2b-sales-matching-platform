'use client'

import { useEffect } from 'react'

interface AnalyticsScriptsProps {
    gaMeasurementId?: string | null
    pixelId?: string | null
    gaEnabled: boolean
    pixelEnabled: boolean
}

export function AnalyticsScripts({ gaMeasurementId, pixelId, gaEnabled, pixelEnabled }: AnalyticsScriptsProps) {
    useEffect(() => {
        // Here we could implement consent logic if needed, 
        // effectively blocking script execution until consent is given.
        // For now, checks 'enabled' flag from backend + basic implementation.
    }, [gaEnabled, pixelEnabled])

    return (
        <>
            {/* GA4 */}
            {gaEnabled && gaMeasurementId && (
                <>
                    <script async src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`} />
                    <script
                        dangerouslySetInnerHTML={{
                            __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaMeasurementId}');
              `,
                        }}
                    />
                </>
            )}

            {/* Meta Pixel */}
            {pixelEnabled && pixelId && (
                <>
                    <script
                        dangerouslySetInnerHTML={{
                            __html: `
                !function(f,b,e,v,n,t,s)
                {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                n.queue=[];t=b.createElement(e);t.async=!0;
                t.src=v;s=b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t,s)}(window, document,'script',
                'https://connect.facebook.net/en_US/fbevents.js');
                fbq('init', '${pixelId}');
                fbq('track', 'PageView');
              `,
                        }}
                    />
                    <noscript>
                        <img height="1" width="1" style={{ display: 'none' }}
                            src={`https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1`}
                        />
                    </noscript>
                </>
            )}
        </>
    )
}
