import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const sans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Andrea Smith — Fine Art Portfolio",
  description:
    "Original pastel landscapes and available works by Andrea Smith. Explore the collection and inquire about purchasing originals or prints.",
  keywords: [
    "Andrea Smith",
    "pastel landscapes",
    "fine art portfolio",
    "original paintings",
    "art prints",
    "contemporary landscapes",
  ],
  openGraph: {
    title: "Andrea Smith — Fine Art Portfolio",
    description:
      "Original pastel landscapes and available works by Andrea Smith.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Andrea Smith — Fine Art Portfolio",
    description:
      "Original pastel landscapes and available works by Andrea Smith.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-bg-primary">
      <body
        className={`${serif.variable} ${sans.variable} font-sans text-text-primary antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
