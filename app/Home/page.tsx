import { redirect } from "next/navigation";

// Redirect /Home to the root home page
export default function HomePage() {
  redirect("/");
}
