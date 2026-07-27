import { ListingCard } from "@/components/listing-card";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/card";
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
          <h1 className="text-4xl font-bold text-primary">Explorar publicaciones</h1>
          <form className="mt-6 grid gap-3 rounded-lg border bg-white p-4 md:grid-cols-5">
            <input name="q" defaultValue={String(params.q ?? "")} className="rounded-md border px-3 py-2 md:col-span-2" placeholder="Buscar" />
            <select name="tipo" className="rounded-md border px-3 py-2"><option value="">Tipo</option><option value="product">Producto</option><option value="service">Servicio</option></select>
            <select name="categoria" className="rounded-md border px-3 py-2"><option value="">Categoria</option>{categories.map((c) => <option key={c.id} value={c.slug}>{c.name}</option>)}</select>
            <Button>Filtrar</Button>
          </form>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {listings.map((listing) => <ListingCard key={listing.id} listing={listing} />)}
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
