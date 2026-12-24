import type { Metadata } from "next";
import CursorPup from "@/components/CursorPup";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rohan Christopher Calape — Full Stack Developer",
  description:
    "Minimalist software engineering portfolio for Rohan Christopher Calape showcasing full-stack web applications, React, Next.js, TypeScript, and Computer Science work.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark h-full ${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-full bg-[#0A0A0A] text-neutral-400 antialiased selection:bg-neutral-200 selection:text-neutral-950">
        {children}
        <CursorPup />
      </body>
    </html>
  );
}
