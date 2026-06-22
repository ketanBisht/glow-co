import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Glow & Co. — Luxury Salon & Spa, Juhu Mumbai",
    template: "%s | Glow & Co.",
  },
  description:
    "Mumbai's most-loved luxury salon & spa. Expert hair, skin, and wellness treatments in an intimate, boutique setting. Located in Juhu.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
