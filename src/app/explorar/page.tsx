import { ListingCard } from "@/components/listing-card";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Button } from "@/components/ui/button";
import { Card, Section, SectionHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/product";
import { getCategories, getListings } from "@/lib/data";

export const metadata = { title: "Explorar publicaciones" };

export default async function ExplorePage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const [categories, listings] = await Promise.all([getCategories(), getListings(params)]);
  return (
    <>
      <SiteHeader />
      <main>
        <Section>
          <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
            <SectionHeader title="Explorar publicaciones" description="Busca productos, servicios y oportunidades para intercambiar dentro de la comunidad." />
            <Card className="p-5">
              <p className="text-sm font-bold text-muted">Mercado activo</p>
              <p className="mt-2 text-3xl font-bold text-navy">{listings.length}</p>
              <p className="mt-1 text-sm text-muted">publicaciones disponibles</p>
            </Card>
          </div>
          <form className="mt-8 grid gap-3 rounded-3xl border border-[#e7ecfa] bg-white p-4 shadow-[0_18px_55px_rgba(34,50,100,0.08)] md:grid-cols-5">
            <input name="q" defaultValue={String(params.q ?? "")} className="rounded-2xl border border-[#dfe7fb] bg-[#fbfcff] px-4 py-3 md:col-span-2" placeholder="Buscar" />
            <select name="tipo" className="rounded-2xl border border-[#dfe7fb] bg-[#fbfcff] px-4 py-3"><option value="">Tipo</option><option value="product">Producto</option><option value="service">Servicio</option></select>
            <select name="categoria" className="rounded-2xl border border-[#dfe7fb] bg-[#fbfcff] px-4 py-3"><option value="">Categoria</option>{categories.map((c) => <option key={c.id} value={c.slug}>{c.name}</option>)}</select>
            <Button>Filtrar</Button>
          </form>
          {listings.length ? (
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {listings.map((listing) => <ListingCard key={listing.id} listing={listing} />)}
            </div>
          ) : (
            <div className="mt-8"><EmptyState title="No encontramos publicaciones" description="Proba cambiar los filtros o volver a explorar todas las categorias." /></div>
          )}
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
