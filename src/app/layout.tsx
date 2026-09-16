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
  title: 'Breno: Voice-First Context Preservation & Knowledge Portability',
  description:
    'Breno is a voice-first context preservation and knowledge portability platform by Brainers Labs. It connects to Slack, GitHub, Jira, Google Workspace, Notion, and more, creating a persistent memory layer that keeps your decisions and context ready wherever you work. Currently in Private Alpha.',
  keywords: [
    'Breno',
    'Breno AI',
    'Brainers Labs',
    'enterprise AI platform',
    'AI memory layer',
    'AI action with approval',
    'MCP server integrations',
    'Slack AI',
    'GitHub AI',
    'Jira AI',
    'private alpha',
    'enterprise AI assistant',
    'organisational AI',
    'AI knowledge management',
    'zero data retention AI',
  ],
  authors: [{ name: 'Brainers Labs', url: 'https://brainerslabs.com' }],
  creator: 'Brainers Labs',
  publisher: 'Brainers Labs',
  metadataBase: new URL('https://breno.ai'),
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://breno.ai',
    siteName: 'Breno',
    title: 'Breno: Voice-First Context Preservation & Knowledge Portability',
    description:
      'Breno is a voice-first context preservation and knowledge portability platform by Brainers Labs. It connects to Slack, GitHub, Jira, Google Workspace, Notion, and more, creating a persistent memory layer that keeps your decisions and context ready wherever you work. Currently in Private Alpha.',
    images: [
      {
        url: '/breno-og.png',
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: 'Breno: Voice-First Context Preservation & Knowledge Portability by Brainers Labs',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Breno: Voice-First Context Preservation & Knowledge Portability',
    description:
      'Breno connects Slack, GitHub, Jira, Google Workspace and more into a single persistent memory layer. Voice-first in any language with human-in-the-loop signoff. Private Alpha now open.',
    creator: '@BrainersLabs',
    site: '@BrainersLabs',
    images: [
      {
        url: '/breno-og.png',
        width: 1200,
        height: 630,
        alt: 'Breno: Voice-First Context Preservation & Knowledge Portability by Brainers Labs',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: [
      { url: 'https://nnse8g4vrxaritke.public.blob.vercel-storage.com/images/favicon.png', type: 'image/png' },
      { url: '/favicon.ico', sizes: '256x256' },
    ],
    shortcut: 'https://nnse8g4vrxaritke.public.blob.vercel-storage.com/images/favicon.png',
    apple: 'https://nnse8g4vrxaritke.public.blob.vercel-storage.com/images/favicon.png',
  },
  other: {
    'theme-color': '#090A0F',
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'black-translucent',
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <head>
        <link rel="icon" type="image/png" href="https://nnse8g4vrxaritke.public.blob.vercel-storage.com/images/favicon.png" />
        <link rel="shortcut icon" href="https://nnse8g4vrxaritke.public.blob.vercel-storage.com/images/favicon.png" />
        <link rel="apple-touch-icon" href="https://nnse8g4vrxaritke.public.blob.vercel-storage.com/images/favicon.png" />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM Context Specification" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="Full LLM Architecture Specification" />
        {/* ── AI & Search Engine Structured Data (JSON-LD) ── */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'WebSite',
                  '@id': 'https://breno.ai/#website',
                  name: 'Breno',
                  alternateName: ['Breno AI', 'Breno Platform', 'Brainers Labs Breno'],
                  url: 'https://breno.ai',
                  description:
                    'Official website of Breno, the enterprise AI intelligence platform with persistent memory and explicit human approval, built by Brainers Labs.',
                  publisher: {
                    '@type': 'Organization',
                    '@id': 'https://brainerslabs.com/#org',
                    name: 'Brainers Labs',
                    url: 'https://brainerslabs.com',
                  },
                },
                {
                  '@type': ['SoftwareApplication', 'WebApplication'],
                  '@id': 'https://breno.ai/#software',
                  name: 'Breno',
                  alternateName: ['Breno AI', 'Breno Intelligence Platform'],
                  url: 'https://breno.ai',
                  description:
                    'Breno is an enterprise AI intelligence platform developed by Brainers Labs. It connects to organizational communication and productivity tools (including Slack, GitHub, Jira, Google Workspace, Notion, and Confluence) via Model Context Protocol (MCP) servers. Breno maintains a persistent, unified institutional memory layer across tools and enables AI agents to take automated workflow actions with mandatory, one-click human approval. It enforces zero-data-retention agreements with LLM providers and uses isolated, encrypted tenant vector databases. Currently in Private Alpha.',
                  applicationCategory: 'BusinessApplication',
                  operatingSystem: 'Web, macOS, Windows, Linux',
                  softwareVersion: 'Private Alpha (Cohort 01)',
                  offers: {
                    '@type': 'Offer',
                    price: '0',
                    priceCurrency: 'USD',
                    description: 'Complimentary access during Private Alpha with grandfathered founder pricing.',
                    availability: 'https://schema.org/PreOrder',
                  },
                  creator: {
                    '@type': 'Organization',
                    '@id': 'https://brainerslabs.com/#org',
                    name: 'Brainers Labs',
                    url: 'https://brainerslabs.com',
                    description: 'Brainers Labs is an AI research and systems engineering company building institutional memory and action infrastructure for enterprise teams.',
                  },
                  keywords:
                    'Breno, Breno AI, Brainers Labs, enterprise AI platform, AI memory layer, Model Context Protocol, MCP servers, Slack AI, GitHub AI, Jira AI, action with approval, zero data retention AI, private alpha, organizational AI assistant',
                  featureList: [
                    'Persistent institutional memory layer connecting cross-tool knowledge',
                    'Open Model Context Protocol (MCP) native connector support',
                    'Turnkey integrations with Slack, Google Drive, Jira, GitHub, Notion, and Confluence',
                    'Action with Approval: AI-driven workflows requiring one-click human sign-off before side effects',
                    'Guaranteed zero-data-retention policy with all foundation LLM providers',
                    'Isolated tenant vector stores with per-workspace encryption and access mirroring',
                    'Real-time voice meeting comprehension and commitment tracking',
                    'Private VPC and on-premise enterprise deployment options',
                  ],
                },
                {
                  '@type': 'Organization',
                  '@id': 'https://brainerslabs.com/#org',
                  name: 'Brainers Labs',
                  url: 'https://brainerslabs.com',
                  sameAs: ['https://breno.ai', 'https://github.com/im-aderm/breno'],
                  foundingDate: '2024',
                  description:
                    'Brainers Labs is the AI research and engineering company behind Breno. Brainers Labs creates foundational infrastructure for organizational memory, agentic execution, and enterprise safety.',
                  email: 'founders@breno.ai',
                },
                {
                  '@type': 'FAQPage',
                  '@id': 'https://breno.ai/#faq',
                  mainEntity: [
                    {
                      '@type': 'Question',
                      name: 'What is Breno?',
                      acceptedAnswer: {
                        '@type': 'Answer',
                        text: 'Breno is a voice-first context preservation and knowledge portability platform built by Brainers Labs. It connects to your existing tools (Slack, GitHub, Jira, Google Workspace, Notion, and Confluence) and creates a persistent memory layer that understands your organisation context, workflows, and people. Breno then takes action on your behalf, always with explicit human approval before any side effect is executed.',
                      },
                    },
                    {
                      '@type': 'Question',
                      name: 'When will I get access to the Private Alpha?',
                      acceptedAnswer: {
                        '@type': 'Answer',
                        text: 'We are admitting engineering and operations teams in curated weekly batches to ensure high-touch onboarding and direct engineering support. Priority access is granted to teams with connected tool stacks (Slack, Google Workspace, GitHub, Jira). Submit your application and you will receive a personalised onboarding invitation.',
                      },
                    },
                    {
                      '@type': 'Question',
                      name: 'Which integrations are available from day one?',
                      acceptedAnswer: {
                        '@type': 'Answer',
                        text: 'Breno connects out of the box to Google Drive, Slack, GitHub, Jira, Confluence, Notion, and local developer environments via open Model Context Protocol (MCP) servers. Additional enterprise connectors including Salesforce, HubSpot, Linear, Figma, and more are on the roadmap for General Availability.',
                      },
                    },
                    {
                      '@type': 'Question',
                      name: 'Is my company data used to train AI models?',
                      acceptedAnswer: {
                        '@type': 'Answer',
                        text: 'Never. Breno enforces strict zero-data-retention agreements with all LLM providers. Your company context is indexed in private, isolated vector stores with per-workspace tenancy and granular permission boundaries that mirror your existing access controls.',
                      },
                    },
                    {
                      '@type': 'Question',
                      name: 'What does "Action with Approval" mean?',
                      acceptedAnswer: {
                        '@type': 'Answer',
                        text: 'Breno does not execute side effects silently. Whenever an agent drafts an email, updates a Jira ticket, creates a pull request, or triggers any workflow, it surfaces a transparent diff and requires one-click human authorisation before executing. You stay in control at every step.',
                      },
                    },
                    {
                      '@type': 'Question',
                      name: 'What are the benefits for early cohort members?',
                      acceptedAnswer: {
                        '@type': 'Answer',
                        text: 'Founding cohort members receive complimentary access throughout the private alpha, a dedicated Slack channel with our core engineering team, priority influence over the product roadmap, and grandfathered pricing locked in at founder rates upon general availability.',
                      },
                    },
                  ],
                },
              ],
            }),
          }}
        />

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


