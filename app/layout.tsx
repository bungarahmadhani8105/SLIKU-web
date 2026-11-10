import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SLIKU - Sistem Informasi Kesehatan Usaha Mikro | Paspor SLIKU",
  description:
    "Kenali kesehatan usahamu lewat Paspor SLIKU. Catat uang masuk & keluar dengan mudah, rapi, dan terpercaya untuk kesiapan perbankan UMKM. Gratis dan bukan layanan pinjol.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#071E2B] text-white selection:bg-[#B4BD62] selection:text-[#0D3245]">
        {children}
      </body>
    </html>
  );
}
