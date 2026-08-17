import type { Metadata } from "next";
import "./globals.css";
import "./review.css";

export const metadata: Metadata = {
  title: "REPLAY — Agent Reliability Engineer",
  description: "Evidence-gated memory for agents that should not repeat the same mistake twice.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
