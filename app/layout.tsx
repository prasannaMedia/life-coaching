import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: 'swap',
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Life Coach - Transform Your Life with Professional Coaching",
  description: "Empowering individuals to unlock their full potential and live their best lives through personalized coaching. Specializing in career, relationships, and personal development.",
  keywords: "life coach, personal development, career coaching, relationship coaching, transformation, mindset, wellness, empowerment",
  authors: [{ name: "Life Coach" }],
  openGraph: {
    title: "Life Coach - Transform Your Life",
    description: "Professional life coaching services to help you achieve your goals and live with purpose.",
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
        className={`${inter.variable} ${playfair.variable} antialiased font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
