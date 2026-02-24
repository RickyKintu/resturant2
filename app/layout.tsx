import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "./Components/Navbar";
import { Footer } from "./Components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Soy Amazing – Asiatisk Fusion i Stockholm",
  description:
    "Upplev autentisk asiatisk fusion på Birger Jarlsgatan 3 i Stockholm. Boka bord online – två sittningar varje kväll kl 18:00 & 21:00.",
  keywords: ["restaurang", "asiatisk", "fusion", "Stockholm", "bokning"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sv">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen`}
        style={{ background: "var(--background)", color: "var(--foreground)" }}
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
