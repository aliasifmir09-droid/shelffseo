import { redirect } from "next/navigation";

/** Trial workspace entry now lands on the execution Overview. */
export default function ProjectsPage() {
  redirect("/overview");
}
