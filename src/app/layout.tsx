import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import Script from "next/script";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CursorGlow from "@/components/CursorGlow";
import ScrollProgress from "@/components/ScrollProgress";
import SpotlightTracker from "@/components/SpotlightTracker";
import Preloader from "@/components/Preloader";
import { profile, siteConfig } from "@/lib/data";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#060609",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s — ${profile.name}`,
  },
  description: siteConfig.description,
  keywords: [
    ".NET Developer",
    "ASP.NET Core Developer",
    "Full Stack Developer",
    "C# Developer",
    "Entity Framework Core",
    "SQL Server Developer",
    "Next.js Developer",
    "React Developer",
    "E-commerce Developer",
    "Payment Gateway Integration",
    "Anil Kumar Dhakad",
  ],
  authors: [{ name: profile.name, url: siteConfig.url }],
  creator: profile.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: `${profile.name} — Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: siteConfig.url,
  email: profile.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Indore",
    addressRegion: "Madhya Pradesh",
    addressCountry: "IN",
  },
  sameAs: [profile.github, profile.linkedin],
  knowsAbout: [
    "C#",
    "ASP.NET Core",
    "Entity Framework Core",
    "SQL Server",
    "REST APIs",
    "Next.js",
    "React",
    "E-commerce Development",
    "Payment Gateway Integration",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      suppressHydrationWarning
      lang="en"
      className={`${geist.variable} ${instrumentSerif.variable} ${geistMono.variable} h-full scroll-pt-16 sm:scroll-pt-20`}
    >
      <body className="flex min-h-full flex-col bg-bg text-ink antialiased">
        {/* Flags JS support, and queues the intro loader once per session (skipped for reduced motion). */}
        <Script id="js-flag" strategy="beforeInteractive">
          {`(function(){var d=document.documentElement;d.classList.add('js');try{if(!sessionStorage.getItem('intro-seen')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('preloading')}}catch(e){}})()`}
        </Script>
        <Preloader />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-bg"
        >
          Skip to content
        </a>
        <ScrollProgress />
        <CursorGlow />
        <SpotlightTracker />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
