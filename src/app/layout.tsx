import type { Metadata } from "next";
import { Montserrat, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  weight: ["300", "400", "500"],
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AuraStone | Premium Hand-Carved Thermal Massage Stones",
  description: "Experience profound physical release and grounding relaxation. Hand-selected natural basalt massage stones for your premium at-home wellness ritual.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${montserrat.variable} ${cormorant.variable}`}>
      <body className="antialiased min-h-screen bg-[#FDFBF7] text-[#2C2A29] scroll-smooth selection:bg-[#F4EFEB] selection:text-[#2C2A29]">
        {children}
      </body>
    </html>
  );
}
