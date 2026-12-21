import type { Metadata } from "next";
import { Geist, Geist_Mono, Cinzel, Playfair_Display, Orbitron, Great_Vibes, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./providers";
import { getSeoSettings, getBusinessSettings, getThemeSettings, getGlobalSettings, getSoundSettings } from "./actions"; // Added getGlobalSettings
import { getIntegrationSettings } from "./actions/integration-actions";
import { getAnalyticsSettings } from "./actions/analytics-actions";
import { AnalyticsScripts } from "./components/AnalyticsScripts";
import { ThemeInjector } from "@/components/theme-injector";
import { SoundManager } from "./components/SoundManager";
import { WhatsAppProvider } from "@/components/providers/whatsapp-provider";
import { JsonLd } from "@/components/json-ld";
import { getGoogleFontLink } from "@/lib/fonts";
import { getSiteUrl } from "@/lib/site-config";
import { DemoModeBanner } from "@/components/demo-mode-banner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({ subsets: ["latin"], variable: '--font-inter' });
const cinzel = Cinzel({ subsets: ["latin"], variable: '--font-cinzel' });
const playfair = Playfair_Display({ subsets: ["latin"], variable: '--font-playfair' });
const orbitron = Orbitron({ subsets: ["latin"], variable: '--font-orbitron' });
const greatVibes = Great_Vibes({ weight: "400", subsets: ["latin"], variable: '--font-great-vibes' });

export async function generateMetadata() {
  const seo = await getSeoSettings()
  const global = await getGlobalSettings()
  const siteUrl = getSiteUrl();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: seo?.defaultMetaTitle || "ShivAstra System",
      template: seo?.siteTitleTemplate || "%s | ShivAstra",
    },
    description: seo?.defaultMetaDescription || "Empowering businesses with AI and Digital Twins.",
    alternates: {
      canonical: '/',
    },
    icons: global?.siteIconUrl ? {
      icon: global.siteIconUrl,
      shortcut: global.siteIconUrl,
      apple: global.siteIconUrl,
    } : undefined,
    verification: {
      google: seo?.googleSiteVerification,
      other: {
        "msvalidate.01": seo?.bingSiteVerification || "",
      },
    },
    robots: {
      index: true,
      follow: true,
    },
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  /* 
     Re-enabling getThemeSettings ONLY for default theme toggle.
     We use this to set the initial class (light/dark) without injecting 
     colors that override our design system.
  */
  const themeSettings = await getThemeSettings()
  const defaultTheme = themeSettings?.defaultTheme || 'light'

  const soundSettings = await getSoundSettings()
  const integrationSettings = await getIntegrationSettings()

  return (
    <html lang="en" suppressHydrationWarning className={defaultTheme === 'dark' ? 'dark' : ''}>
      <head>
        <JsonLd />
      </head>
      <body
        className={`font-sans antialiased text-foreground bg-slate-50 dark:bg-slate-950 transition-colors duration-300`}
      >
        <DemoModeBanner />
        <AnalyticsScripts />
        <ThemeProvider>
          {/* ThemeInjector removed to preserve design system colors */}
          <SoundManager initialSettings={soundSettings} />
          <WhatsAppProvider initialSettings={integrationSettings?.settings ? {
            waDefaultNumber: integrationSettings.settings.waDefaultNumber || '',
            waMessageTemplate: integrationSettings.settings.waMessageTemplate || '',
            waOpenInNewTab: integrationSettings.settings.waOpenInNewTab,
            waUrlFormat: integrationSettings.settings.waUrlFormat || 'wa.me',
            waGlobalEnabled: integrationSettings.settings.waGlobalEnabled ?? true
          } : undefined}>
            {children}
          </WhatsAppProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
