import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/footer/Footer";
import FloatingActions from "@/components/layout/FloatingActions";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AcuClinic | Premium Acupuncture & Holistic Wellness",
  description: "Experience effective, natural pain relief and holistic wellness through traditional acupuncture techniques. Book your appointment today.",
  keywords: "acupuncture, holistic wellness, natural pain relief, back pain, migraines, wellness clinic",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <Header />
        <div className="flex-grow">{children}</div>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
