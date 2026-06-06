import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Catering Services | Donut City Santa Ana",
  description:
    "Corporate catering, event packages & bulk donut orders from Donut City. Fresh, delicious, and delivered with love in Santa Ana, CA.",
};

export default function CateringLayout({ children }: { children: React.ReactNode }) {
  return children;
}
