import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FreeUp AI – Free AI Workflows for Real Problems",
  description: "Ready-made AI workflows with copy-paste prompts. No coding, no APIs, no signup required.",
  keywords: ["free AI workflows", "ChatGPT prompts", "AI productivity", "free prompts"],
  authors: [{ name: "FreeUp AI" }],
  robots: "index, follow",
  // ✅ Ye line hata do taake Next.js automatic detection use kare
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