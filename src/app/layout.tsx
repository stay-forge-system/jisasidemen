// app/layout.tsx
import type { Metadata } from "next";
import { firaSans, nunito } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "My App",
  description: "My Next.js App",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${firaSans.variable} ${nunito.variable}`}>
      <body>{children}</body>
    </html>
  );
}