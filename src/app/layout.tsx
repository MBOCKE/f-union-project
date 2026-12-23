import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/core/components/Navbar";
import { Footer } from "@/core/components/Footer";
import { GoogleAnalytics } from "@next/third-parties/google";
import { PageViewTracker } from "@/core/components/PageViewTracker";
import { Suspense } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "F-UNION Africa Summit 2027",
    template: "%s | F-UNION Africa Summit 2027",
  },
  description:
    "F-UNION, plateforme panafricaine dédiée au leadership et aux femmes qui bâtissent l’Afrique de demain.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Suspense fallback={null}>
          <PageViewTracker />
        </Suspense>
        <Navbar />
        {children}
        <Footer />
        {process.env.NODE_ENV === 'production' && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID!} />
        )}
      </body>
    </html>
  );
}

