import { redirect } from "next/navigation";

// Redirect /server to home page since this was just a demo route
export default function ServerPage() {
  redirect("/");
}
