import { Jost, Merriweather, Inter } from "next/font/google";
import "@/app/globals.css";
import TopBanner from "@/components/frontpage/TopBanner";
import { Toaster } from "react-hot-toast";
import CheckoutNavbar from "@/components/CheckoutNavbar";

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

export default function CheckoutLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="no">
      <body
        id="scrollbar"
        className={`${jost.variable} ${merriweather.variable} ${inter.variable}`}
      >
        <Toaster position="top-center" reverseOrder={false} />
        <TopBanner />
        <CheckoutNavbar />
        {children}
      </body>
    </html>
  );
}
