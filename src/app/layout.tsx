import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AuraCare Clinic | Painless Dental & Skin Care with Transparent Pricing",
  description:
    "Consult certified dental and dermatology specialists at AuraCare Clinic with US-FDA approved technology. Zero waiting time with instant WhatsApp booking.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0D9488",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakarta.variable}>
      <body className="min-h-screen bg-white text-[#0F172A] antialiased selection:bg-teal-100 selection:text-[#0F172A]">
        {children}
      </body>
    </html>
  );
}
