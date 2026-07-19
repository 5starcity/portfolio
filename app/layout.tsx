import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jima — Software Builder & Engineer",
  description: "Software builder and engineer who understands systems, spots inefficiencies, and builds better digital products.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
