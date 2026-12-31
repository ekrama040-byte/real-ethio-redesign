import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Privacy Policy | Real Ethio",
  description: "How Real Ethio collects, uses, stores, and protects your personal information.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="wp-singular page-template-default page page-id-47 wp-theme-lavida">{children}</body>
    </html>
  );
}
