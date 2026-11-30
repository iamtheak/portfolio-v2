import type { Metadata } from "next";

export const siteUrl = new URL("https://www.adarshakarki709.com.np");

export function pageMetadata(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: "Adarsha Karki", url: path, title, description },
    twitter: { card: "summary", title, description },
  };
}
