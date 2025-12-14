import "./globals.css";
import type { Metadata } from "next";
import RootLayoutClient from "@/components/layout/RootLayoutClient";

export const metadata: Metadata = {
  title: "Gestionale Magazzino – Copisteria",
  description:
    "MVP Next.js mobile-first per gestione magazzino e sync WooCommerce",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="it" suppressHydrationWarning>
      <body className="min-h-dvh bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <RootLayoutClient>{children}</RootLayoutClient>
      </body>
    </html>
  );
}
