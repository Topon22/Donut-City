import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book a Table | Donut City Santa Ana",
  description:
    "Reserve your table at Donut City. Book online for dine-in, catering, or special events in Santa Ana, CA.",
};

export default function BookingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
