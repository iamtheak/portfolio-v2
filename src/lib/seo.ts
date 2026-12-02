import type { Metadata } from "next";

export const siteUrl = new URL("https://www.adarshakarki709.com.np");

export const ogImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Adarsha Karki | Full Stack Developer",
};

export function pageMetadata(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: "Adarsha Karki", url: path, title, description, images: [ogImage] },
    twitter: { card: "summary_large_image", title, description, images: [ogImage] },
  };
}
