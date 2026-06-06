import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Coffee & Beverages | Donut City Santa Ana",
  description:
    "Fresh-brewed coffee, café lattes, iced drinks & more. The perfect companion to your morning donut at Donut City, Santa Ana.",
};

export default function BeveragesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
