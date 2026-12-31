import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Real Ethio | Luxury Real Estate & Property Management in Addis Ababa",
  description:
    "Real Ethio connects diplomats, expats, diaspora, and local clients with verified residences, commercial spaces, and full-service property management in Addis Ababa, Ethiopia.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="home wp-singular page-template-default page page-id-8 wp-theme-lavida">{children}</body>
    </html>
  );
}
