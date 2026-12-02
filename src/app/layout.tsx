import type { Metadata } from "next";
import { Press_Start_2P, VT323 } from "next/font/google";
import "./globals.css";
import { SiteChrome } from "../components/SiteChrome";
import { LINKS } from "../data";
import { siteUrl } from "../lib/seo";

const pixel = Press_Start_2P({
  variable: "--font-pixel",
  subsets: ["latin"],
  weight: "400",
});

const vt = VT323({
  variable: "--font-vt",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  applicationName: "Adarsha Karki",
  authors: [{ name: "Adarsha Karki", url: siteUrl }],
  creator: "Adarsha Karki",
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/favicon/apple-touch-icon.png",
  },
  manifest: "/favicon/site.webmanifest",
};

const personId = new URL("#person", siteUrl).href;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": personId,
      name: "Adarsha Karki",
      url: siteUrl.href,
      jobTitle: "Full Stack Developer",
      knowsAbout: ["React", "Next.js", "Python", "PostgreSQL"],
      sameAs: [LINKS.github, LINKS.linkedin],
    },
    {
      "@type": "WebSite",
      "@id": new URL("#website", siteUrl).href,
      name: "Adarsha Karki",
      url: siteUrl.href,
      inLanguage: "en",
      publisher: { "@id": personId },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${pixel.variable} ${vt.variable} h-full`}>
      <body className="min-h-full bg-base text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
