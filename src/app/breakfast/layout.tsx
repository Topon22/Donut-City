import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Breakfast Menu | Donut City Santa Ana",
  description:
    "Start your morning right with breakfast sandwiches, bagels, hash browns & combo deals at Donut City, Santa Ana.",
};

export default function BreakfastLayout({ children }: { children: React.ReactNode }) {
  return children;
}
