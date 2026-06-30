import type { Metadata } from "next";
import { DM_Sans, Pixelify_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const pixelify = Pixelify_Sans({
  variable: "--font-pixel",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shreya Rameshwar | Portfolio",
  description: "A cozy lo-fi portfolio for projects, experience, and coursework.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} ${pixelify.variable}`}>
        {children}
      </body>
    </html>
  );
}