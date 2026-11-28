
import { Geist } from "next/font/google";
import Script from "next/script";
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

  verification: {
    other: {
      "google-adsense-account": "ca-pub-9820571283008425",
    },
  },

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

        <Script
          id="adsense"
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9820571283008425"
          crossOrigin="anonymous"
          strategy="beforeInteractive"
        />
        <Script
          id="monetag-inpage-push"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(s) {
                s.dataset.zone = '12375561';
                s.src = 'https://nap5k.com/tag.min.js';
              })(
                document.documentElement.appendChild(
                  document.createElement('script')
                )
              );
            `,
          }}
        />
      </body>
    </html>
  );
}
