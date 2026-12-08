import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import favicon from "@/assets/logos/idn-preneur-favicon.png";
import { EVENT_DATE_LABEL, EVENT_NAME, EVENT_YEAR } from "@/lib/event";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  icons: { icon: { url: favicon.src, type: "image/png", sizes: "128x128" } },
  title: `IDN Diaspora Business Summit ${EVENT_YEAR}`,
  description: `${EVENT_NAME} — ${EVENT_DATE_LABEL}, The Ritz-Carlton Jakarta, Pacific Place. Organized by IDN-Preneur Global Network together with IDN Global.`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} data-scroll-behavior="smooth">
      <body className="font-sans text-gray-700 bg-white antialiased">
        {children}
      </body>
    </html>
  );
}
