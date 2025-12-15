import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Chain Up - トランプカードゲーム",
  description: "手札のカードを繋げて全52枚を出し切るカードゲーム。ノーマルモードとイージーモードで楽しめます。",
  openGraph: {
    title: "Chain Up - トランプカードゲーム",
    description: "手札のカードを繋げて全52枚を出し切るカードゲーム",
    type: "website",
    locale: "ja_JP",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chain Up - トランプカードゲーム",
    description: "手札のカードを繋げて全52枚を出し切るカードゲーム",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
