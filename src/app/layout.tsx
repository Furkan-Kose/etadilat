
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://etadilat.com.tr"),
  title: {
    template: "%s | Ev Tadilat",
    default: "Ev Tadilat"
  },
  description: "Su tesisatı, elektrik arızaları, banyo ve mutfak tadilatı, kombi montajı gibi tüm ev tadilat ve onarım hizmetlerini uzman ekibimizle sunuyoruz.",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  keywords: [
    'su tesisatı', 'banyo tadilatı', 'mutfak tadilatı', 'kombi montajı',
    'ev tadilatı', 'tesisat ustası', 'ev onarım hizmetleri', 'usta çağır',
    'acil su tesisatçısı', 'tadilat firması', 'usta hizmet'
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Ev Tadilat',
    description: 'Tüm ev tadilat ve tesisat hizmetleri tek adreste. Hemen uzman ekibimizle iletişime geçin!',
    url: 'https://etadilat.com.tr',
    siteName: 'etadilat',
    locale: 'tr_TR',
    type: 'website',
  },
  alternates: {
    canonical: 'https://etadilat.com.tr',
  },
  
};

export const viewport: Viewport = {
  themeColor: "#8b1c2f",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
