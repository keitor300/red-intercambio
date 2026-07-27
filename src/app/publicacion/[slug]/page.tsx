import { notFound } from "next/navigation";
import { MessageSquare, ShoppingBag } from "lucide-react";
import { purchaseAction, reportAction } from "@/app/actions";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Button } from "@/components/ui/button";
import { Badge, Card, Section } from "@/components/ui/card";
import { CreditNotice } from "@/components/ui/notice";
import { DataList, StatusItem } from "@/components/ui/product";
import { getListingBySlug } from "@/lib/data";
import { formatCI } from "@/lib/utils";

export default async function ListingDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const listing = await getListingBySlug(slug);
  if (!listing) notFound();

  return (
    <>
      <SiteHeader />
      <main>
        <Section className="grid gap-8 lg:grid-cols-[1fr_420px]">
          <div>
            <div className="aspect-[16/10] rounded-[2rem] border border-[#e7ecfa] bg-[linear-gradient(135deg,#eaf1ff,#ffffff)] p-6 shadow-[0_18px_55px_rgba(34,50,100,0.08)]">
              <div className="flex h-full items-end rounded-[1.5rem] bg-white/70 p-6">
                <div>
                  <Badge>{listing.category_name}</Badge>
                  <p className="mt-3 text-2xl font-bold text-navy">{listing.title}</p>
                </div>
              </div>
            </div>
            <div className="mt-8">
              <Badge>{listing.category_name}</Badge>
              <h1 className="mt-4 text-4xl font-bold text-navy">{listing.title}</h1>
              <p className="mt-4 text-lg leading-8 text-muted">{listing.description}</p>
              <Card className="mt-6 p-5">
                <h2 className="text-xl font-bold text-navy">Por que intercambiar aca</h2>
                <ul className="mt-4 grid gap-2">
                  <StatusItem>Operacion registrada con trazabilidad de creditos.</StatusItem>
                  <StatusItem>Vendedor con reputacion visible dentro de la comunidad.</StatusItem>
                  <StatusItem>Canales de reclamo y moderacion disponibles.</StatusItem>
                </ul>
              </Card>
            </div>
          </div>
          <aside className="space-y-4">
            <Card className="p-5">
              <p className="text-sm text-muted">Precio</p>
              <p className="text-4xl font-bold text-primary">{formatCI(listing.price_ci)}</p>
              <p className="mt-4 text-sm text-muted">Vendedor: {listing.seller_name} - Reputacion {listing.seller_rating}</p>
              <p className="mt-1 text-sm text-muted">{listing.city}, {listing.province} - {listing.modality}</p>
              <form action={purchaseAction} className="mt-5 grid gap-3">
                <input type="hidden" name="listingId" value={listing.id} />
                <input type="hidden" name="idempotencyKey" value={crypto.randomUUID()} />
                <label className="grid gap-1 text-sm font-medium">Cantidad<input name="quantity" type="number" min="1" defaultValue="1" className="rounded-md border px-3 py-2" /></label>
                <Button><ShoppingBag className="h-4 w-4" /> Comprar</Button>
              </form>
              <Button variant="secondary" className="mt-3 w-full"><MessageSquare className="h-4 w-4" /> Consultar</Button>
            </Card>
            <CreditNotice />
            <form action={reportAction} className="rounded-lg border bg-white p-4">
              <input type="hidden" name="entityType" value="listing" />
              <input type="hidden" name="entityId" value={listing.id} />
              <input type="hidden" name="reason" value="revision de publicacion" />
              <label className="grid gap-1 text-sm font-medium">Denunciar publicacion<textarea name="description" minLength={10} rows={3} className="rounded-md border px-3 py-2" /></label>
              <Button variant="ghost" className="mt-3">Enviar denuncia</Button>
            </form>
            <DataList title="Datos de confianza" items={[
              { title: "Stock disponible", meta: `${listing.stock} unidades`, value: String(listing.stock) },
              { title: "Modalidad", meta: listing.modality, value: "Activa" },
              { title: "Ubicacion", meta: `${listing.city}, ${listing.province}`, value: "Local" },
            ]} />
          </aside>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
