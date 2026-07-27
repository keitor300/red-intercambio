import { createListingAction } from "@/app/actions";
import { ListingForm } from "@/components/forms/marketplace-forms";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Badge, Card } from "@/components/ui/card";
import { StatusItem } from "@/components/ui/product";
import { getCategories } from "@/lib/data";

export const metadata = { title: "Nueva publicacion" };
export default async function Page() {
  const categories = await getCategories();
  return (
    <AppShell title="Nueva publicacion">
      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <ListingForm categories={categories} action={createListingAction} />
        <aside className="space-y-5">
          <Card className="p-5">
            <Badge>Vista previa</Badge>
            <div className="mt-4 overflow-hidden rounded-3xl border border-[#e7ecfa]">
              <div className="aspect-[4/3] bg-[linear-gradient(135deg,#eaf1ff,#ffffff)] p-4">
                <div className="flex h-full items-end rounded-2xl bg-white/70 p-4">
                  <p className="font-bold text-navy">Tu publicacion</p>
                </div>
              </div>
              <div className="p-4">
                <p className="font-bold text-navy">Producto o servicio</p>
                <p className="mt-2 text-sm text-muted">Precio, ubicacion, categoria y reputacion apareceran aca.</p>
                <Button className="mt-4 w-full">Continuar</Button>
              </div>
            </div>
          </Card>
          <Card className="p-5">
            <h2 className="font-bold text-navy">Checklist antes de enviar</h2>
            <ul className="mt-4 grid gap-2">
              <StatusItem>Descripcion clara y honesta.</StatusItem>
              <StatusItem>Precio expresado solo en CI.</StatusItem>
              <StatusItem>Modalidad y ubicacion general completas.</StatusItem>
            </ul>
          </Card>
        </aside>
      </div>
    </AppShell>
  );
}
