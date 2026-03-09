import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fuji — The Curious Cat",
  description: "Meet Fuji, the curious and playful cat.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${plusJakarta.variable} antialiased min-h-screen flex flex-col`}
        style={{ fontFamily: "var(--font-inter), sans-serif" }}
      >
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
