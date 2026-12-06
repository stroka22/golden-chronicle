import type { Metadata } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteConfig } from "@/lib/config";
import { getSession } from "@/lib/data";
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

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Golden Chronicle",
    template: "%s · Golden Chronicle",
  },
  description: siteConfig.description,
  openGraph: {
    title: "Golden Chronicle",
    description: siteConfig.description,
    siteName: "Golden Chronicle",
    type: "website",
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
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[var(--gc-accent)] focus:px-4 focus:py-2 focus:text-[var(--gc-surface)]"
        >
          Skip to content
        </a>
        <SiteHeader signedIn={signedIn} />
        <main id="main">{children}</main>
        <SiteFooter signedIn={signedIn} />
      </body>
    </html>
  );
}
