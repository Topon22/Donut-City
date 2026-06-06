import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fresh Pastries & Croissants | Donut City Santa Ana",
  description:
    "Buttery croissants, cinnamon rolls, muffins & more. All baked fresh every morning at Donut City, Santa Ana.",
};

export default function PastriesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
