import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Terms & Conditions | Real Ethio",
  description: "The terms that apply to your use of the Real Ethio website and real estate advisory services.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="wp-singular page-template-default page page-id-53 wp-theme-lavida">{children}</body>
    </html>
  );
}
