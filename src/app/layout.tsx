import type { Metadata } from "next";
import { Suspense } from "react";
import localFont from "next/font/local";
import SmoothScroll from "@/components/layout/SmoothScroll";
import { OG_IMAGE, SITE_NAME, SITE_TAGLINE, absolute, jsonLd, siteUrl } from "@/lib/site/seo";
import "./globals.css";

const sfPro = localFont({
  variable: "--font-sf-pro",
  display: "swap",
  src: [
    { path: "../fonts/SF-Pro-Display-Light.otf", weight: "300" },
    { path: "../fonts/SF-Pro-Display-Regular.otf", weight: "400" },
    { path: "../fonts/SF-Pro-Display-Medium.otf", weight: "500" },
    { path: "../fonts/SF-Pro-Display-Semibold.otf", weight: "600" },
    { path: "../fonts/SF-Pro-Display-Bold.otf", weight: "700" },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: `${SITE_NAME} | Creative Studio`, template: `%s | ${SITE_NAME}` },
  description: SITE_TAGLINE,
  applicationName: SITE_NAME,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en",
    title: `${SITE_NAME} | Creative Studio`,
    description: SITE_TAGLINE,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Creative Studio`,
    description: SITE_TAGLINE,
    images: [OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sfPro.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLd({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": absolute("/#organization"),
                  name: SITE_NAME,
                  url: absolute("/"),
                  logo: absolute("/icon.svg"),
                  description: SITE_TAGLINE,
                },
                {
                  "@type": "WebSite",
                  "@id": absolute("/#website"),
                  url: absolute("/"),
                  name: SITE_NAME,
                  description: SITE_TAGLINE,
                  publisher: { "@id": absolute("/#organization") },
                },
              ],
            }),
          }}
        />
        <Suspense fallback={children}>
          <SmoothScroll>{children}</SmoothScroll>
        </Suspense>
      </body>
    </html>
  );
}
