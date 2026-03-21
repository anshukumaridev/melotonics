import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { RegisterSW } from "@/components/pwa/register-sw";
import { Toaster } from "@/components/ui/sonner";
import type { Viewport } from 'next'

export const viewport: Viewport = {
  themeColor: "#0f172a",
}
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://melotonics.com"),
  manifest: "/manifest.webmanifest",

  title: {
    default: "Melotonics – Buy Electronic Components Online",
    template: "%s | Melotonics Electronics Store",
  },

  description:
    "Melotonics is a modern digital platform to buy electronic components online including sensors, ICs, microcontrollers, resistors, capacitors, and development boards with secure ordering and real-time updates.",

  keywords: [
    "electronic components",
    "buy electronic parts",
    "melotonics electronics",
    "arduino components",
    "raspberry pi accessories",
    "microcontrollers online",
    "embedded electronics store",
    "sensors modules",
    "electronics marketplace",
    "DIY electronics parts",
  ],

  authors: [
    {
      name: "Anshu",
    },
  ],

  creator: "Melotonics",

  openGraph: {
    title: "Melotonics – Digital Electronic Components Platform",
    description:
      "Buy electronic components online including sensors, ICs, microcontrollers, and development boards with secure ordering and real-time updates.",
    url: "https://melotonics.com",
    siteName: "Melotonics",
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Melotonics – Electronic Components Store",
    description:
      "A digital platform to buy electronic components including sensors, ICs, and microcontrollers.",
  },

  robots: {
    index: true,
    follow: true,
  },

  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Store",
              name: "Melotonics",
              description:
                "Digital electronic components selling platform for sensors, ICs, microcontrollers, and embedded electronics parts.",
              url: "https://melotonics.vercel.app",
              category: "Electronics Store",
            }),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <RegisterSW />
        {children}
        <Toaster theme="dark" position="top-center" />
      </body>
    </html>
  );
}
