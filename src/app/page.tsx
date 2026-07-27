import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  BriefcaseBusiness,
  CircleEllipsis,
  GraduationCap,
  HandHeart,
  Handshake,
  HeartPulse,
  HomeIcon,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Store,
  Utensils,
  WalletCards,
} from "lucide-react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ListingCard } from "@/components/listing-card";
import { Button } from "@/components/ui/button";
import { Badge, Card, Section, SectionHeader, StatCard } from "@/components/ui/card";
import { CreditNotice } from "@/components/ui/notice";
import { ActivityChart, CategoryPill, DataList, StatusItem, TopCategories, WalletCard } from "@/components/ui/product";
import { appConfig } from "@/lib/config";
import { getListings } from "@/lib/data";

const homeCategories = [
  ["Servicios", BriefcaseBusiness],
  ["Hogar", HomeIcon],
  ["Educacion", GraduationCap],
  ["Salud", HeartPulse],
  ["Bienestar", HandHeart],
  ["Alimentos", Utensils],
  ["Mas", CircleEllipsis],
] as const;

const steps = [
  ["1", "Unite", "Crea tu cuenta gratis y entra a la comunidad."],
  ["2", "Publica o explora", "Subi lo que ofreces o encontra lo que necesitas."],
  ["3", "Intercambia creditos", "Usa CI de forma simple, trazable y segura."],
  ["4", "Gana y crece", "Construye reputacion y accede a nuevos beneficios."],
] as const;

const adminLists = [
  { title: "Reparacion de computadora", meta: "Orden aceptada", value: "450 CI" },
  { title: "Clase de yoga", meta: "Servicio reservado", value: "350 CI" },
  { title: "Pan artesanal", meta: "Entrega coordinada", value: "320 CI" },
];

