import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Brand — Building Digital Experiences That Drive Growth",
  description:
    "We help brands scale faster through design, development, and strategic execution.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
