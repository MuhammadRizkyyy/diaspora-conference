import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import PageLoader from "@/components/PageLoader";
import WelcomeModal from "@/components/WelcomeModal";
import { EVENT_DATE_LABEL, EVENT_NAME, EVENT_YEAR } from "@/lib/event";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: `IDN Diaspora Business Summit ${EVENT_YEAR}`,
  description: `${EVENT_NAME} — ${EVENT_DATE_LABEL}, The Ritz-Carlton Jakarta, Pacific Place. Organized by IDN-Preneur Global Network together with IDN Global.`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} data-scroll-behavior="smooth">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
      </head>
      <body className="font-sans text-gray-700 bg-white antialiased">
        <PageLoader />
        <WelcomeModal />
        {children}
      </body>
    </html>
  );
}
