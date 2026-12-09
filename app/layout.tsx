import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-logo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Batin Wellness Bali — Hypnotherapy, Yoga & Retreats",
  description:
    "Batin — Javanese Sanskrit for psyche, soul, inwardly. Hypnotherapy, yoga asana sessions, Ruang Cerita and retreats in Bali.",
};

export const viewport: Viewport = { themeColor: "#470e0b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={cormorant.variable}>
      <body>{children}</body>
    </html>
  );
}
