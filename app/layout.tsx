import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import LocalSEOSchema from "@/components/LocalSEOSchema";
import GoogleAdsPageViewConversion from "@/components/GoogleAdsPageViewConversion";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: "Biosidal İlaçlama",
  description: "İzmir'de profesyonel böcek ve haşere ilaçlama hizmeti.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className={`${inter.variable} antialiased font-sans flex flex-col min-h-screen bg-background`}>
        <Navbar />
        <main className="flex-grow pt-[72px]">{children}</main>
        <Footer />
        <WhatsAppButton />
        <LocalSEOSchema />

        {/* Google tag (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-17944460289"
          strategy="afterInteractive"
        />
        <Script id="google-ads-gtag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'AW-17944460289');
          `}
        </Script>
        <GoogleAdsPageViewConversion />
      </body>
    </html>
  );
}

