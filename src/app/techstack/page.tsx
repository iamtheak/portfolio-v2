import { TechBattle } from "../../components/TechBattle";
import { pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata(
  "/techstack",
  "Full Stack Technologies | Adarsha Karki",
  "Explore the technologies Adarsha Karki works with, including React, Next.js, Python, and PostgreSQL, through an interactive boss battle.",
);

export default function TechStackPage() {
  return <TechBattle />;
}
