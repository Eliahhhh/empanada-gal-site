import type { Metadata } from "next";
import { Fraunces, Work_Sans, IBM_Plex_Mono, Fredoka } from "next/font/google";
import ChatWidget from "@/app/components/ChatWidget";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: "variable",
  axes: ["SOFT", "WONK"],
});

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["500", "600"],
});

export const metadata: Metadata = {
  title: "Empanada Gal | Guatemalan Empanadas & Tamales in New Westminster, BC",
  description:
    "Handmade Guatemalan empanadas, tamales, and signature sauces — made in small batches in New Westminster, BC and sold across Metro Vancouver's farmers markets. Catering available.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${workSans.variable} ${ibmPlexMono.variable} ${fredoka.variable} antialiased`}
    >
      <body className="paper-texture bg-paper text-ink font-sans">
        {children}
        <ChatWidget />
      </body>
    </html>
  );
}
