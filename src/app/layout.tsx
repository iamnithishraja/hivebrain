import type { Metadata, Viewport } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hivebrain.ai"),
  title: {
    default: "HiveBrain — Automate Everything with Natural Language",
    template: "%s | HiveBrain",
  },
  description:
    "Connect your tools, create workflows, and get instant answers — all through simple conversations with AI. The intelligent workspace that understands your entire company.",
  keywords: [
    "AI automation",
    "workflow automation",
    "no-code automation",
    "AI workspace",
    "Slack integration",
    "Jira integration",
    "HubSpot integration",
    "AI assistant",
    "business automation",
    "enterprise AI",
    "n8n alternative",
    "Zapier alternative",
    "natural language automation",
  ],
  authors: [{ name: "HiveBrain" }],
  creator: "HiveBrain",
  publisher: "HiveBrain",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://hivebrain.ai",
    siteName: "HiveBrain",
    title: "HiveBrain — Automate Everything with Natural Language",
    description:
      "Connect your tools, create workflows, and get instant answers — all through simple conversations with AI.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "HiveBrain - Intelligent Workspace Automation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HiveBrain — Automate Everything with Natural Language",
    description:
      "Connect your tools, create workflows, and get instant answers — all through simple conversations with AI.",
    images: ["/og-image.png"],
    creator: "@hivebrain",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
};

export const viewport: Viewport = {
  themeColor: "#030712",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
