import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trovexo | Software, AI and Digital Growth Agency",
  description:
    "Trovexo is an end-to-end software and digital agency. Websites, mobile apps, SaaS, ERP, AI automation and digital marketing.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
