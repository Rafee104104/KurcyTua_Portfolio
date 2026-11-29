import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Providers } from "@/components/providers";
import { siteDescription, siteTitle, siteUrl } from "@/config/site";
import "./globals.css";

const heading = localFont({
  src: "./fonts/manrope.woff2",
  variable: "--font-heading",
  weight: "400 800",
  display: "swap",
});
const body = localFont({
  src: "./fonts/inter.woff2",
  variable: "--font-body",
  weight: "400 800",
  display: "swap",
});
const mono = localFont({
  src: "./fonts/ibm-plex-mono.woff2",
  variable: "--font-mono",
  weight: "500",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: siteUrl ?? new URL("http://localhost:3000"),
  title: { default: siteTitle, template: "%s | Kurcy Tua" },
  description: siteDescription,
  openGraph: {
    type: "website",
    siteName: "Kurcy Tua",
    title: siteTitle,
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${heading.variable} ${body.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
