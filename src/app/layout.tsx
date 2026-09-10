import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import MotionInitializer from "@/components/MotionInitializer";
import SplideInitializer from "@/components/SplideInitializer";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Breno",
  description: "Breno AI marketing platform",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <head>
        <link rel="icon" href="/images/favicon-light-mode-removebg-preview.png" media="(prefers-color-scheme: light)" />
        <link rel="icon" href="/images/favicon_dark-mode-removebg-preview.png" media="(prefers-color-scheme: dark)" />
        {/* Webfont loader preconnect & modern typography */}
        <link href="https://fonts.googleapis.com" rel="preconnect" />
        <link href="https://fonts.gstatic.com" rel="preconnect" crossOrigin="anonymous" />
        <link href="https://api.fontshare.com/v2/css?f[]=satoshi@900,700,500,400,300&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap" rel="stylesheet" />
        <Script
          src="https://ajax.googleapis.com/ajax/libs/webfont/1.6.26/webfont.js"
          type="text/javascript"
          strategy="beforeInteractive"
        />
        <Script
          id="webfont-loader"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.addEventListener('load', function() {
                if (window.WebFont) {
                  WebFont.load({ google: { families: ["DM Mono:400"] } });
                }
              });
            `
          }}
        />
        {/* Splide Slider CSS */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/splidejs/4.1.4/css/splide-core.min.css"
          integrity="sha512-cSogJ0h5p3lhb//GYQRKsQAiwRku2tKOw/Rgvba47vg0+iOFrQ94iQbmAvRPF5+qkF8+gT7XBct233jFg1cBaQ=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />

        {/* Core GSAP scripts */}
        <Script
          src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"
          strategy="beforeInteractive"
        />
        <Script
          src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"
          strategy="beforeInteractive"
        />
        <Script
          src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollToPlugin.min.js"
          strategy="beforeInteractive"
        />
        
        {/* Splide JS library */}
        <Script
          src="https://cdnjs.cloudflare.com/ajax/libs/splidejs/4.1.4/js/splide.min.js"
          strategy="beforeInteractive"
        />
        <Script
          src="https://cdn.jsdelivr.net/npm/@splidejs/splide-extension-auto-scroll@0.5.3/dist/js/splide-extension-auto-scroll.min.js"
          strategy="beforeInteractive"
        />

        {/* Extracted custom scripts */}
        <Script
          src="/scripts/motion.js"
          strategy="afterInteractive"
        />
        <Script
          src="/scripts/sidenav.js"
          strategy="lazyOnload"
        />
      </head>
      <body className="new-body">

        {/* Route transition animation binders */}
        <MotionInitializer />
        <SplideInitializer />

        <div className="page-wrapper">
          <div className="top-banner-filler-proxy"></div>
          <Header />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}


