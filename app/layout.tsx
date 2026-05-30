import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MaaCare AI - Postpartum Health Companion",
  description: "AI-powered postpartum health support for new mothers in Bangladesh",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-pink-50 min-h-screen">
        {children}
      </body>
    </html>
  );
}