import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { LangProvider } from "@/lib/i18n";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://tech-migration.psyverse.fun"),
  title: "The Migration of Technological Centers · 技术中心的迁移",
  description:
    "A bilingual interactive archive of how the world's centers of knowledge, power, capital, and computation have moved across 5,000 years — Mesopotamia, Alexandria, Baghdad, Venice, Amsterdam, London, New York, Silicon Valley, Shenzhen, and what comes after.",
  keywords: [
    "history of technology",
    "civilization centers",
    "Silicon Valley",
    "Alexandria",
    "Baghdad",
    "Venice",
    "Amsterdam",
    "London",
    "Shenzhen",
    "TSMC",
    "compute empire",
    "civilization OS",
    "技术中心",
    "硅谷",
    "深圳",
    "文明操作系统",
    "civilization history",
    "trade routes",
    "innovation geography",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: {
    canonical: "/",
    languages: { en: "/", "zh-CN": "/", "x-default": "/" },
  },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "The Migration of Technological Centers · 技术中心的迁移" }],
    title: "The Migration of Technological Centers · 技术中心的迁移",
    description:
      "Five thousand years of civilization centers, mapped as one interactive bilingual atlas.",
    url: "https://tech-migration.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: "The Migration of Technological Centers",
    description:
      "Five thousand years of civilization centers, mapped as one interactive bilingual atlas.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#080a14" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght,SOFT@9..144,300..700,0..100&family=Manrope:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Noto+Sans+SC:wght@300;400;500;600;700&family=Noto+Serif+SC:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="relative min-h-screen overflow-x-hidden">
        <LangProvider>
          <div className="relative z-10 flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </LangProvider>
        <Script
          src="https://analytics-dashboard-two-blue.vercel.app/tracker.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
