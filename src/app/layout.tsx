import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import { Suspense } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { NavigationProgress } from "@/components/layout/NavigationProgress";
import { PrefetchRoutes } from "@/components/layout/PrefetchRoutes";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
});

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
      "max-video-preview": -1,
      "max-image-preview": "none",
      "max-snippet": -1,
    },
  },
  title: {
    default: "SocialSect — Digital Growth Partner",
    template: "%s | SocialSect",
  },
  description:
    "SocialSect is a digital growth partner helping businesses build, grow, and scale through website development, web applications, mobile apps, SEO, and digital marketing.",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  keywords: [
    "digital growth partner",
    "website development",
    "web application development",
    "mobile app development",
    "SEO services",
    "digital marketing",
    "lead generation",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "SocialSect",
    title: "SocialSect — Digital Growth Partner",
    description:
      "We help businesses build, grow, and scale through strategic digital systems.",
    images: [{ url: "/logo.png", alt: "SocialSect" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${newsreader.variable}`} suppressHydrationWarning>
      <body className="min-h-screen flex flex-col" suppressHydrationWarning>
        <Suspense fallback={null}>
          <NavigationProgress />
        </Suspense>
        <PrefetchRoutes />
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
