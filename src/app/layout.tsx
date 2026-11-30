// src/app/layout.tsx
import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Jebri Safaris — Wildlife Safaris & Cultural Journeys in Tanzania & Kenya",
  description:
    "Locally-rooted, internationally-trusted East African safaris, wildlife expeditions, and conservation-led experiences across Tanzania and Kenya.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${inter.variable} ${jetbrains.variable} scroll-smooth`}
    >
      <body className="overflow-x-hidden bg-[#F5F5F3] font-sans text-[#18181A] antialiased selection:bg-[#EEFA6E] selection:text-[#18181A]">
        {children}
        <WhatsAppFloat />
      </body>
    </html>
  );
}