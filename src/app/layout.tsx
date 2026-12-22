import type { Metadata } from "next";
import React from "react";
import localFont from "next/font/local";
import { Roboto } from 'next/font/google';
import "./globals.css";
import { ADOBE_FONTS_CSS_URL, SITE_URL } from "@/lib/site";
import Navbar from "@/components/customComponents/Navbar";
import Footer from "@/components/customComponents/Footer";
import Footer2 from "@/components/customComponents/Footer2";
import Footer3 from "@/components/Footer3";
import WhatsAppBot from "@/components/customComponents/Whatsapp/Whatsapp";
import Script from "next/script";
const roboto = Roboto({
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  display: 'swap',
})

const khandFont = localFont(
  {
    src: './fonts/Khand-SemiBold.woff',
    weight: '100 900',
  }

)

// https://www.thecreator.one/
export const metadata: Metadata = {
  // Makes canonical and Open Graph URLs absolute on every page.
  metadataBase: new URL(SITE_URL),
  title: "LinuxWorld Summer Internship 2027 | Summer Industrial Training with Live Projects",
  description:
    "LinuxWorld Summer Internship 2027: 45/60/90-day summer industrial training with live projects, a Training Certificate and an Internship (Project) Certificate. For B.Tech, BCA, MCA, B.Sc. IT and B.E. students.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "LinuxWorld Summer Internship 2027",
    description: "Summer industrial training with live projects and two certificates, for engineering and computer science students.",
    url: "/",
    type: "website",
  },
};

// Google Analytics 4: set NEXT_PUBLIC_GA_ID (e.g. G-XXXXXXX) in .env to record
// brochure downloads, counselling leads and WhatsApp clicks (see src/lib/track.ts).
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // `acumin` turns on the site-wide Acumin override in globals.css; it is only set
    // when an Adobe Fonts web project URL is configured in src/lib/site.ts.
    <html lang="en" className={ADOBE_FONTS_CSS_URL ? "acumin" : undefined}>
      {ADOBE_FONTS_CSS_URL && (
        <head>
          <link rel="preconnect" href="https://use.typekit.net" crossOrigin="anonymous" />
          <link rel="preconnect" href="https://p.typekit.net" crossOrigin="anonymous" />
          <link rel="stylesheet" href={ADOBE_FONTS_CSS_URL} />
        </head>
      )}
      <body
        className={`${khandFont.className}  bg-lw-white text-lw-ink overflow-x-hidden antialiased`}
      >

        <div className="overflow-x-hidden">
        <Navbar/>
        {children}
        <WhatsAppBot/>
        {/* <Footer/> */}
        <Footer3/>
        {/* <Footer2/> */}
        </div>
        {GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
