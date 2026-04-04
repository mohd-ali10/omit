import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// We use Inter for a clean, modern, enterprise SaaS look
const inter = Inter({ subsets: ["latin"] });

// This is the SEO data that shows up in browser tabs and search engines
export const metadata: Metadata = {
  title: "Omit | Free Client-Side PII Scrubber",
  description: "Securely mask sensitive data before sending it to ChatGPT or Claude. 100% offline, privacy-first.",
};

// src/app/layout.tsx
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased bg-slate-50 text-slate-900`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
