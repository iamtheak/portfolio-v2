import { Contact } from "../../components/Contact";
import { pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata(
  "/contact",
  "Contact | Adarsha Karki",
  "Get in touch with Adarsha Karki about full stack development projects, collaborations, and job opportunities.",
);

export default function ContactPage() {
  return <Contact />;
}
