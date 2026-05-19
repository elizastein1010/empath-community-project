import type { Metadata } from "next";
import { DM_Sans, Arima } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BrandLine from "@/components/BrandLine";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-primary",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const arima = Arima({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "EmPATH Community — Behavioral Health Emergency Professionals",
  description:
    "Join the EmPATH Community for behavioral health and emergency care professionals. Access CME/CE-accredited educational events, a national peer network, and exclusive discounts for EmPATH units, emergency departments, and crisis programs.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${dmSans.variable} ${arima.variable}`}>
      <body>
        <BrandLine fixed />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
