import { Projects } from "../../components/Projects";
import { pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata(
  "/projects",
  "Software Projects | Adarsha Karki",
  "Explore Adarsha Karki’s software projects, including his F1 Circuits site, ReportCard, Certify, and a custom Keycloak interface.",
);

export default function ProjectsPage() {
  return <Projects />;
}
