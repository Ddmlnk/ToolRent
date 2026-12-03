import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/NavBar";
import Background from "@/components/layout/Background";
import TabBar from "@/components/layout/TabBar";
import Footer from "@/components/layout/Footer";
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
  title: "ToolRent — прокат інструментів",
  description:
    "Бронюй перфоратори, газонокосарки та бетонозмішувачі на потрібні дати. Вартість зі знижкою й заставу рахуємо одразу, забираєш у найближчому пункті.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable}  h-full antialiased`}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-bg px-4 md:px-8 pb-28 md:pb-0`}
      >
        <Background />
        <Suspense fallback={null}>
          <Navbar />
        </Suspense>
        {children}
        <Footer />
        <Suspense fallback={null}>
          <TabBar />
        </Suspense>
      </body>
    </html>
  );
}
