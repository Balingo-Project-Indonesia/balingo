import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Balingo: Cara gratis, seru, dan mudah untuk belajar aksara Bali!",
  description:
    "Platform untuk belajar aksara Bali secara komprehensif dengan perpaduan budaya dan edukasi yang modern.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${inter.variable} h-full`}>
      <body className="min-h-full bg-white font-sans text-balingo-ink antialiased">
        {children}
      </body>
    </html>
  );
}
