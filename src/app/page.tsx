import Link from "next/link";
import { ArrowRight, BadgeCheck, Handshake, Search, ShieldCheck, Store, WalletCards } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge, Card, Section } from "@/components/ui/card";
import { CreditNotice } from "@/components/ui/notice";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ListingCard } from "@/components/listing-card";
import { appConfig } from "@/lib/config";
import { getCategories, getListings } from "@/lib/data";

export default async function Home() {
  const [categories, listings] = await Promise.all([getCategories(), getListings()]);

  return (
    <>
      <SiteHeader />
      <main>
        <Section className="grid min-h-[calc(100vh-4rem)] items-center gap-10 pb-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <h1 className="max-w-3xl text-balance text-5xl font-bold leading-tight tracking-tight text-primary sm:text-6xl">
              {appConfig.tagline}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
              Una comunidad para publicar productos y servicios, conversar con otros vecinos y operar con creditos internos de uso exclusivo dentro de la plataforma.
            </p>
            <form action="/explorar" className="mt-8 flex max-w-2xl flex-col gap-3 rounded-lg border bg-white p-3 shadow-sm sm:flex-row">
              <label className="flex flex-1 items-center gap-2 rounded-md bg-[#f3f6f4] px-3 py-3">
                <Search className="h-5 w-5 text-muted" aria-hidden="true" />
                <span className="sr-only">Buscar publicaciones</span>
                <input name="q" className="w-full bg-transparent outline-none" placeholder="Buscar oficios, alimentos, clases o servicios" />
              </label>
              <Button>Explorar</Button>
            </form>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="lg"><Link href="/explorar">Explorar <ArrowRight className="h-4 w-4" /></Link></Button>
              <Button asChild variant="secondary" size="lg"><Link href="/registro">Crear cuenta</Link></Button>
            </div>
            <CreditNotice className="mt-8 max-w-2xl" />
          </div>
          <div className="grid gap-4">
            <Card className="p-5">
              <div className="flex items-center justify-between">
                <div><p className="text-sm text-muted">Saldo disponible</p><p className="text-4xl font-bold text-primary">2.450 CI</p></div>
                <WalletCards className="h-10 w-10 text-positive" />
              </div>
              <div className="mt-5 grid gap-3">
                {["Compra completada: pan integral", "Transferencia recibida: clase de apoyo", "Venta pendiente: revision electrica"].map((item) => (
                  <div key={item} className="flex items-center justify-between rounded-md bg-[#f3f6f4] p-3 text-sm"><span>{item}</span><Badge>ledger</Badge></div>
                ))}
              </div>
            </Card>
            <div className="grid gap-4 sm:grid-cols-2">
              <Card className="p-5"><Store className="h-6 w-6 text-primary" /><p className="mt-3 font-bold">Marketplace real</p><p className="mt-2 text-sm text-muted">Publicaciones con stock, estados, favoritos y denuncias.</p></Card>
              <Card className="p-5"><ShieldCheck className="h-6 w-6 text-primary" /><p className="mt-3 font-bold">Libro contable</p><p className="mt-2 text-sm text-muted">Movimientos inmutables, idempotencia y RLS.</p></Card>
            </div>
          </div>
        </Section>

        <Section className="pt-0">
          <div className="grid gap-4 md:grid-cols-4">
            {categories.map((category) => (
              <Link key={category.id} href={`/explorar?categoria=${category.slug}`} className="rounded-lg border bg-white p-5 hover:border-primary">
                <p className="font-bold text-primary">{category.name}</p>
                <p className="mt-2 text-sm text-muted">{category.description}</p>
              </Link>
            ))}
          </div>
        </Section>

        <Section>
          <div className="mb-6 flex items-end justify-between gap-4">
            <div><h2 className="text-3xl font-bold">Publicaciones recientes</h2><p className="mt-2 text-muted">Productos y servicios listos para intercambiar.</p></div>
            <Button asChild variant="secondary"><Link href="/explorar">Ver todas</Link></Button>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {listings.slice(0, 3).map((listing) => <ListingCard key={listing.id} listing={listing} />)}
          </div>
        </Section>

        <Section className="grid gap-5 md:grid-cols-3">
          {[
            { title: "Publica", text: "Carga lo que ofreces con precio en CI, modalidad y disponibilidad.", Icon: Store },
            { title: "Intercambia", text: "Compra, vende o transfiere creditos con comprobante y trazabilidad.", Icon: Handshake },
            { title: "Usa tus creditos", text: "El saldo se calcula desde el ledger, nunca desde un campo editable.", Icon: BadgeCheck },
          ].map(({ title, text, Icon }) => (
            <div key={title} className="rounded-lg border bg-white p-6">
              <Icon className="h-7 w-7 text-positive" />
              <h3 className="mt-4 text-xl font-bold">{title}</h3>
              <p className="mt-2 text-muted">{text}</p>
            </div>
          ))}
        </Section>

        <Section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg bg-primary p-8 text-white">
            <h2 className="text-3xl font-bold">Para emprendedores y comercios</h2>
            <p className="mt-4 leading-7 text-white/78">Suma nuevos clientes de cercania, publica servicios recurrentes y consulta operaciones desde un panel simple.</p>
          </div>
          <div className="rounded-lg border bg-white p-8">
            <h2 className="text-3xl font-bold">Seguridad y confianza</h2>
            <p className="mt-4 leading-7 text-muted">Roles protegidos, reclamos, auditoria administrativa, calificaciones y politicas de acceso en la base de datos.</p>
          </div>
        </Section>

        <Section>
          <div className="rounded-lg border bg-white p-8 text-center">
            <p className="text-sm font-semibold uppercase text-muted">Testimonios de demostracion</p>
            <p className="mx-auto mt-4 max-w-3xl text-2xl font-bold leading-snug">&quot;Pude ofrecer clases y usar los CI para resolver arreglos de mi local sin salir de la comunidad.&quot;</p>
            <Button asChild className="mt-6"><Link href="/registro">Crear cuenta</Link></Button>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
