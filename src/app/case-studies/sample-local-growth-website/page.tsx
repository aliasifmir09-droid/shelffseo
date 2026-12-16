import { redirect } from "next/navigation";

/** Legacy sample slug → live Petshiwu case study */
export default function LegacyFlagshipRedirect() {
  redirect("/case-studies/petshiwu-ecommerce");
}
