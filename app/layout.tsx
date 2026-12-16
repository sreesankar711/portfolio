import type { Metadata } from "next";

import {
  Manrope,
  Inter,
  Space_Grotesk,
  JetBrains_Mono,
  Instrument_Serif,
} from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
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

const title = "Sree Sankar S — Full-Stack Java Developer";
const description = "Explore Sree Sankar S’s work with Java, Spring Boot, Apache Camel, API gateways, enterprise integrations, and machine learning.";
const site = process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined);
const images = [{ url: "/social-preview", width: 1200, height: 630, alt: title }];

export const metadata: Metadata = {
  metadataBase: new URL(site || "http://localhost:3000"),
  title,
  description,
  alternates: site ? { canonical: "/" } : undefined,
  openGraph: { type: "website", title, description, images, url: site },
  twitter: { card: "summary_large_image", title, description, images },
  icons: {
    icon: { url: "/code.svg", type: "image/svg+xml", sizes: "any" },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${heading.variable} ${mono.variable} ${serif.variable}`}
    >
      <body className={`${font.className} antialiased`}>
        {/* Apply the theme as the HTML is parsed, before the app bundle loads. */}
        <div hidden dangerouslySetInnerHTML={{ __html: `<script>
          (() => {
            let theme;
            try { theme = localStorage.getItem("theme"); } catch {}
            const dark = theme === "dark" ||
              (theme !== "light" && matchMedia("(prefers-color-scheme: dark)").matches);
            document.documentElement.classList.toggle("dark", dark);
          })();
        </script>` }} />
        {children}
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
