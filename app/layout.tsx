import type { Metadata } from "next";

import {
  Manrope,
  Inter,
  Space_Grotesk,
  JetBrains_Mono,
  Instrument_Serif,
} from "next/font/google";
import "./globals.css";

const font = Manrope({
  subsets: ["latin"],
});

const heading = Inter({
  subsets: ["latin"],
  variable: "--face-heading",
});

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--face-display",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--face-mono",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--face-serif",
});

export const metadata: Metadata = {
  title: "Sree",
  description: "Portfolio for Sree",
  icons: {
    icon: { url: "/code.svg", type: "image/svg+xml", sizes: "any" },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${heading.variable} ${mono.variable} ${serif.variable}`}
    >
      <body className={`${font.className} antialiased`}>{children}</body>
    </html>
  );
}
