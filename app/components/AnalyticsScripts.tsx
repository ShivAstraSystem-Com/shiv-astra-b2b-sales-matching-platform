import { getAnalyticsSettings } from '@/app/actions'
import Script from 'next/script'

export async function AnalyticsScripts() {
    const settings: any = await getAnalyticsSettings()

    return (
        <>
            {/* Google Analytics 4 */}
            {settings.gaEnabled && settings.gaMeasurementId && (
                <>
                    <Script
                        src={`https://www.googletagmanager.com/gtag/js?id=${settings.gaMeasurementId}`}
                        strategy="afterInteractive"
                    />
                    <Script id="google-analytics" strategy="afterInteractive">
                        {`
                        window.dataLayer = window.dataLayer || [];
                        function gtag(){dataLayer.push(arguments);}
                        gtag('js', new Date());
                        gtag('config', '${settings.gaMeasurementId}');
                        `}
                    </Script>
                </>
            )}

            {/* Meta Pixel */}
            {settings.fbPixelEnabled && settings.fbPixelId && (
                <Script id="meta-pixel" strategy="afterInteractive">
                    {`
                    !function(f,b,e,v,n,t,s)
                    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                    n.queue=[];t=b.createElement(e);t.async=!0;
                    t.src=v;s=b.getElementsByTagName(e)[0];
                    s.parentNode.insertBefore(t,s)}(window, document,'script',
                    'https://connect.facebook.net/en_US/fbevents.js');
                    fbq('init', '${settings.fbPixelId}');
                    fbq('track', 'PageView');
                    `}
                </Script>
            )}
        </>
    )
}
