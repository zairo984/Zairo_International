import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { HeroThemeProvider } from "@/components/hero-theme-provider";

import { Suspense } from "react";
import ZairoLoader from "@/components/loader";

// Local file — avoids Turbopack next/font/google flake on extensionless gstatic URLs.
const manrope = localFont({
  src: "../fonts/Manrope-Variable.ttf",
  variable: "--font-manrope",
  weight: "400 700",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Zairo International | Building Brands and Ventures",
  description:
    "Zairo International is a modern company that builds and operates brands across technology, marketing, commerce, and selective property ventures including Vacation Saga, Housing Saga, Tech Tunes, and Silken Knot.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${manrope.variable} antialiased`}>
        <Script
          id="zairo-theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("zairo-hero-theme");var d=t!=="light";var r=document.documentElement;r.classList.remove("dark");r.classList.toggle("zairo-theme-dark",d);r.classList.toggle("zairo-theme-light",!d);r.dataset.zairoTheme=d?"dark":"light";}catch(e){}})();`,
          }}
        />
        <HeroThemeProvider>
          <Header />
          <Suspense fallback={null}>
            <ZairoLoader />
          </Suspense>
          {children}
          <Footer />
        </HeroThemeProvider>
      </body>
    </html>
  );
}
