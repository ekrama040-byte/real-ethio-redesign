import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "About | Real Ethio",
  description:
    "Over 8 years serving diplomats, expats, diaspora, and local clients with verified real estate advisory and property management in Addis Ababa.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="wp-singular page-template-default page page-id-9 wp-theme-lavida">{children}</body>
    </html>
  );
}