export default async function Home() {
  const listings = await getListings();

  return (
    <>
      <SiteHeader />
      <main>
        <Section className="pt-8">
          <div className="grid gap-5 lg:grid-cols-[1.08fr_0.92fr]">
            <Card className="relative overflow-hidden p-8 sm:p-10">
              <div className="absolute right-8 top-10 hidden h-48 w-48 rounded-full bg-[#eef3ff] blur-2xl lg:block" />
              <div className="relative grid min-h-[460px] items-center gap-8 2xl:grid-cols-[1fr_320px]">
                <div>
                  <h1 className="max-w-full text-[2.45rem] font-bold leading-tight tracking-tight text-navy sm:text-6xl">
                    {appConfig.name}
                  </h1>
                  <p className="mt-5 max-w-xl text-lg leading-8 text-muted">
                    La plataforma comunitaria donde intercambias, ayudas y creces.
                  </p>
                  <ul className="mt-6 grid gap-2">
                    <StatusItem>Intercambia creditos de confianza.</StatusItem>
                    <StatusItem>Publica productos o servicios.</StatusItem>
                    <StatusItem>Conecta con personas de tu comunidad.</StatusItem>
                    <StatusItem>Gana creditos y obtene beneficios.</StatusItem>
                  </ul>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <Button asChild size="lg" className="w-full sm:w-auto">
                      <Link href="/registro">Comenzar ahora <ArrowRight className="h-4 w-4" /></Link>
                    </Button>
                    <Button asChild variant="secondary" size="lg" className="w-full sm:w-auto">
                      <Link href="/como-funciona">Como funciona</Link>
                    </Button>
                  </div>
                  <CreditNotice className="mt-7 max-w-xl" />
                </div>
                <div className="relative max-w-md 2xl:max-w-none">
                  <WalletCard />
                  <div className="mt-5 rounded-3xl bg-[#f6f8ff] p-5">
                    <div className="flex items-center gap-4">
                      <div className="grid h-16 w-16 place-items-center rounded-full bg-white text-primary shadow-sm">
                        <MessageCircle className="h-7 w-7" />
                      </div>
                      <div>
                        <p className="font-bold text-navy">Comunidad activa</p>
                        <p className="text-sm leading-6 text-muted">Ofertas locales, conversaciones y reputacion en un mismo lugar.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
            <Card className="flex flex-col justify-between overflow-hidden p-7">
              <div>
                <Badge>Vista de producto</Badge>
                <h2 className="mt-4 text-3xl font-bold text-navy">Un mercado local con experiencia de app moderna.</h2>
                <p className="mt-3 leading-7 text-muted">La interfaz combina publicaciones, creditos internos, mensajes y administracion con una lectura clara para usuarios y equipos.</p>
              </div>
              <div className="my-8 grid min-h-40 place-items-center rounded-3xl bg-[linear-gradient(135deg,#f2f6ff,#ffffff)]">
                <div className="grid h-24 w-24 place-items-center rounded-full bg-white text-primary shadow-[0_18px_40px_rgba(78,123,255,0.18)]">
                  <Handshake className="h-10 w-10" />
                </div>
              </div>
              <div className="mt-8 grid gap-3">
                {["Saldo calculado desde ledger", "Operaciones con trazabilidad", "Roles y reclamos integrados"].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl bg-[#f7f9ff] p-4 text-sm font-bold text-navy">
                    <BadgeCheck className="h-5 w-5 text-primary" />
                    {item}
                  </div>
                ))}
              </div>
            </Card>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {homeCategories.map(([label, Icon], index) => (
              <CategoryPill key={label} label={label} icon={<Icon className="h-5 w-5" />} tone={index} />
            ))}
          </div>
        </Section>

        <Section>
          <Card className="p-6 sm:p-8">
            <SectionHeader
              eyebrow="Como funciona"
              title="Una economia colaborativa basada en confianza y comunidad."
              description="El flujo esta pensado para que cualquier persona pueda entrar, publicar, conversar e intercambiar creditos con reglas claras."
            />
            <div className="mt-8 grid gap-4 md:grid-cols-4">
              {steps.map(([number, title, text]) => (
                <div key={title} className="rounded-3xl border border-[#e7ecfa] bg-[#fbfcff] p-5">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-primary text-sm font-bold text-white">{number}</span>
                  <h3 className="mt-5 font-bold text-navy">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 grid gap-3 rounded-3xl bg-[#f6f8ff] p-4 sm:grid-cols-4">
              {["Seguro", "Transparente", "Sin dinero", "Para todos"].map((item) => (
                <div key={item} className="flex items-center justify-center gap-2 text-sm font-bold text-primary">
                  <ShieldCheck className="h-4 w-4" />
                  {item}
                </div>
              ))}
            </div>
          </Card>
        </Section>

        <Section>
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <Card className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <SectionHeader eyebrow="Publicar" title="Publica tu producto o servicio" description="Un flujo guiado para elegir tipo, cargar detalles y revisar la publicacion antes de enviarla." />
                <div className="hidden min-w-80 overflow-hidden rounded-full bg-[#f1f5ff] p-1 text-xs font-bold text-muted md:grid md:grid-cols-4">
                  {["Tipo", "Detalles", "Info", "Publicar"].map((label, index) => (
                    <span key={label} className={index === 0 ? "rounded-full bg-primary px-3 py-2 text-center text-white" : "px-3 py-2 text-center"}>{index + 1}. {label}</span>
                  ))}
                </div>
              </div>
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {homeCategories.slice(0, 6).map(([label, Icon], index) => (
                  <CategoryPill key={label} label={label} icon={<Icon className="h-5 w-5" />} tone={index} active={index === 0} />
                ))}
                <CategoryPill label="Producto" icon={<Store className="h-5 w-5" />} tone={1} />
                <CategoryPill label="Otro" icon={<CircleEllipsis className="h-5 w-5" />} tone={6} />
              </div>
            </Card>
            <Card className="p-5">
              <p className="text-sm font-bold text-muted">Vista previa</p>
              <div className="mt-4 overflow-hidden rounded-3xl border border-[#e7ecfa] bg-white">
                <div className="aspect-[4/3] bg-[linear-gradient(135deg,#dbe6ff,#ffffff)] p-4">
                  <div className="flex h-full items-end rounded-2xl bg-white/70 p-4">
                    <Sparkles className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <div className="p-4">
                  <Badge>Servicio</Badge>
                  <h3 className="mt-3 font-bold text-navy">Clase personalizada</h3>
                  <p className="mt-2 text-sm text-muted">Disponible para coordinar esta semana.</p>
                  <p className="mt-4 text-2xl font-bold text-primary">350 CI</p>
                  <Button className="mt-4 w-full">Continuar</Button>
                </div>
              </div>
            </Card>
          </div>
        </Section>

        <Section id="beneficios">
          <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
            <div className="rounded-3xl bg-[linear-gradient(180deg,#111a3b,#0c132d)] p-5 text-white shadow-[0_22px_60px_rgba(12,19,45,0.28)]">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-primary">
                  <WalletCards className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-bold">Red Intercambio</p>
                  <p className="text-xs text-white/58">Administracion</p>
                </div>
              </div>
              <nav className="mt-8 grid gap-2 text-sm font-semibold text-white/70">
                {["Inicio", "Publicaciones", "Intercambios", "Billetera", "Usuarios", "Analiticas"].map((item) => (
                  <span key={item} className={item === "Analiticas" ? "rounded-2xl bg-white/12 px-3 py-2.5 text-white" : "px-3 py-2.5"}>{item}</span>
                ))}
              </nav>
            </div>
            <Card className="p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-5">
                <SectionHeader title="Panel de administracion y analiticas" description="Una vista clara para entender circulacion, actividad, categorias y movimientos recientes." />
                <Button variant="secondary" size="sm">Este mes</Button>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-4">
                <StatCard label="Creditos en circulacion" value="2.150" helper="CI activos" />
                <StatCard label="Intercambios este mes" value="128" helper="+14%" />
                <StatCard label="Nuevos usuarios" value="48" helper="7 dias" />
                <StatCard label="Reputacion promedio" value="4.8" helper="sobre 5" />
              </div>
              <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_280px]">
                <ActivityChart />
                <TopCategories />
              </div>
              <div className="mt-5 grid gap-5 lg:grid-cols-3">
                <DataList title="Intercambios activos" items={adminLists} />
                <DataList title="Usuarios destacados" items={[
                  { title: "Ana Garcia", meta: "4.9 reputacion", value: "4.9" },
                  { title: "Carlos Mendoza", meta: "12 intercambios", value: "4.8" },
                  { title: "Maria Lopez", meta: "Verificada", value: "4.7" },
                ]} />
                <DataList title="Movimientos recientes" items={[
                  { title: "Emision de creditos", meta: "Ajuste administrativo", value: "+350" },
                  { title: "Recepcion de creditos", meta: "Orden completada", value: "+320" },
                  { title: "Envio de creditos", meta: "Transferencia", value: "-100" },
                ]} />
              </div>
            </Card>
          </div>
        </Section>

        <Section>
          <div className="mb-8 flex items-end justify-between gap-4">
            <SectionHeader title="Publicaciones recientes" description="Productos y servicios listos para intercambiar en la comunidad." />
            <Button asChild variant="secondary"><Link href="/explorar">Ver todas</Link></Button>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {listings.slice(0, 3).map((listing) => <ListingCard key={listing.id} listing={listing} />)}
          </div>
        </Section>

        <Section>
          <Card className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.3fr_0.7fr]">
            <div>
              <SectionHeader title="Disenada para todos tus dispositivos" description="La experiencia conserva jerarquia y claridad en escritorio, tablet y mobile, con navegacion inferior para accesos rapidos." />
              <div className="mt-8 grid gap-4 md:grid-cols-3">
                {["Vista escritorio", "Vista tablet", "Vista movil"].map((label, index) => (
                  <div key={label} className="rounded-3xl border border-[#e7ecfa] bg-[#f8faff] p-4">
                    <div className={index === 2 ? "mx-auto h-44 w-24 rounded-[1.6rem] border-4 border-white bg-[linear-gradient(180deg,#edf3ff,#ffffff)] shadow-lg" : "h-36 rounded-2xl border-4 border-white bg-[linear-gradient(180deg,#edf3ff,#ffffff)] shadow-lg"} />
                    <p className="mt-4 text-sm font-bold text-navy">{label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-center rounded-3xl bg-[#f6f8ff] p-8 text-center">
              <div>
                <BookOpen className="mx-auto h-12 w-12 text-primary" />
                <h3 className="mt-5 text-2xl font-bold text-navy">Simple en cada pantalla</h3>
                <p className="mt-3 text-sm leading-6 text-muted">Bloques aireados, controles grandes y lectura rapida para publicar, comprar y administrar.</p>
              </div>
            </div>
          </Card>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
