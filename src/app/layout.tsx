import type { Metadata } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { BackToTop } from "@/components/back-to-top";
import { SiteJsonLd } from "@/components/json-ld";
import { GoogleAnalytics, OutboundClickTracker } from "@/components/measurement";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { AffiliateVerificationTags } from "@/lib/affiliate-verifications";
import { siteConfig } from "@/lib/config";
import { publishedGuideCount } from "@/content/guides";
import { getSession } from "@/lib/data";
import { gaMeasurementId, publicToken } from "@/lib/public-tokens";
import "./globals.css";

const sans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  display: "swap",
});

const serif = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const googleVerification = publicToken(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION);
const bingVerification = publicToken(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION);
const gaId = gaMeasurementId(process.env.NEXT_PUBLIC_GA_ID);

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name}: ${siteConfig.tagline}`,
    template: "%s · Golden Chronicle",
  },
  description: siteConfig.description,
  openGraph: {
    title: `${siteConfig.name}: ${siteConfig.tagline}`,
    description: siteConfig.description,
    siteName: siteConfig.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name}: ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  ...(googleVerification || bingVerification
    ? {
        verification: {
          ...(googleVerification ? { google: googleVerification } : {}),
          ...(bingVerification ? { other: { "msvalidate.01": bingVerification } } : {}),
        },
      }
    : {}),
  other: {
    "p:domain_verify": "c0ee489741ee6c86db26d0cf5dd4194f",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getSession();
  const signedIn = Boolean(session.userId);

  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <head>
        <AffiliateVerificationTags />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLMs.txt" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="Full text for language models" />
      </head>
      <body>
        <SiteJsonLd />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[var(--gc-accent)] focus:px-4 focus:py-2 focus:text-[var(--gc-surface)]"
        >
          Skip to content
        </a>
        <SiteHeader signedIn={signedIn} guideCount={publishedGuideCount()} />
        <main id="main">{children}</main>
        <SiteFooter />
        <BackToTop />
        <Analytics />
        <SpeedInsights />
        <OutboundClickTracker />
        {gaId ? <GoogleAnalytics measurementId={gaId} /> : null}
      </body>
    </html>
  );
}
