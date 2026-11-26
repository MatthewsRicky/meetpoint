import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { siteConfig } from "@/lib/site-config";
import { MenuProvider } from "@/components/menu/MenuProvider";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import WhatsAppFloat from "@/components/shared/WhatsAppFloat";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Meetpoint Restaurant | Turkish & Mediterranean Dining in Diani",
    template: "%s | Meetpoint Restaurant",
  },
  description: siteConfig.description,
  openGraph: {
    title: "Meetpoint Restaurant | Diani Beach",
    description: siteConfig.description,
    type: "website",
    locale: "en_KE",
    siteName: siteConfig.name,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <MenuProvider>
          <SiteHeader />
          {children}
          <WhatsAppFloat />
          <SiteFooter />
          </MenuProvider>
      </body>
    </html>
  );
}
