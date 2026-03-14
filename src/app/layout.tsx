import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Iman Nilforoush | Software Engineer & AI/ML",
  description:
    "Computer Science student at the University of Washington. Software engineering, AI/ML systems, distributed systems, and full-stack development. Open to opportunities at top tech companies.",
  keywords: [
    "Iman Nilforoush",
    "Software Engineer",
    "AI/ML",
    "University of Washington",
    "Full-Stack",
    "Distributed Systems",
  ],
  authors: [{ name: "Iman Nilforoush" }],
  openGraph: {
    title: "Iman Nilforoush | Software Engineer & AI/ML",
    description:
      "UW Computer Science. Software engineering, AI/ML, distributed systems, full-stack. Building systems that scale.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[var(--background)] text-[var(--foreground)]`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
