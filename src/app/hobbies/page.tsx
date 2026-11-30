import { Hobbies } from "../../components/Hobbies";
import { pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata(
  "/hobbies",
  "Hobbies | Adarsha Karki",
  "Get to know Adarsha Karki outside of software development through his interests in gaming, music, and weightlifting.",
);

export default function HobbiesPage() {
  return <Hobbies />;
}
