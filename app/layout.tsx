import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rohan Christopher Calape | Computer Science & Full Stack Developer",
  description: "Software engineering portfolio for Rohan Christopher Calape showcasing web applications, React, Next.js, TypeScript, and Computer Science projects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#EBE9DC] text-[#141412] selection:bg-[#D32F2F] selection:text-white">
        {children}
      </body>
    </html>
  );
}
