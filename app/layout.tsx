import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import type { Metadata } from "next";
import { Inter, Lato, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";


const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
});

const lato = Lato({
  subsets: ["latin"],
  variable: "--font-lato",
  weight: ["300", "400", "700"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Hasindu | Fullstack Developer",
  description: "Hasindu — Fullstack Developer crafting scalable web apps, APIs and pixel-perfect interfaces.",
  icons: {
    icon: "/my_logo.png",
    shortcut: "/my_logo.png",
    apple: "/my_logo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${lato.variable} ${jetbrains.variable}`}>
      <body className="bg-[#08060F] text-white relative">
        {/* GLOBAL AMBIENT BACKDROP */}
        <div className="pointer-events-none fixed inset-0 -z-50 bg-grid" />
        <div className="pointer-events-none fixed inset-0 -z-50 scanline opacity-40" />

        <Navbar />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
