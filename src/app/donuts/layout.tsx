import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fresh Donuts Menu | Donut City Santa Ana",
  description:
    "Explore 30+ freshly made donut varieties at Donut City. From Classic Glazed to Chocolate Lover's Dream — crafted fresh daily in Santa Ana, CA.",
  keywords: ["donuts", "fresh donuts", "Santa Ana donuts", "glazed donuts", "bakery"],
};

export default function DonutsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
