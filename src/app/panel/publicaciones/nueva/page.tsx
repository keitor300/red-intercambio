import { createListingAction } from "@/app/actions";
import { ListingForm } from "@/components/forms/marketplace-forms";
import { AppShell } from "@/components/layout/app-shell";
import { getCategories } from "@/lib/data";

export const metadata = { title: "Nueva publicacion" };
export default async function Page() {
  const categories = await getCategories();
  return <AppShell title="Nueva publicacion"><ListingForm categories={categories} action={createListingAction} /></AppShell>;
}
