import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DRAPE",
  description: "A fashion store built with Claude Code, from Figma to production.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
