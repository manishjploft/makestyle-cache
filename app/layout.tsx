import type { Metadata } from "next";
import { Jost, Merriweather, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/shared/Navbar";
import TopBanner from "@/components/frontpage/TopBanner";
import Footer from "@/components/shared/Footer";
import NavbarCategories from "@/components/shared/NavbarCategories";
import SessionProvider from "@/components/providers/SessionProvider";
import CartIndicator from "@/features/cart/components/CartIndicator";
import { Toaster } from "react-hot-toast";
import { Suspense } from "react";
import GoogleAnalytics from "./GoogleAnalytics";

const jost = Jost({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jost",
});
const merriweather = Merriweather({
  weight: ["300", "400", "700", "900"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-merriweather",
});
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});
export const metadata: Metadata = {
  //title: "Salongpartner - Profesjonelle salongprodukter på nett",
  title: "Makestyle - Profesjonell Sminke, Hår og Hudpleie på nett",
  description:
    "Oppdag et bredt utvalg av profesjonell sminke, hår og hudpleieprodukter fra kjente merker. Handle nå på Makestyle.no og få gratis frakt over 500 kr!",
  keywords: [
    "makestyle",
    "makestyle.no",
    "Sminke",
    "Hudpleie",
    "Hårpleie",
    "kvalitetsprodukter",
    "hårstyling",
    "frisørprodukter",
    "hårpleie",
    "Sminkeprodukter",
    "profesjonell hårpleie",
    "sminke på nett",
    "rask levering",
    "Evagarden",
    "Intensive",
    "DIBI Milano",
    "Lash Bomb",
    "Idema",
    "Fab Brows",
    "Premax",
    "Solutions",
  ],
  openGraph: {
    title: "Makestyle – Profesjonell Sminke, Hår og Hudpleie på nett",
    description:
      "Oppdag et bredt utvalg av profesjonell sminke, hår og hudpleieprodukter fra kjente merker. Handle nå på Makestyle.no og få gratis frakt over 500 kr!",
    url: "https://www.makestyle.no",
    siteName: "Makestyle",
    images: [
      {
        url: "https://makestyle.beta.shoppin.no/makestyle-forside.jpg",
        width: 1200,
        height: 630,
        alt: "Makestyle - Profesjonell Sminke, Hår og Hudpleie på nett",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Makestyle - Profesjonell Sminke, Hår og Hudpleie på nett",
    description:
      "Oppdag et bredt utvalg av profesjonell sminke, hår og hudpleieprodukter fra kjente merker. Handle nå på Makestyle.no og få gratis frakt over 500 kr!",

    images: ["https://makestyle.beta.shoppin.no/makestyle-forside.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="no">
      <GoogleAnalytics />
      <body
        id="scrollbar"
        className={`${jost.variable} ${merriweather.variable} ${inter.variable}`}
      >
        <Toaster position="top-center" reverseOrder={false} />
        <TopBanner />
        <SessionProvider>
          <Navbar
            CartIndicator={
              <Suspense fallback={<>Laster...</>}>
                <CartIndicator />
              </Suspense>
            }
          />
          <NavbarCategories />
          {children}
          <Footer />
        </SessionProvider>
      </body>
    </html>
  );
}
