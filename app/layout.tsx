import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tangent ID Monitor",
  description: "Live BIM workforce activity dashboard"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
