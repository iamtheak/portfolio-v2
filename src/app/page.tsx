import { Hero } from "../components/Hero";
import { pageMetadata } from "../lib/seo";

export const metadata = pageMetadata(
  "/",
  "Adarsha Karki | Full Stack Developer",
  "Explore Adarsha Karki’s full stack development projects and tech stack, including React, Next.js, Python, and PostgreSQL, in an interactive 8-bit portfolio.",
);

export default function Home() {
  return <Hero />;
}
