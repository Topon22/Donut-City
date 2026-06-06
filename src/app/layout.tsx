import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Donut City — Where Every Morning Tastes Like Home",
  description:
    "Santa Ana's beloved neighborhood donut shop on N Tustin Ave. Freshly made donuts, pastries, coffee & breakfast — crafted with warmth, tradition, and freshness every single day.",
  keywords: [
    "Donut City",
    "Santa Ana",
    "donuts",
    "bakery",
    "coffee",
    "breakfast",
    "N Tustin Ave",
    "fresh donuts",
  ],
  authors: [{ name: "Donut City" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Donut City — Where Every Morning Tastes Like Home",
    description:
      "Santa Ana's beloved neighborhood donut shop — freshly made, always welcoming.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${inter.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
