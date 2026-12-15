import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SellFlow — Your business, moving forward",
  description: "The simpler way to launch and grow your online store.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
