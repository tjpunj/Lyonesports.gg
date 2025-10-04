
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lyon Tourneys",
  description: "Esports tournaments by Lyon Gaming",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
