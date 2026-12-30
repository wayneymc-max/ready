import { Geist } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://fodmapguide.com"),
  title: {
    default: "FODMAP Food Guide",
    template: "%s | FODMAP Food Guide",
  },
  description:
    "Explore FODMAP foods, serving sizes, food categories, and helpful information about low, medium, and high FODMAP foods.",
  applicationName: "FODMAP Food Guide",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "low FODMAP foods",
    "FODMAP food guide",
    "FODMAP serving sizes",
    "high FODMAP foods",
    "FODMAP food list",
    "IBS diet",
    "IBS symptoms",
  ],
  openGraph: {
    title: "FODMAP Food Guide",
    description:
      "A low FODMAP diet, Explore FODMAP foods, serving sizes, and food information.",
    type: "website",
    url: "https://fodmapguide.com/",
    siteName: "FODMAP Food Guide",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={geistSans.className}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
