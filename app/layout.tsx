import type { Metadata } from "next";
import Script from "next/script";  // ✅ Import
import "./globals.css";

export const metadata: Metadata = {
  title: "FreeUp AI – Free AI Workflows for Real Problems",
  description: "Ready-made AI workflows with copy-paste prompts. No coding, no APIs, no signup required.",
  keywords: ["free AI workflows", "ChatGPT prompts", "AI productivity", "free prompts"],
  authors: [{ name: "FreeUp AI" }],
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* ✅ Direct Social Bar Script */}
        <Script 
          id="adsterra-socialbar" 
          src="https://pl29284207.profitablecpmratenetwork.com/44/92/f1/4492f1234aca602f883a7c35a8aaf022.js"
          strategy="afterInteractive"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
